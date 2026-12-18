-- =============================================================================
-- Migración 042 — Generación masiva de disponibilidad (horario semanal)
-- =============================================================================
-- Origen: soporte de profesionista (Yineli Bautista, 16-dic-2026) — capturar
-- bloque por bloque (ej. 13 h × 7 días = 91 clics/semana) frena la activación
-- de agenda de los profesionales verificados.
--
-- Qué hace (sin cambiar el modelo de availability_slots):
--   1. RPC `bulk_add_availability_slots(timestamptz[])`: inserta en UNA sola
--      transacción ACID todos los bloques de 60 min generados desde la UI.
--      - SECURITY INVOKER: sigue aplicando la RLS de 026 (dueño + verificado).
--      - ON CONFLICT DO NOTHING (sin target): omite duplicados y traslapes
--        contra availability_slots_no_overlap (008) sin abortar el lote.
--      - Devuelve { created, skipped } para que la UI informe con exactitud.
--   2. Trigger `availability_slots_notify_alerts` pasa de FOR EACH ROW a
--      FOR EACH STATEMENT: si se insertan 100 bloques de golpe, se despacha
--      UNA sola vez availability-notify por profesional (evita 100 llamadas
--      pg_net simultáneas antes de que se marque notified_at en 039).
--
-- Aplicar en Cloud:
--   supabase db query --linked -f platform/supabase/migrations/042_bulk_availability_slots.sql
-- =============================================================================

BEGIN;

-- 1) RPC de inserción masiva ---------------------------------------------------
CREATE OR REPLACE FUNCTION public.bulk_add_availability_slots(p_slot_starts timestamptz[])
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  v_professional_profile_id uuid;
  v_verification_status text;
  v_requested integer;
  v_created integer := 0;
BEGIN
  SELECT id, verification_status
    INTO v_professional_profile_id, v_verification_status
  FROM public.professional_profiles
  WHERE profile_id = auth.uid();

  IF v_professional_profile_id IS NULL THEN
    RAISE EXCEPTION 'No se encontró tu perfil de profesional';
  END IF;

  IF v_verification_status <> 'verified' THEN
    RAISE EXCEPTION 'Primero completa tu verificación profesional para publicar horarios';
  END IF;

  v_requested := COALESCE(array_length(p_slot_starts, 1), 0);

  IF v_requested = 0 THEN
    RETURN jsonb_build_object('created', 0, 'skipped', 0);
  END IF;

  -- Tope de seguridad: 500 bloques (~8 semanas de 12 h diarias).
  IF v_requested > 500 THEN
    RAISE EXCEPTION 'No puedes agregar más de 500 horarios a la vez';
  END IF;

  WITH input AS (
    SELECT DISTINCT s AS slot_start
    FROM unnest(p_slot_starts) AS s
    WHERE s IS NOT NULL AND s > now()
  ),
  inserted AS (
    INSERT INTO public.availability_slots (professional_profile_id, slot_start, slot_end)
    SELECT v_professional_profile_id, i.slot_start, i.slot_start + make_interval(mins => 60)
    FROM input i
    ON CONFLICT DO NOTHING
    RETURNING 1
  )
  SELECT count(*) INTO v_created FROM inserted;

  RETURN jsonb_build_object('created', v_created, 'skipped', v_requested - v_created);
END;
$$;

COMMENT ON FUNCTION public.bulk_add_availability_slots(timestamptz[]) IS
  'Crea bloques de 60 min en lote para el profesional autenticado (verificado). Omite pasados, duplicados y traslapes. Devuelve {created, skipped}.';

REVOKE EXECUTE ON FUNCTION public.bulk_add_availability_slots(timestamptz[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.bulk_add_availability_slots(timestamptz[]) TO authenticated;

-- 2) Alertas "Avísame cuando abra agenda": 1 despacho por sentencia -----------
CREATE OR REPLACE FUNCTION public.notify_availability_alerts()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN SELECT DISTINCT professional_profile_id FROM new_slots LOOP
    PERFORM public.dispatch_availability_alerts(r.professional_profile_id);
  END LOOP;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS availability_slots_notify_alerts ON public.availability_slots;
CREATE TRIGGER availability_slots_notify_alerts
  AFTER INSERT ON public.availability_slots
  REFERENCING NEW TABLE AS new_slots
  FOR EACH STATEMENT EXECUTE FUNCTION public.notify_availability_alerts();

COMMIT;

-- Refrescar caché de PostgREST para que el RPC esté disponible de inmediato.
NOTIFY pgrst, 'reload schema';
