-- =============================================================================
-- Migración 043 — No-show real en el cierre automático de citas (fix reporte
-- de profesional 2026-12-20: paciente agendó, no entró y el cron marcó
-- 'completed', enviando aviso falso de "Tu sesión fue completada").
-- =============================================================================
-- Contexto:
--   - `jaas-webhook` (032 + fix 3i) marca 'no_show' cuando la sala se destruye
--     sin ≥2 participantes distintos, PERO solo si ocurre después de
--     `scheduled_at + duración + 15 min` (guarda para que entrar temprano a
--     probar cámara/mic no cierre la cita antes de tiempo, incidente 22-oct).
--   - Hueco: si el profesional espera al paciente y cuelga ANTES de esa marca
--     (caso real 19-dic-2026, Isaias × Mayra: esperó ~30 min y salió en el
--     minuto 21), el webhook no marca 'no_show' y el cron horario
--     `auto_complete_past_appointments` (031) cerraba la cita como 'completed'
--     a ciegas: notificaba "Tu sesión fue completada", enviaba WhatsApp de
--     cierre y desbloqueaba la reseña a un paciente que nunca se conectó.
--
-- Qué hace:
--   Al cerrar citas pasadas (pending/confirmed con inicio + duración + 15 min
--   < now()), primero marca 'no_show' aquellas que tienen evidencia real de
--   sala JaaS (`ROOM_CREATED`) pero MENOS de 2 `participant_jid` distintos en
--   `PARTICIPANT_JOINED` — el mismo criterio de `getCallFacts` (admin) y de
--   `jaas-webhook`. Después marca 'completed' el resto (citas con ≥2
--   participantes reales —incluidas las que tuvieron una prueba temprana de
--   1 persona y luego sí atendieron— o citas sin eventos de webhook).
--
-- No requiere redeploy de Edge Functions ni cambios de frontend:
--   `no_show` ya está soportado en UI, chat (aviso de reagenda 36 h de 3i) y
--   triggers (`notify_appointment_events` no envía WhatsApp de completada).
--
-- Aplicar en Cloud:
--   supabase db query --linked -f platform/supabase/migrations/043_no_show_auto_complete.sql
-- =============================================================================

BEGIN;

CREATE OR REPLACE FUNCTION public.auto_complete_past_appointments()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_count INTEGER;
BEGIN
  -- 1) Citas pasadas con sala registrada pero sin 2 participantes reales:
  --    quedan como 'no_show' (no consumen 'completed' ni disparan aviso de
  --    sesión completada; el paciente ve 'No asistió' y puede reagendar).
  UPDATE public.appointments a
  SET status = 'no_show'
  WHERE a.status IN ('pending', 'confirmed')
    AND a.scheduled_at + make_interval(mins => a.duration_minutes + 15) < now()
    AND EXISTS (
      SELECT 1
      FROM public.video_call_events e
      WHERE e.appointment_id = a.id
        AND e.event_type = 'ROOM_CREATED'
    )
    AND (
      SELECT count(DISTINCT e.participant_jid)
      FROM public.video_call_events e
      WHERE e.appointment_id = a.id
        AND e.event_type = 'PARTICIPANT_JOINED'
        AND e.participant_jid IS NOT NULL
    ) < 2;

  -- 2) Resto de citas pasadas (con ≥2 participantes reales o sin eventos de
  --    sala JaaS): cierre normal como 'completed'.
  UPDATE public.appointments
  SET status = 'completed'
  WHERE status IN ('pending', 'confirmed')
    AND scheduled_at + make_interval(mins => duration_minutes + 15) < now();

  GET DIAGNOSTICS v_count = ROW_COUNT;
  RETURN v_count;
END;
$$;

-- Mantener el endurecimiento de 035: nadie desde el cliente puede invocarla.
REVOKE ALL ON FUNCTION public.auto_complete_past_appointments() FROM PUBLIC, anon, authenticated;

COMMIT;
