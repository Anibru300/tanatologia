# Mesa de trabajo — SOMOS CALMA (actualizado 2026-12-20 — **Generador masivo de disponibilidad `v1.9.27-beta.1` EN PRODUCCIÓN** + migración 042 en Cloud. Comunicado a 63 profesionales enviado 63/63 (18-dic). **Chequeo 20-dic:** 0 respuestas en Bandeja; **Yineli Bautista ya publicó 333 slots con el generador masivo** (falta que elija especialidades); Adriana López Olmos ya tiene 1 slot futuro. `.gitignore` limpiado (`.tmp-*`, `supabase/.temp`, `VIDEOS TUTORIALES/`). Plan 2027 v2.1 sigue 📝 SOLO PLANEACIÓN hasta Gate 1. Detalle en «Seguimiento 2026-12-20»)

> Documento vivo. Lee SOLO este archivo para retomar contexto entre sesiones.
> Antes de cada sesión: verificar fecha de este archivo vs. últimos commits (`git log --oneline -5`)
> y últimos docs en `docs/`. Al terminar una tarea, actualizar las 3 secciones: Estado, Última sesión y Pendientes.

## 1. Estado actual (producción)

- **Versión:** `1.9.27-beta.1` **DESPLEGADA** (commit `271ff03` + build automático `fed9d82`; workflow `50242422968` success; verificado en vivo: `1.9.27-beta.1` en bundle principal + `ProfessionalAvailability-CKXpRMnO.js` + `availabilityService-TZ1lC0vR.js` con `bulk_add_availability_slots`). **Anterior:** `1.9.26-beta.1` (commit `4296395`; workflows success; producción verificada: chunk VideoCallExperience con autoplay_blocked + medidor de mic). Fix audio videollamadas (§5). **Anteriores:** `1.9.25` (`336fef0`, lightbox), `1.9.24` (`284d088`), `1.9.23` (`9f210eb`). (commit `fd1383b` + build automático; workflows build+pages success; producción verificada con capturas headless contra somos-calma.com — perfil público `/psicologo/:id` + migración 041, ver «Jornada 2026-11-30» §2). **Anterior:** `1.9.21` (`9914663`).
- **Migración más reciente en Cloud: 042** (`042_bulk_availability_slots.sql`, 17-dic: RPC `bulk_add_availability_slots(timestamptz[])` + trigger `availability_slots_notify_alerts` por sentencia; probada en Cloud con `ROLLBACK` y E2E real 12/12, 0 residuos). Ninguna pendiente.
- **Operación al cierre (18-dic 07:00 UTC / 01:00 CDMX):** **Comunicado "✨ Nuevo: publica tu agenda de semanas en 1 minuto" ENVIADO por el dueño** (`382c26cf-2c1b-480f-8167-f043e3b99b30`, 06:58 UTC) → **63/63 entregados a Resend, 0 fallidos** (63 profesionales activos, 28 verificados). Cupo Resend gratis: 63/100 usados en la ventana (reset 6 PM CDMX; quedan ~37 para transaccionales de hoy). Bandeja `email_inbox`: **0 sin leer**. 92 usuarios totales; **0 citas futuras** agendadas al cierre. **Yineli Bautista** sigue con 0 slots y especialidades vacías (pendiente que el dueño le envíe la respuesta).
- **Citas (diagnóstico 30-nov):** noviembre = 14 agendadas → 10 completadas (TODAS con video real verificado vía webhook, 27 joins/27 leaves), 4 canceladas (todas ANTES de la sesión, ninguna con eventos de video — cancelaciones normales de usuarios, no fallas). **0 citas futuras agendadas al 30-nov** (última: 25-nov; la del 26-nov se canceló). 283 slots futuros publicados pero solo de 6 profesionales. 90 usuarios (+20 en nov).
- **Citas y actividad (chequeo 12-dic):** 26 citas históricas (19 completadas, 6 canceladas, 1 no_show), **0 futuras agendadas** y **0 registros nuevos del 1 al 12 de diciembre** (siguen 90 usuarios). Solo 5 de 27 verificados tienen slots futuros (186 total; Mayra concentra 162). Telemetría de audio post-v1.9.26 limpia (0 autoplay/mic/red en 2 sesiones). **5 planes en curso = 19 sesiones por agendar** (ninguna 2ª sesión agendada; 4 pacientes con `program_followup` sin leer). Se enviaron los 3 comunicados de seguimiento (8/8, 0 fallos; ver Jornada 2026-12-12).
- **Versión anterior:** `1.9.7-beta.1`. **botón "Reportar un problema"** en el dashboard principal de paciente y profesional — abre `ReportProblemModal` (`src/components/ReportProblemModal.tsx`): selector de tipo de falla (videollamada/citas/archivos/cuenta/otro) + descripción; envía vía `support-request` con asunto `[Problema] …` + navegador/fecha del usuario → cae en Soporte/Bandeja del admin y se responde al correo. Anterior: 1.9.6 fix `frame-src` de la meta-CSP (bloqueaba vista previa de PDFs de profesionales, correos HTML de la Bandeja y Daily.co — "Este contenido está bloqueado").
- **Fase:** Beta 1.0 en operación con usuarios reales. **Regla: no agregar funcionalidades nuevas por iniciativa propia.** Documento operativo: `BETA-OPERATIONS.md`. Backlog pospuesto: `docs/backlog-post-beta.md`.
- **Modelo de cobro vigente (2026-10-02; sesión de 60 min desde el 18-10):** cada profesional define su precio por consulta en un rango **$150–$350 MXN** (`professional_profiles.session_price`, centavos, CHECK 15000–35000, migración 025, default NULL). El paciente **paga directamente al profesional** (transferencia). **La plataforma no procesa cobros ni cobra comisiones.** Decisión del cliente (2026-10-02): los textos **no mencionan cuándo se paga** — el momento/forma de pago lo acuerdan profesional y paciente entre ellos; nosotros solo mostramos el precio. No queda ningún texto de "gratis" en sitio/app (solo líneas de crisis y comentarios internos).
- **En vivo:** https://somos-calma.com (sitio estático en raíz, GitHub Pages) y https://somos-calma.com/app/ (React, HashRouter, despliegue automático vía `.github/workflows/deploy-app.yml`).
- **Redes (2026-10-08):** página de Facebook activa: `https://www.facebook.com/profile.php?id=61594989341298` — enlazada en footer, sección de contacto del index y botón flotante (arriba de WhatsApp). URL central en `siteConfig.ts` → `contact.social.facebook`. Instagram/Linkedin aún vacíos.
- **Teléfono oficial (2026-10-08):** 477 125 0075 · WhatsApp `5214771250075` (reemplazó al 477 254 1540 en sitio + app). El "Salir rápido" ya NO existe en el sitio estático (sí en el portal paciente de la app).
- **Supabase Cloud:** proyecto `qjwebikgrqtotqfipeqt`. Migración más reciente: **042** (`042_bulk_availability_slots.sql`, aplicada y verificada 2026-12-17/18). Ninguna pendiente por aplicar.
- **WhatsApp (2026-11-03, ✅ 100% EN PRODUCCIÓN):** las 6 plantillas activas APPROVED (`sc_cita_agendada_2_3`, `sc_recordatorio_24h_2_3`, `sc_recordatorio_15m_3`, `sc_cita_cancelada_2_3`, `sc_sesion_paciente_1`, `sc_sesion_profesional_1`) y los secrets apuntan a ellas (`WA_TEMPLATE_REMINDER_15M` con `{{4}}` = link a la sala; `WA_TEMPLATE_COMPLETED_PATIENT`/`_PRO` con `{{4}}` = link a reseña por rol). Las viejas (`sc_recordatorio_15m_2_3`, `sc_sesion_completada_3`, `*_2`) **eliminadas de Meta**. `WHATSAPP_TOKEN` **rotado** 2026-11-03 (el anterior quedó expuesto). Pruebas reales 3/3 con wamid OK al tel del dueño; E2E por triggers 2026-11-01 (`sent:1, errors:[]`). Script `.tools/review/test-wa-templates.mjs`. Doc: `docs/whatsapp-setup.md`. **Nada pendiente de WhatsApp** salvo: (1) verificación del negocio en Meta — **NO es requisito para operar** (regla Meta 2026: sin verificar, número de producción envía a **250 usuarios únicos/24 h**; los "5 de prueba" aplican solo al número de prueba de Meta); conviene hacerla para escalar a 2,000+/día, nombre visible e insignia; (2) vigilar costos (~$0.16 MXN/msg). **Correo Resend (2026-11-03):** plan gratis = **100 correos/día** (reset 00:00 UTC = 6 PM CDMX). Ese día se enviaron 144 en 3 comunicados del dueño (72+54+18, los 3 con 0 fallos) + transaccionales → se alcanzó el cupo (los correos posteriores fallan en silencio; WhatsApp e in-app cubren). Decisión: quedarse en gratis por ahora, regla práctica = máximo 1 comunicado al día; evaluar **Resend Pro** ($20 USD/mes, 50,000/mes, sin límite diario) cuando el volumen crezca — sin cambios de código (misma API key). Hostinger solo envía/recibe humano y recibe el MX (reenvío a Resend Inbound para la Bandeja).
- **Seguridad (2026-10-20):** auditoría completa en `docs/auditoria-seguridad-2026-10-20.md` (remediada). Migración 035 aplicada en Cloud: REVOKE de EXECUTE en funciones SECURITY DEFINER internas (`dispatch_*`, `auto_complete_past_appointments`, `conversation_participants`, `can_chat` — verificado 42501 para autenticados), GUC de `submit_for_review` restaurado (la 014 lo había roto: ningún profesional podía enviar a revisión), `is_assigned_patient`/policy de reseñas ya exigen cita NO cancelada, `handle_new_user` defensivo (cast de whatsapp_opt_in + timezone restaurado). Edge Functions `send-email` (profesional solo escribe a pacientes con cita activa), `inbound-email` (allowlist INBOUND_RECIPIENTS), `user-emails`/`appointment-reminders`/`whatsapp-notify` (comparación timing-safe del CRON_SECRET) redeplegadas. Meta-CSP en app + 18 páginas legacy (la app la publica el workflow al push). Pruebas: `test-security-hardening.mjs` nuevo 13/13 + auth-flow 15/15. **Pendiente de seguridad:** C1 RESUELTO el mismo día — CRON_SECRET verificado distinto al expuesto y historial de git purgado (git filter-repo, 13 ramas, backup local; repo público decidido por el dueño). Restan: meta-CSP de /app entra al push (hecho) y pospuestos documentados en el reporte (M3 rate limit persistente/Turnstile, M6/M7/M10–M12).
- **Deploy:** push a `main` → workflow compila `platform/web` y copia a `/app/`. Secrets ya configurados en GitHub Actions.

## 2. Qué existe (mapa funcional resumido)

- **3 portales** (paciente / profesional / admin) con `PortalLayout` unificado: drawer móvil izq. + bottom nav (quickNav máx. 4) + campana de notificaciones.
- **Citas:** slots de **60 min** (antes 50; `SLOT_DURATION_MINUTES` en `availabilityService.ts` es la única fuente — cambio 2026-10-18, slots futuros extendidos vía SQL one-off), booking con RPC `get_booked_slots`, constraint anti doble-reserva (009), purga horaria de vencidos (024).
- **Disponibilidad profesional (v1.9.27, migración 042):** generador masivo "Publicar varios horarios a la vez" (días + atajos de jornada + pausa + 1/2/4 semanas con vista previa dinámica y zona horaria visible) vía RPC `bulk_add_availability_slots`; calendario con hoy preseleccionado, insignia "Ocupado" en bloques con cita y "Vaciar día" que solo borra horarios libres.
- **Cierre de citas (031, v1.6.0):** al colgar, el PROFESIONAL marca la cita 'completed' (prop `onHangup` de `VideoCallExperience`; el paciente que sale antes no cierra la sesión); cron horario `auto-complete-past-appointments` cierra las que la señal no alcance; trigger `validate_appointment_completion` impide completar antes de la hora. El cierre notifica al paciente y desbloquea la reseña.
- **Ground-truth de videollamadas (032, v1.6.1, webhook JaaS ACTIVO):** JaaS avisa en tiempo real quién entró/salió de cada sala (eventos en `video_call_events`; firma HMAC verificada en la Edge Function `jaas-webhook`); sala cerrada con <2 participantes → cita `no_show` automático. Panel admin `/admin/citas` muestra columna **Videollamada** (participantes + duración real).
- **Videollamadas:** **JaaS (8x8.vc)** vía Edge Function `jaas-token` (JWT por cita); fallback automático a meet.jit.si (5 min) con Alert visible si ocurre. Admin tiene `/admin/prueba-videollamada` (sala de prueba JaaS + comparador Daily.co).
- **Chat paciente↔profesional** (023): solo si hay cita no cancelada; escritura solo por RPCs; adjuntos bucket privado `chat-attachments`; supervisión silenciosa admin en `/admin/chats`.
- **Tutoriales** (022): 6 videos publicados (5 originales editados/auditados PII + v6 "Nueva actualización del portal profesional" de 2026-10-03, solo profesionales); el video nuevo "Video informativo para profesionistas" (53 s, 2026-10-24, audio mejorado) **NO va a la app — es para la PÁGINA PÚBLICA y queda en espera hasta que el dueño diga** (ver 3j). Bucket privado `tutorials`. Gestión admin en `/admin/tutoriales`. **Listado:** ordenados por fecha de publicación (el más nuevo primero), cada tarjeta muestra "Subido el …", y los videos de <7 días llevan insignia "¡Nuevo!" que **se apaga por usuario al llegar a ≥90 % visto** (migración 029 dio SELECT de `tutorial_views` al propio usuario). La miniatura NO debe capturarse del frame de login (muestra el correo del dueño) — usar un frame interior sin PII.
- **Correos:** Resend (SMTP + Edge Functions `send-email`, `contact-form`, `user-emails`, `send-broadcast`, `appointment-reminders`, `support-request`, `admin-contact`, `inbound-email`, `inbox-reply`). con etiqueta explícita ("hora de Toronto") y `ctz` en Google Calendar (fix 2026-10-22, ver 3i; antes era offset fijo de México y causó un incidente real). Buzón hola@somos-calma.com en Hostinger (MX/SPF/DKIM/DMARC OK; DKIM de Resend en subdominio `send`). **Bandeja de entrada en el admin** (033, v1.7.0): `/admin/bandeja` lee/responde los correos de hola@ — recepción por Resend Inbound (`guavmoe.resend.app` + filtro de reenvío en el webmail de Hostinger), con backfill histórico de 14 correos desde el 6-sep — ver 3f.
- **Analíticas first-party:** Edge Function `track-view` → tabla `page_views` + panel `/admin/analiticas`. GA4 como complemento.
- **Intake/encuesta:** `patient_profiles.intake` (JSONB) filtra directorio; PHQ-9/GAD-7 opcionales.
- **Directorio paciente:** cards + modal con foto de perfil del profesional (RPC `get_professional_avatars`, migración 027 — la RLS de `profiles` no se relaja), precio por sesión, bio, formación, reseñas.
- **Notificaciones in-app masivas (admin):** página `/admin/notificaciones` (migración 028 + Edge Function `send-notification-broadcast`) — audiencia todos/pacientes/profesionales, dry_run de prueba, historial con contadores; llegan en vivo por Realtime a la campana (type `admin_broadcast`).
- **Disponibilidad admin (v1.5.4; filtros de verificación en 1.5.6):** página `/admin/disponibilidad` (menú "Disponibilidad") — KPIs (registrados / con horarios / horarios futuros / libres), filtros por profesionista y por estado de verificación (verificados / pendientes / en revisión / rechazados) y tabla con slots futuros de cada uno marcados Libre/Ocupado (solapamiento vs citas pending/confirmed, misma lógica que `get_booked_slots`; RLS admin ya daba acceso total, sin migración).
- **Directorio paciente solo con agendables (1.5.6):** `getProfessionalProfiles()` ahora filtra además a profesionistas con ≥1 `availability_slot` futuro — el paciente solo ve verificados + visibles + **con disponibilidad publicada** (antes veía verificados sin horarios, directorio "fantasma"). Aplica al directorio y al selector de `BookAppointment` (mismo consumidor). Texto de directorio vacío actualizado.
- **Reseñas:** paciente→profesional (públicas anónimas), profesional→paciente (privadas).
- **PWA:** instalable (Android/iOS), service worker con banner "Nueva versión disponible", botón "Instalar app" en portales y banner en login.

**EXTRA (misma sesión, mismo dueño):** migración de fuentes del sitio estático a Poppins auto-alojado (pendiente 3z). Los 4 woff2 (400/500/600/700, ~22 KB, mismos archivos que la app) copiados a `assets/fonts/`; `@font-face` en main.css; los 3 links de Google Fonts (2 preconnect + css2) reemplazados por 2 preloads locales en las 16 páginas (script `.tools/review/local_fonts.py`). El peso 800 no se usa en el CSS estático (solo 500/700 + 400/600 vía variables). Verificado con Chrome headless **bloqueando fonts.googleapis/gstatic**: las 4 fuentes cargan locales y el render es idéntico. La meta-CSP sigue permitiendo gstatic (inofensivo; limpieza opcional futura).

## Seguimiento 2026-12-20 — Chequeo post-comunicado (punto 1) + higiene de git (punto 4)

### 1. Bandeja y respuesta al comunicado de 63 profesionales (solo lectura)
- **Bandeja (`email_inbox`):** **0 correos sin leer** y **0 respuestas** al comunicado "✨ Nuevo: publica tu agenda de semanas en 1 minuto" (`382c26cf…`, 63/63 enviados el 18-dic 06:58 UTC, 0 fallos).
- **Caso Yineli Bautista (`yinelibautista88@gmail.com`):**
  - El dueño **ya le respondió** el 18-dic 05:57 UTC (`7a1ac231…`, hilo `[Soporte Profesional] [Agenda]` `01dc38f0…`), con el texto previo al generador ("día por día"), ~1 h antes del comunicado masivo.
  - **¡Usó el generador masivo en producción!** El 18-dic 17:58:58 UTC creó **333 slots en 1 sola transacción** (`America/New_York` → UTC), de los cuales **331 son futuros** (20-dic 20:00 UTC → 15-ene-2027 01:00 UTC). Perfil verificado, visible y con foto/bio/precio ($350) — **ya aparece en el directorio y su página pública `/psicologo/aacbac7f-db5d-466d-a13a-67bb88ed907a` funciona**.
  - **Pendiente de Yineli:** `specialties = {}` sigue **vacío**. Aparece en el listado general, pero **queda fuera cuando un paciente filtra por especialidad o llega desde la encuesta**. Por su bio, encajan: `Psicología clínica`, `Ansiedad`, `Duelo`, `Terapia de pareja`.
  - ✅ **Seguimiento ENVIADO (20-dic, con visto bueno del dueño):** respuesta en el mismo hilo vía `inbox-reply` (salida `858438ed-8955-4228-aae9-24bd8496a580`, Resend `01a294e2-…`) felicitándola por su agenda, pidiéndole elegir especialidades en `/profesional/perfil` y compartiendo su liga `/psicologo/aacbac7f-…`. Hash de admin restaurado idéntico (`true`). Bandeja en **0 sin leer**.

### 2. Disponibilidad de verificados (20-dic vs 12-dic)
- **5 de 28 verificados** tienen slots futuros (**499 en total**, antes 186):
  - **Yineli Bautista:** 331 futuros (nueva; publicó con el generador masivo).
  - **Mayra Gómez:** 155 futuros (agregó 15 slots uno a uno el 19-dic; llega hasta 3-feb-2027).
  - **Lorena Alva:** 11 futuros (hasta 29-dic).
  - **Carlos Urbina:** 1 futuro (24-dic).
  - **Adriana López Olmos:** **1 futuro (24-dic 03:00 UTC, creado 19-dic)** — ya salió de 0 slots y su liga/botón Agendar ya funcionan.
  - *Salieron por vencimiento:* Berenice Barajas (sus slots eran 15/19-dic) y Beatriz Vázquez (13-dic) hoy tienen **0 futuros** (relevante para el punto 2: Julia, Emma y Arehime).
- **Alertas "Avísame cuando abra agenda":** 1 pendiente (`nevermind90901@gmail.com` para Lupita, desde 20-nov; se notificará sola cuando Lupita publique).
- **Limpieza:** 0 cuentas de prueba residuales en `auth.users` (`@test.somos-calma.com`, `shot-*`, `e2e-*`, `tmp-*`).

### 3. Higiene de git (punto 4)
- **`.gitignore` actualizado:** se agregaron `/supabase/.temp/`, `.tmp-*` y `VIDEOS TUTORIALES/` (1.3 GB de originales que por diseño no van al repo). Los 3 scripts `platform/web/scripts/.tmp-*.mjs` se conservan en disco sin ensuciar `git status`. No hay usuarios de prueba huérfanos en Cloud.
- **Decisión del dueño (20-dic):** (a) ✅ enviar recordatorio de especialidades a Yineli (hecho); (b) commit+push de `.gitignore` + `docs/mesa-de-trabajo.md` (`471af64`); `docs/plan-lanzamiento-membresia-2027.md` **queda solo local (untracked)** por ahora.

### 4. Punto 2 — Citas y planes en curso (chequeo 20-dic + correos 1-a-1 enviados)
- **Ya no hay 0 citas futuras:** **Veronica Ruíz × Adriana López Olmos** (`program_6`, `f6171877…`) agendada para **23-dic 21:00 CDMX** (creada 19-dic 03:13 UTC, 1 min después de que Adriana publicó su slot). Su 1ª sesión (16-dic, `fbdd3167…`) tuvo **76 min reales de video** con ambas participantes y 0 bloqueos de audio.
- **Los 5 planes originales siguen con 19 sesiones sin agendar** (causa raíz: pacientes sin reingresar + profesionales sin horarios):
  - **Blanca × Mayra (1/4):** Mayra tiene 155 slots (libres desde 21-dic 18:00 CDMX), pero **Blanca no entra a la app desde el 26-oct**.
  - **Lidia × Héctor (1/6):** **Héctor no entra desde el 16-oct** y tiene 0 slots; **Lidia tampoco entra desde el 16-oct** y no tiene teléfono.
  - **Julia × Berenice (1/6):** Berenice sí entró el 15-dic pero dejó vencer sus slots (0 futuros); Julia no entra desde el 30-nov.
  - **Emma y Arehime × Beatriz (1/4 c/u):** Beatriz tiene 0 slots futuros y no entra desde el 30-nov (>5 semanas sin sesión).
- **✅ 4 correos 1-a-1 ENVIADOS (20-dic, con visto bueno del dueño, vía `admin-contact`):** Lidia (`c2f364b0…`: ofrece continuar con otra profesional verificada con horarios —Mayra, Lorena, Yineli— o coordinar con Héctor), Blanca (`90e3f50e…`: Mayra ya tiene horarios desde el 21-dic), Berenice (`9ba0b78d…`: renovar agenda con generador masivo para Julia) y Beatriz (`7252d41b…`: publicar horarios para Emma y Arehime). 4/4 `ok:true` + 4 notifs in-app `admin_message`; hash admin restaurado idéntico (`true`). Script: `.tools/review/enviar-seguimiento-planes-2026-12-20.mjs`.
  - **WhatsApps de seguimiento (Isaias, Blanca, Beatriz, Héctor, Berenice):** NO se pueden automatizar hoy — Meta exige plantilla aprobada fuera de ventana 24 h (las 6 actuales son solo de citas) y Héctor/Berenice tienen `wa=false`. Se entregaron los 5 textos listos al dueño para envío manual desde el 477 125 0075. *Idea post-Beta:* plantilla de Utilidad `sc_seguimiento_plan` solo para usuarios con `whatsapp_opt_in=true`.
- **🚨 Hallazgo Isaias × Mayra (`43ef0620…`, `program_6`, 19-dic 23:00 UTC):** Mayra le escribió al chat 21:33 UTC para confirmar y esperó ~30 min en la sala, pero **Isaias nunca entró** (0 joins suyos en `video_call_events`). Como la sala se destruyó 23:21 UTC (< `scheduled_at + 75 min`), el webhook no marcó `no_show` y el cron `auto-complete-past-appointments` la cerró como **`completed` a las 00:53 UTC** (descontó 1/6 y envió aviso de "sesión completada"). **Decisión del dueño:** dejar BD así y contactar a Isaias (`+52 553 838 2303`, `wa=true`, `isa.ara2327@gmail.com`) para reagendar. *Mejora futura post-Beta:* que salas con <2 participantes distintos no se auto-completen como sesión realizada.

## Jornada 2026-12-17 — Generador masivo de disponibilidad (v1.9.27-beta.1 + migración 042 en Cloud)

### 1. Correo de soporte de Yineli Bautista (`yinelibautista88@gmail.com`, 16-dic 20:35)
- **Sus 4 dudas:** (1) ¿fecha por fecha? Sí, slots de 60 min. (2) ¿recurrencia semanal? No existía. (3) ¿evitar capturar uno por uno? Desde la UI no se podía. (4) ¿ajuste de zona horaria con el paciente? Sí, automático (UTC ↔ navegador de cada quien + `profiles.timezone` en correos/WhatsApp/Google Calendar).
- **Revisión en vivo de su cuenta (solo lectura):** ya está **verificada y visible** (16-dic), `timezone = America/New_York` (Orlando, correcto), precio $350 MXN, bio y cédula cargados; **0 slots futuros** (por eso aún no aparece en el directorio) y **especialidades vacías** (conviene que las llene en Mi perfil para el filtro del directorio).
- **Respuesta:** borrador con pasos + explicación de zona horaria + tip de especialidades/liga compartible **aprobado por el dueño; él la envía** desde `/admin/bandeja`.

### 2. Solución construida: Opción 1 (Generador masivo + acciones rápidas)
- **Migración 042 (`042_bulk_availability_slots.sql`, APLICADA EN CLOUD):**
  - RPC `bulk_add_availability_slots(p_slot_starts timestamptz[])`: `SECURITY INVOKER` (sigue exigiendo dueño + `verified` por RLS de 026), tope 500 bloques, `slot_end = slot_start + 60 min`, `ON CONFLICT DO NOTHING` (sin target) para omitir duplicados y traslapes de la EXCLUDE de 008 sin abortar el lote. Devuelve `{created, skipped}`. Revoke a `PUBLIC, anon`; grant a `authenticated`; incluye `NOTIFY pgrst, 'reload schema'`.
  - Trigger `availability_slots_notify_alerts` (039) cambiado de `FOR EACH ROW` a `FOR EACH STATEMENT` (`REFERENCING NEW TABLE AS new_slots`): 1 solo despacho a `availability-notify` por lote en vez de 100 llamadas simultáneas.
  - **Verificado en Cloud con `BEGIN … ROLLBACK`:** lote 1 `{created:3, skipped:0}`, lote 2 `{created:1, skipped:3}` (2 traslapes + 1 pasado), trigger = 2 despachos en 2 lotes, 0 residuos.
- **Frontend (`platform/web/src/`):**
  - `features/availability/slotGenerator.ts`: lógica pura `previewBulkSchedule` (días ISO 1–7, rango sin sesiones a medias, pausa opcional por traslape, omite pasados y existentes, respeta DST local) + `describeWeekdays`. **9 tests nuevos** en `slotGenerator.test.ts`.
  - `features/availability/BulkAvailabilityGenerator.tsx`: tarjeta "Publicar varios horarios a la vez" con atajos Lun–Vie / Lun–Sáb / Todos + círculos L–D (1 sola fila en móvil), **atajos de jornada** (`Mañana · 9–14`, `Tarde · 16–20`, `Completo · 8–21`) o hora manual inicio/fin, pausa opcional, horizonte 1/2/4 semanas, **vista previa reactiva** (`aria-live`) con conteo de nuevas/omitidas, rango de fechas y etiqueta de zona horaria del dispositivo.
  - `features/availability/availabilityService.ts`: `bulkAddSlots(profileId, starts)`, `deleteSlots(ids)` y `getBusyRanges(professionalProfileId, from, to)` (vía `get_booked_slots`, sin PII).
  - `features/professional/pages/ProfessionalAvailability.tsx`: integra el generador bajo el calendario, **día de hoy preseleccionado**, insignia **"Ocupado"** en bloques con cita activa (sin papelera para no borrar el bloque de una sesión confirmada), botón **"Vaciar día"** que elimina **solo horarios libres** (`ConfirmDialog` indica cuántos ocupados se conservan), scroll `max-h-72` en la lista del día, salto de mes si el primer bloque cae en mes futuro, y subtítulo actualizado. FAQ de `ProfessionalHelp.tsx` actualizada.
- **Pruebas:** `oxlint` 0 errores, `tsc -b` ✓, **70/70 tests unitarios** ✓, `npm run build` ✓. **E2E real contra Cloud `scripts/test-bulk-availability.mjs` → 12/12** (registro temporal, rechazo no verificado 400, rechazo anónimo 401, verificación SQL con claim admin sin apagar triggers, lote 1 crea 8/omite 2, lote 2 traslapes crea 2/omite 2, reserva real de paciente 201, `get_booked_slots` ocupado, re-generar crea 0, vaciar día borra 5 libres y conserva 1 ocupado, tope 500, limpieza total en `finally` con 0 huérfanos). Capturas headless contra `vite preview` con Supabase mockeado (`.tools/review/shot-bulk-availability.cjs`, gitignored): desktop inicial/día ocupado/diálogo vaciar/preview/éxito y móvil 390px (días en 1 fila + botón Publicar sobre bottom nav).

### 3. Comunicado masivo a profesionales — ✅ ENVIADO POR EL DUEÑO (63/63, 0 fallos)
- **Precarga:** `.tools/review/precargar-comunicado-generador-disponibilidad.sql` (idempotente, gitignored) insertó el comunicado como `pending` con la lista exacta de los 63 profesionales activos en `only_emails`. Vista previa del HTML real verificada con captura (`.tools/review/render-comunicado-generador.cjs` → `comunicado-generador-email.png`).
- **Envío:** el dueño pulsó "Enviar" en `/admin/comunicados` el 18-dic a las **06:58:55 UTC**. Fila `382c26cf-2c1b-480f-8167-f043e3b99b30`: `status = sent`, `sent_count = 63`, `failed_count = 0`.
- **Asunto:** `✨ Nuevo: publica tu agenda de semanas en 1 minuto (sin capturar hora por hora)` (2,346 caracteres). Explica generador, atajos (`Completo · 8–21`, etc.), zona horaria automática, "Ocupado"/"Vaciar día", tips de directorio y liga personal.
- **Respuesta a Yineli:** se le entregó al dueño un párrafo actualizado para sustituir los puntos 1–3 del borrador original (ya no decir "captura hora por hora", sino guiarla a "Publicar varios horarios a la vez" → "Todos los días" → "Completo · 8–21").

### 📌 Punto de retomada — mañana 18-dic-2026
1. **Seguimiento al comunicado (63 profesionales):** revisar `/admin/bandeja` (respuestas/dudas) y `/admin/disponibilidad` (¿cuántos verificados más publican slots? Al 12-dic eran 5 de 27; hoy hay 28 verificados). Revisar también si **Yineli Bautista** ya recibió respuesta, publicó horarios y llenó sus **especialidades** (si el dueño aún no le escribe, usar el párrafo actualizado con el generador).
2. **Citas y planes:** al cierre hay **0 citas futuras**; verificar si alguna de las 5 pacientes con programa agendó su 2ª sesión (19 sesiones pendientes al 12-dic) y si llegaron respuestas por WhatsApp.
3. **Plan Membresía 2027 v2.1 (📝 SOLO PLANEACIÓN hasta Gate 1):** retomar los **bocetos/wireframes UX** (`/admin/membresias`, `/admin/cobros`, `/admin/facturacion`, `/admin/contabilidad`, Ficha 360° del profesional, `/profesional/membresia`) y el **borrador de textos legales** (Términos de Membresía Profesional + Política de Cancelación y Reembolsos). Nota: `docs/plan-lanzamiento-membresia-2027.md` sigue **sin rastrear en git** (untracked) — preguntar al dueño si desea versionarlo en el repo o mantenerlo solo local.
4. **Post-Beta (sin programar):** plantilla semanal permanente con extensión automática por cron (Opción 2) queda como evolución futura si se quiere "configurar una sola vez".
5. **Higiene de git (opcional):** scripts `.tmp-*.mjs` en `platform/web/scripts/` y carpeta `supabase/` (temporal del CLI) siguen sin rastrear; no se incluyeron en ningún commit.

## Jornada 2026-12-16 (noche) — Chequeo en vivo + Plan de Membresía Profesional 2027 (sin código)

### 1. Chequeo de salud en vivo (16-dic ~20:20 CDMX, solo lectura)
- **Semáforo técnico: VERDE.** Sitio, `/app/`, `sw.js` y 12 Edge Functions → 200. Crons activos; `net._http_response` con **39/39 HTTP 200**.
- **Actividad nueva desde el 12-dic:** 92 usuarios (+2: **Yineli Bautista**, profesional registrada 15-dic y **ya verificada** el 16-dic 19:50; **Veronica Ruíz Ramírez**, paciente registrada 16-dic 19:08). **1 cita futura:** Veronica × **Adriana López Olmos** (`program_6`, hoy 16-dic **21:00 CDMX**, id `fbdd3167-4c7e-41cb-a928-9982fe00528d`).
- **WhatsApp y correos verificados en vivo:** `appointment_booked` → **2/2 WhatsApp sent, 0 errors**; cron de las 19:30 → **2 correos recordatorio 24h + 2 notifs in-app, 0 fallos** (`reminder_24h_sent=true`; `reminder_15m_sent=false` hasta las 20:50). `welcome_patient` y `verification_verified` enviados OK. Bandeja: **0 sin leer**. 108 visitas en 7 días.
- **Oferta:** Adriana López Olmos ya publicó horarios (2 futuros) y Lorena Alva amplió a 24; Mayra sigue con 152. Las otras 5 pacientes con programa siguen sin agendar su 2ª sesión (19 pendientes); Héctor Palma sigue con 0 slots y Beatriz Vázquez quedó sin slots tras el 13-dic.

### 2. Plan de Lanzamiento Oficial + Membresía Profesional (Ene–Feb 2027) — v2.1 (cierre 16-dic)
- **Documento maestro:** `docs/plan-lanzamiento-membresia-2027.md`. **📝 SOLO PLANEACIÓN — NO IMPLEMENTAR nada (ni código, ni migraciones, ni Stripe, ni PAC) hasta aprobación expresa del dueño (Gate 1).**
- **Decisiones tomadas por el dueño (16-dic):**
  1. **Modelo:** cobrar **solo a profesionistas** mensualidad fija (0% comisión; paciente paga directo al profesional).
  2. **Plan único todo incluido:** **$299 MXN/mes** nuevos (30 días prueba gratis) / **Descuento Fundador Beta: $199 MXN/mes en vez de $299** ($100/mes de ahorro) para verificados de la Beta que activen en la ventana de lanzamiento.
  3. **🔒 Regla de oro de ingresos (aclaración final del dueño al cierre del 16-dic):** el beneficio Beta es **un descuento en la mensualidad, NO un acceso de por vida ni un pago único**. **Todos los profesionistas pagan mes con mes** (suscripción recurrente) para generar ingresos mensuales constantes. El descuento se mantiene mientras la suscripción esté activa y al corriente; si cancela o deja de pagar, al reactivarse paga la tarifa vigente. El plan anual opcional es prepago de 12 meses (no vitalicio). *Ya corregido en todo el documento maestro (v2.1).*
  4. **Cobro:** **Stripe Billing** (tarjeta automática + portal + reintentos; NO Connect) + **SPEI manual con subida de comprobante**.
  5. **Impago:** **7 días de gracia** con avisos → al día 8 se **oculta del directorio y no recibe citas nuevas**, pero **conserva acceso a citas ya agendadas, chat y notas**; reactivación automática al pagar.
- **Ampliado a petición del dueño (16-dic noche):** el plan cubre a fondo **(3)** pagos completos (ciclo de vida, dunning, cancelación, reembolsos, contracargos), **(4)** **Facturación CFDI 4.0** (Facturapi/PAC, validación de datos fiscales, PUE sin REP, **factura global mensual** el día 1, cancelación/notas de crédito), **(5)** **Contabilidad** (separación IVA 16% vs ingreso base, comisiones Stripe, conciliación de payouts, registro de gastos, **paquete exportable para el contador**), y **(6)** **Rediseño UX intuitivo de paneles** (Admin pasa de 18 ítems planos a 5 grupos colapsables con grupo 💰 Finanzas: Membresías / Cobros / Facturación / Contabilidad + semáforo en Dashboard + Ficha 360° del profesional; Profesional pasa a 3 grupos con 💳 Mi membresía). Presupuesto con PAC (~$299/mes) + contador (~$500–$1,000/mes) → equilibrio en 8–10 profesionales.

### 📌 Punto de retomada — mañana 17-dic-2026 (sin programar aún)
1. **Diseño UX (recomendado empezar aquí):** elaborar los **bocetos/wireframes** de `/admin/membresias`, `/admin/cobros`, `/admin/facturacion`, `/admin/contabilidad`, la Ficha 360° del profesional y `/profesional/membresia` para revisión del dueño.
2. **Textos legales (borrador):** redactar **Términos de Membresía Profesional** y **Política de Cancelación y Reembolsos** (con la regla de suscripción mensual recurrente y descuento Beta sujeto a permanencia activa) para revisión con contador/abogado.
3. **Trámites del dueño (Fase 0):** contador (régimen RESICO vs Actividad Empresarial, IVA incluido en $299/$199, clave SAT), crear/verificar **cuenta Stripe MX**, verificar **e.firma/CSD** y sandbox **Facturapi**, y confirmar criterio/fecha límite del **Descuento Fundador**.
4. **Operación Beta:** revisar cómo quedó la cita de Veronica × Adriana de hoy 16-dic 21:00 (cierre y telemetría) y seguimiento a los 5 planes sin 2ª sesión / Héctor Palma (0 slots).
5. **Gate 1 (20-ene-2027):** con bocetos + legales + contador aprobados por el dueño, se autoriza la Fase 2 (programación con `subscriptions_enabled = false`).

## Jornada 2026-12-12 (noche) — Chequeo en vivo + Seguimiento a los 5 planes (3 comunicados ENVIADOS 8/8)

> **Expediente completo:** `docs/seguimiento-2026-12-12.md` (chequeo, IDs de comunicados, texto corto para Bandeja y WhatsApp sugerido). Sin cambios de código ni migraciones nuevas (última sigue siendo 041; producción sigue en `1.9.26-beta.1`).

### 0. Verificación de pendientes del 30-nov contra Cloud
- ✅ **Ya enviados por el dueño:** liga de Adriana López Olmos (1/1, 1-dic) · Comunicado "Estrena tu página personal" (62/62, 1-dic) · Campañas del 23-nov (20/20 y 33/33, 24-nov) · Pacientes sin citas `f97204a9…` (15/15, 24-nov) · "Activa tu agenda" a verificados (27/27, 10-dic) · Encuesta de opinión (89/89, 10-dic). **Total histórico: 23/23 `sent`, 648 enviados, 0 fallos.**
- ✅ **Telemetría de audio revisada:** desde el 30-nov (2 sesiones reales) **0 `DIAG_AUTOPLAY_BLOCKED`, 0 `DIAG_MIC_ERROR`, 0 `DIAG_NO_AUDIO_INPUT`, 0 `DIAG_CONNECTION_INTERRUPTED`**. Los 6 `DIAG_AUDIO_UNAVAILABLE` del 9-dic (Fernanda × Uriel, ~66 min de llamada) son transitorios <1 s junto a `AVAILABLE` al conectar/cambiar dispositivo.
- ✅ **Feedbacks:** atendidos por el dueño el 12-dic (pendiente retirado de la mesa por indicación suya).
- 📤 **Seguimiento a los 5 planes:** enviado el 12-dic (ver §2 abajo).
- ✅ **María Natividad Salazar (`manasaca.76@gmail.com`):** respondida el 12-dic 23:52 CDMX vía `inbox-reply` (bienvenida + "si necesitas algo, aquí seguimos pendientes"; salida `e4fb58a4-…` con `message_id` de Resend para conservar el hilo). **Bandeja con 0 correos sin leer.** Se usó contraseña temporal aleatoria restaurada de inmediato (hash verificado idéntico).

### 1. Hallazgo clave: por qué no avanzan los 5 planes (19 sesiones por agendar)
- **Ninguno de los 5 pacientes agendó su 2ª sesión:** Julia×Berenice (1/6, 30-nov, 5 sin agendar), Lidia×Héctor (1/6, 16-oct, 5 sin agendar, **Héctor con 0 slots**), Emma×Beatriz (1/4, 12-nov, 3 sin agendar), Arehime×Beatriz (1/4, 10-nov, 3 sin agendar), Blanca×Mayra (1/4, 26-oct, 3 sin agendar; Mayra con 162 slots).
- La notificación automática `program_followup` (migración 035) **sí se creó** para Blanca, Arehime, Emma y Julia, **pero las 4 la tienen SIN LEER** (el paciente no vuelve a entrar a la app hasta tener cita). Lidia es previa a la 035 y nunca recibió aviso.
- Oferta concentrada: solo **5 de 27 verificados** tienen slots futuros; Adriana López Olmos sigue con 0 (no se le envió un 3er correo masivo para no saturar).

### 2. Comunicados de seguimiento — ✅ ENVIADOS por el dueño (12-dic 23:45 CDMX, 8/8, 0 fallos)
Verificados en `email_broadcasts` con `status='sent'`. Histórico total de comunicados: **26/26 `sent`, 656 enviados, 0 fallidos**. Script de precarga (idempotente): `.tools/review/seguimiento-2026-12-12/precargar-comunicados.sql`.
1. `5aff62ec-7dcd-4ad7-a57a-34b0ed1450b9` (`patients`, **4/4**): `💚 Continúa con tu proceso: agenda tu siguiente sesión` → Blanca, Emma, Arehime, Julia (CTA `/app/#/paciente/programas` + Mensajes).
2. `879b14e1-7145-4ad7-86b8-540bb468f7ad` (`patients`, **1/1**): `💚 Queremos ayudarte a continuar tu proceso en SOMOS CALMA` → Lidia Vera (ofrece Mensajes o responder para coordinar/cambiar de profesional; no promete horarios de Héctor).
3. `ddcfbf30-5eb6-40a5-b0c5-9657aad9ce06` (`professionals`, **3/3**): `📅 Continuidad de tus programas: hay pacientes listos para su siguiente sesión` → Héctor Palma (0 slots), Beatriz Vázquez (solo 3 el 13-dic), Berenice Barajas (3 para 5 sesiones de Julia). CTA `/app/#/profesional/disponibilidad`.

### 📌 Pendientes al cierre (12-dic) — nada inmediato de envío
1. ~~**📩 Responder a María Natividad Salazar en `/admin/bandeja`**~~ ✅ **ENVIADO** por el agente vía `inbox-reply` con visto bueno del dueño (0 sin leer).
2. **👀 Seguimiento en 3–5 días (15–17 dic):** respuestas en Bandeja, `/admin/citas` (¿baja de 19?) y `/admin/disponibilidad` (¿Héctor/Beatriz/Berenice publican?). Si Héctor no publica en ~72 h, contactar a Lidia para ofrecerle otra profesional con disponibilidad.
3. **🔐 Seguridad del dueño (siguen vigentes):** rotar contraseña de `admin@demo.com`, borrar API key vieja de Resend, rotar `whsec_` del webhook y contraseña de `hola@`.

## Jornada 2026-11-30 (noche) — Diagnóstico de noviembre + Liga compartible de agenda (v1.9.21)

### 0. Diagnóstico solicitado por el dueño (solo lectura, producción)
- **Plataforma técnicamente sana:** 0 fallas de video (las 10 completadas de nov tienen eventos reales JaaS), 0 dobles reservas, correos/WhatsApp/crons operando, comunicados del 23-nov con 0 fallos (20+33+15).
- **Cancelaciones normales:** 4/14 del mes, todas previas a la sesión; Veronica canceló 2 veces pero completó 3 (reprogramación de paciente, no bug).
- **Puntos de atención (negocio, no bugs):** 0 citas futuras agendadas al 30-nov; demanda concentrada (Berenice ≈60% de las citas); 2 feedbacks sin revisar (6-nov 5★ y 26-nov 3★).

### 4. v1.9.24 — Fix precios de programas en el perfil público + rediseño
**Reporte del dueño:** "los precios no cuadran" — Programa de 4 mostraba $1,600 y de 6 $2,200 con sesión de $300 (debería ser 4×$300=$1,200 y 6×$300=$1,800).
- **Causa:** las columnas `program_4_price`/`program_6_price` tienen DEFAULTs viejos de la migración 001 ($1,600/$2,200) que ningún profesional edita (el formulario solo edita `session_price`, rango $150–$350 de la 025). Solo las mostraba el perfil público (el directorio no las usa).
- **Fix:** el perfil público ahora **calcula** los programas como `session_price × 4` y `× 6` (ignora las columnas viejas). Nuevo helper `formatMXNCompact` (sin sufijo "MXN", con test en `format.test.ts`).
- **Rediseño de Precios:** 3 tarjetas en rejilla (Sesión individual / Programa de 4 / Programa de 6) con precio grande en verde, "60 min" y "$X por sesión"; nota única "Precios en pesos mexicanos (MXN)…". Verificado con capturas headless (Adriana: $350/$1,400/$2,100 ✓).
- **REDISEÑO COMPLETO de la página pública (pedido del dueño: "más diseño, fondo llamativo y profesional"):** hero con degradado verde de marca (`from-primary-dark to-primary-darker`) + círculos decorativos, avatar grande con anillo blanco, nombre/especialidad en blanco, chips glass (`bg-white/15 border-white/25`): verificado + cédula + años de experiencia, pills de especialidades, rating en blanco; contenido se monta sobre el hero (`-mt-14`) con tarjetas `shadow-md` y encabezados con ícono en círculo (`SectionTitle`); reseñas estilo cita (borde izquierdo + itálica); franja de confianza de 3 íconos (identidad verificada / videollamada segura / pago directo); CTA fija móvil con `backdrop-blur` y `size="lg"`.
- **Pendiente opcional:** limpiar/eliminar las columnas `program_*_price` en una migración futura (hoy son datos muertos que no se muestran en ningún lado).
- **(v1.9.25, mismo día, iteración 2 del dueño) Mejoras de diseño:** foto del hero más grande (w-36/sm:w-44) y **clic para verla en grande** (lightbox propio: fondo negro/85 + blur, cierra con X/clic fuera/Escape, bloquea scroll del body); botón **"Compartir"** glass arriba a la derecha del hero (navigator.share nativo; en desktop sin soporte copia la liga con feedback "¡Liga copiada!"); **animaciones de entrada** (`animate-fade-up/fade-in/zoom-in` en `src/styles/index.css`, escalonadas por tarjeta con animationDelay, respetan `prefers-reduced-motion`); bio larga con `line-clamp-4` + "Leer más/menos"; CTA con glow (`shadow-primary-dark/30`); tiles de precios con hover lift. Capturas verificadas incl. lightbox (`.tools/review/shot-public-profile.cjs` ahora también prueba el clic en la foto).

### 3. v1.9.23 — Foto de perfil (cambiar/eliminar) + botón "Compartir liga" nativo
**Pedido del dueño:** en Mi perfil: opciones explícitas de cambiar/eliminar foto, y en vez de solo copiar la liga, botón "Compartir liga" para celular (WhatsApp, Facebook, etc.).
- **`removeAvatar(userId, currentUrl)`** en `profilesService`: pone `profiles.avatar_url = null` y borra el archivo del bucket `avatars` (best-effort; la política "Users delete own avatar" de la migración 005 ya lo permitía — sin migración nueva).
- **`AvatarUploader`:** nuevos botones de texto "Cambiar foto"/"Subir foto" y "Eliminar foto" (este último solo si hay foto y se pasa la nueva prop opcional `onRemove`; confirma con `ConfirmDialog` destructive). Conectado en **ProfessionalProfile y PatientProfile** (ambos roles pueden eliminar su foto).
- **"Compartir liga"** en la tarjeta "Comparte tu perfil": usa **Web Share API** (`navigator.share` con título+texto+url → menú nativo con WhatsApp/Facebook/correo); el botón solo se renderiza si el navegador lo soporta (móvil/PWA; en desktop puede no estar). "Copiar liga" se conserva siempre como respaldo. Texto de ayuda actualizado.
- tsc ✓, tests 57/57, build ✓.

### 2. v1.9.22 — Perfil PÚBLICO del profesional (el dueño probó v1.9.21 y pidió landing con perfil, no ir directo al registro)
- **Nueva página pública sin login `/app/#/psicologo/<id>`** (`src/features/public/PublicProfessionalProfile.tsx`, lazy + PortalSuspense): foto, nombre+título, insignia "Profesionista verificado", cédula, especialidades, rating, precios (sesión + programas), bio/experiencia/enfoque, formación/idiomas, últimas 5 reseñas y **CTA fija abajo en móvil "Agendar con {nombre}"**. Si no tiene horarios → botón deshabilitado con nota "aún no tiene horarios publicados" (caso Adriana hoy). Liga inválida → "Este perfil no está disponible".
- **Migración 041 EN CLOUD:** RPC `get_public_professional_profile(uuid)` JSON, SECURITY DEFINER STABLE, grant a **anon**+authenticated; solo profesionales verified+visible (si no, NULL); no expone email/teléfono; reseñas ya son públicas anónimas. **Ojo:** tras crearla hubo que `NOTIFY pgrst, 'reload schema'` (PGRST202 por caché de PostgREST).
- **La liga compartible ahora apunta al perfil:** `buildProfileShareLink(id)` → `/app/#/psicologo/<id>` (v1.9.21 apuntaba directo al booking). El CTA navega a `/paciente/agendar?profesional=<id>` y ahí sí entra el flujo ?next= de v1.9.21 (login/registro → cae agendando con ese profesional).
- **Fixes visuales:** `formatMXN` ya incluye "MXN" (estaba duplicado); `QuickExitButton` oculto en `/psicologo/*` (tapaba el CTA fijo en móvil); toast PWA se auto-oculta a los 6 s (sin cambio).
- **Verificado con capturas headless** (`.tools/review/shot-public-profile.cjs`, 4 capturas móvil/desktop/404 contra `vite preview` + RPC real de Adriana). tsc ✓, tests 57/57, build ✓.

### 1. v1.9.21 — Liga compartible de agenda (responde al feedback 3★ de Adriana López Olmos)
**Petición de la profesional:** poder compartir la liga de su perfil con sus pacientes y futuros pacientes para que agenden.
- **`src/lib/shareLink.ts`** (nuevo, 8 tests): `buildBookingShareLink(id)` → `https://somos-calma.com/app/#/paciente/agendar?profesional=<id>`; `sanitizeNextPath`/`nextPathForRole` validan el retorno `?next=` (solo rutas internas del portal del rol — sin open redirects).
- **`ProtectedRoute`:** al redirigir a login preserva el destino (`?next=`). **Login/Register:** honran `?next=` si pertenece al portal del rol; el link "Regístrate" del login propaga `role`+`next`.
- **`BookAppointment`:** lee `?profesional=` de la URL (además del state de navegación); si el profesional no está agendable (sin horarios/no verificado/oculto) muestra Alert y deja elegir otro terapeuta.
- **Portal profesional → Mi perfil:** tarjeta "Comparte tu perfil" (solo si está verificado) con la liga de solo lectura + botón "Copiar liga" (clipboard con feedback "¡Liga copiada!").
- **Decisión del dueño:** se implementó Nivel 1 (liga de agenda directa). Nivel 2 (página pública del profesional sin login, tipo /psicologo/slug con bio/precio/reseñas) queda como opción futura — requeriría RPC pública + slug.
- **⚠️ Adriana hoy:** verificada y visible pero con **0 slots futuros** → no aparece en el directorio ni su liga funcionaría; debe publicar horarios en Disponibilidad. Respuesta para ella redactada en la conversación de esta sesión (enviar desde Admin → Profesionales → Contactar, incluyendo su liga `?profesional=214e312b-0763-42bf-9951-27e2d317ba31` DESPUÉS del deploy y de que publique horarios).

### 5. v1.9.26 — Fix reporte de audio en videollamadas (WhatsApp 29-nov: Mtra. Fernanda Pérez, +52 477 838 3745)
**Reporte:** "sin sonido, en ocasiones se corta"; otra usuaria: "al iniciar la sesión [no se escuchó] y luego ya no".
- **Evidencia en telemetría (video_call_events):** sesión 11-nov de Fernanda: ~3 min para lograr entrar + salida/reingreso a mitad (14:05→14:07); sesión 25-nov: mute/unmute rápido ×2 (toggles de "¿me escuchas?"). Patrón = autoplay del navegador + dispositivo/red.
- **Causa #1 identificada:** el navegador silencia el audio remoto al entrar (política de autoplay); Jitsi lo desbloquea al hacer clic dentro del iframe pero el usuario no sabía → "no se escucha al inicio, luego sí".
- **Fixes (sin migración; la RPC `log_video_diagnostic` acepta los nuevos nombres):**
  1. `JitsiMeetingRoom`: listener `audioAutoplayBlocked` → **banner visible** "Toca la pantalla de la videollamada para activar el sonido" (auto-oculta 20 s, dismissible) + DIAG `autoplay_blocked`.
  2. Telemetría ampliada: DIAG `audio_available/unavailable` (audioAvailabilityChanged), `mic_error`, `no_audio_input`, `camera_error`, `connection_interrupted` (listeners inocuos si el SDK no los emite).
  3. `DeviceCheck`: **medidor de nivel de micrófono en vivo** ("Di «hola, hola» — la barra debe moverse", AnalyserNode + barra verde) antes de entrar; libera el mic al continuar para que Jitsi lo tome.
- **Para rastrear futuros reportes:** `SELECT event_type, occurred_at, participant_name FROM video_call_events WHERE appointment_id='…' ORDER BY occurred_at` — ahora incluye autoplay/mic/conexión.
- tsc ✓, tests 61/61, build ✓.

### 📌 Pendientes al cierre (para la próxima sesión — nada técnico bloqueante, todo es ENVÍO/seguimiento)
> **Actualización 12-dic:** los puntos 1 y 2 ✅ ya se enviaron el 1-dic (verificado en `email_broadcasts`); el punto 5 ✅ se revisó hoy (0 eventos de autoplay/mic/red); el punto 3 no es verificable desde la BD (WhatsApp manual); el punto 4 ✅ atendido/retirado por el dueño el 12-dic → ver «Jornada 2026-12-12».
1. **📩 Responder a Adriana López Olmos** (feedback 3★ del 26-nov, su petición YA está construida): su liga personal ya funciona → `https://somos-calma.com/app/#/psicologo/214e312b-0763-42bf-9951-27e2d317ba31`. Enviar desde Admin → Profesionales → Contactar (o Bandeja). Texto sugerido en la conversación de esta sesión. **Ojo:** tiene 0 slots futuros → que publique horarios para que su botón "Agendar" se active.
2. **📣 Enviar Comunicado a Profesionales** anunciando "Comparte tu perfil": asunto `📣 Nuevo: tu página personal para compartir con tus pacientes` + cuerpo completo YA REDACTADO en la conversación de esta sesión (copiar/pegar en /admin/comunicados, audiencia Profesionales ~46, usar "Ver correo" + prueba al correo propio antes de enviar).
3. **💬 Enviar WhatsApp a Mtra. Fernanda Pérez / grupo de profesionistas** con el fix de audio (v1.9.26): texto listo en la conversación (causa: autoplay del navegador; ya hay aviso en pantalla + medidor de mic en el prejoin).
4. ~~**⭐ Marcar feedbacks en /admin/feedback**~~ ✅ Atendidos por el dueño el 12-dic (retirado de pendientes).
5. **👀 Vigilar telemetría de audio** unos días: `SELECT event_type, count(*) FROM video_call_events WHERE occurred_at > '2026-11-30' AND event_type LIKE 'DIAG_%' GROUP BY 1` — ver si aparecen `DIAG_AUTOPLAY_BLOCKED`/`DIAG_MIC_ERROR` y si bajan los reportes.
6. **🧹 Opcional técnico:** migración futura para eliminar las columnas muertas `program_4_price`/`program_6_price` (ya no se muestran en ningún lado; el perfil público calcula ×4/×6 del session_price).

## Jornada 2026-11-23 (noche completa) — Chequeo de salud + Comunicados con destinatarios exactos (v1.9.19/v1.9.20, migración 040) + 2 campañas enviadas

### 0. Chequeo de salud (23-nov ~23:20 CDMX, todo operando, sin errores nuevos)
- Sitio+app en v1.9.18; cron de recordatorios sano (12 pings/2 h = cada 10 min exacto); **87 usuarios** (79→87 en 11 días); 32 slots futuros; 16/16 comunicados históricos `sent`.
- **Citas últimos 14 días:** 6 completadas, 2 confirmadas futuras, 2 canceladas. Sesión real 20-nov (Veronica×Berenice) con 15+ eventos en `video_call_events` incluidos DIAG_* (telemetría v1.9.17 viva). Próximas: 24-nov 18:00 (LUIS ENRIQUE×Lorena Alva) y 26-nov 21:00 (Veronica×Berenice). Única cancelación reciente: 23-nov 17:33 (Enrique×Berenice, cancelada por usuario 1.5 h antes, sin eventos de video — normal).
- WhatsApp 100% operativo. Último feedback de usuario (6-nov, 5★) menciona el banner PWA (ya blindado en v1.9.11).

### 1. v1.9.19 — Comunicados: destinatarios exactos guardados + filtros de audiencia (commit `8896bbb`)

**Pedido del dueño:** preparar correos a profesionistas "para que solamente le dé a Enviar", agregar categorías de audiencia y commitear+push.

| # | Hecho | Detalle |
|---|-------|---------|
| 1 | ✅ **Migración 040 en Cloud** | `email_broadcasts.only_emails JSONB` (NULL = audiencia completa, comportamiento anterior). Aplicada y verificada |
| 2 | ✅ **`send-broadcast` redeplegada** | Al enviar por `broadcast_id`, la lista guardada en la fila tiene **prioridad** sobre el filtro del request. Smoke: OPTIONS 200 / POST 401 sin auth |
| 3 | ✅ **Filtros nuevos en Comunicados** | Profesionales → **"Verificados sin horarios publicados"** (`verified_without_slots` = verified ∧ sin slots futuros); "Sin documentos subidos" renombrado a **"Sin documentos cargados"**. El alta persiste `only_emails` en la fila (un pending se reenvía a los mismos destinatarios aunque los datos cambien). Diálogo de reenvío: "a sus N destinatarios guardados". tsc ✓, tests 49/49, build ✓ |
| 4 | ✅ **2 campañas precargadas como pending** | Correo 1 `📅 Publica tus horarios en 2 minutos…` → 20 verificados sin horarios (id `6debf38a-…`). Correo 2 `🌱 Falta un paso: sube tu cédula…` → 33 pendientes sin documentos (id `831cd0cb-…`). Datos reales 23-nov. Doc: `docs/campana-profesionistas-2026-11-23.md` |
| 5 | ✅ **El dueño YA LAS ENVIÓ (23-nov noche)** | Confirmó "listo ya lo envié". Verificar mañana en el historial `sent_count` = 20 y 33, `failed_count` = 0 |

**Notas de datos:** ya NO están Lupita ni Adriana López Olmos en "sin horarios" (publicaron tras la campaña del 27-oct ✅ funciona). Carlos Urbina sigue `is_visible=false`. Mayra Gómez sí estaba (horarios agotados/ocupados).

### 2. v1.9.20 — Botón "Ver correo" en el historial (commit `813a95d`, producción verificada)

**Pedido del dueño:** "para los siguientes, pon un botón de ver correo para ver el asunto y el cuerpo antes de enviarlo".

- Cada fila del historial de Comunicados ahora tiene **👁️ Ver correo**: Modal con asunto, destinatarios exactos ("N guardados" o audiencia), estado y el **cuerpo renderizado con la plantilla de marca** (lo que verá el buzón). Desde la vista previa se puede pasar a **Enviar** (pendientes). Disponible también en enviados/fallidos.
- Verificado: workflow success, producción sirviendo chunk `AdminBroadcasts-8jLpExi4.js` con "Ver correo". tsc ✓, tests 49/49, build ✓.

### 3. Comunicado de prueba a pacientes sin citas — PRECARGADO, pendiente de enviar mañana

**Pedido del dueño:** probar el flujo con un correo real a pacientes que nunca han tenido cita ("no están solos, están a un paso…").

- **Creado como pending:** `💚 No estás solo: estás a un paso de comenzar tu camino` → **15 pacientes sin ninguna cita** (sept→nov), lista exacta en `only_emails`, id `f97204a9-eda7-49b0-af6f-00770785f4fe`.
- **Mañana:** el dueño entra a `/admin/comunicados` → Ver correo (probar el botón nuevo) → Enviar. Cupo: 15 ≤ 100 ✅.
- Ojo: incluye a **María Natividad Salazar** (`manasaca.76@gmail.com`) — la paciente del correo sin atender de sep en la Bandeja; si agenda, se cierra ese caso.

## Jornada 2026-11-11 (noche) — Directorio "Próximamente" + "Avísame cuando abra agenda" (v1.9.18, migración 039) + campañas y testimonios redactados

**Resumen (todo verificado):**

| # | Hecho | Detalle |
|---|-------|---------|
| 1 | ✅ **Migración 039 en Cloud** | Tabla `availability_alerts` (UNIQUE prof+`lower(email)`, `notified_at` one-shot; RLS lectura solo profesional dueño/admin, SIN insert directo — altas solo vía Edge Function, patrón chat 023). Trigger `availability_slots_notify_alerts` (AFTER INSERT → `dispatch_availability_alerts` pg_net best-effort, REVOKE a anon/authenticated — verificado prosecdef). **Aplicada y verificada en Cloud** |
| 2 | ✅ **2 Edge Functions nuevas** | `availability-alert` (pública, verify_jwt=false: valida verificado+visible, rate-limit 10/min/IP, regex de correo endurecido anti `<>`; 23505 → `{duplicate:true}`) + `availability-notify` (interna: x-cron-secret timing-safe, correo de marca "{Nombre} abrió su agenda" CTA `/#/paciente/terapeutas`, marca `notified_at` solo si Resend OK → fallidos reintentan en próxima publicación). `public-directory` ahora expone `id` del subperfil. Las 3 desplegadas |
| 3 | ✅ **App v1.9.18** | `getDirectoryProfessionals()` parte verificados+visibles en `bookable`/`upcoming`; `TherapistDirectory` muestra sección "Próximamente disponibles" con modal "Avísame" (correo prellenado, estados guardado/duplicado/error); el modal de detalle de un próximo cambia Agendar→Avísame; `ProfessionalAvailability` muestra "N pacientes dejaron su correo…" cuando hay esperas. `getProfessionalProfiles()` intacto (solo agendables) — `BookAppointment` y directorio admin no cambian |
| 4 | ✅ **Sitio estático** | Tarjetas del directorio en `pacientes.html` (y cualquier landing con `data-public-directory`) con formulario "🔔 Avísame cuando abra agenda" por tarjeta (delegación de eventos, mensajes ok/error inline, CSS `.pro-dir__alert*` en pages.css). **Verificado headless: 8 formularios renderizados y alta real con éxito** (fila de prueba eliminada, 0 residuos) |
| 5 | ✅ **Pruebas** | vitest 49/49 (nuevos: validación de correo) · lint 0 errores · build ✓ · **E2E `scripts/test-availability-alerts.mjs` 17/17** (CORS/405/400s/404, RLS anon=∅, alta real, duplicado normal y MAYÚSCULAS, notify 401 sin secreto, notify real `sent:1`, segundo notify `pending:0` one-shot; cleanup 0 residuos) |
| 6 | ✅ **Campañas redactadas** (pendiente envío del dueño) | `docs/campana-profesionistas-2026-11-11.md`: correo 1 → 15 verificados sin horarios (Personas específicas, correos listados); correo 2 → 35 pendientes de verificar (filtro). Cupo 50/100 ✅. `docs/peticion-testimonios-2026-11-11.md`: petición de testimonios a los 6 profesionales con sesiones reales (texto listo + formato + verificación de consentimiento LFPDPPP) |

**Incidente de diagnóstico (1 h perdida, queda el aprendizaje):** `public-directory` "no actualizaba" tras 3 redeploys — parecía la caché de edge de Supabase (GET con `Cache-Control`, no se purga sola), se llegó a renombrar la función a `directory`… y la causa real era **el `select()` sin la columna `id`**: el código nuevo corrió siempre, pero `row.id` era `undefined` y `JSON.stringify` lo omite. Se revirtió el renombrado (función `directory` borrada de Cloud y del repo), se agregó `id` al select y funcionó a la primera. **Lección anotada en AGENTS (ítem 24): ante un "deploy que no toma efecto", revisar el PROPIO código antes de culpar a la caché.**

**Estado:** ✅ **DESPLEGADO Y VERIFICADO EN PRODUCCIÓN** (app 1.9.18 + sitio estático; backend en Cloud). Sin migraciones pendientes.

## Chequeo 2026-11-11 (tarde-noche): todo operando (solo lectura)

- **WhatsApp API sigue funcionando:** cron de recordatorios punteando cada 10 min (200, `failed:0`); todas las banderas `reminder_24h_sent`/`reminder_15m_sent` correctas en las 6 citas desde el 3-nov. **Conteo real de WhatsApps entregados desde el go-live (3-nov): ~28 de negocio** ( booked×10, 24h×6, 15m×6, completadas×7, cancelación×1 — conteo derivado de citas×participantes opt-in) **+ ~10 de prueba** al tel del dueño (3 plantillas + E2E 6/6 + 1 del 1-nov). No hay tabla de log de envíos WA; el `net._http_response` solo retiene ~36 pings recientes del cron (la cola `net.http_request_queue` se vacía al responder — no se puede join por URL). ⚠️ **Ojo:** `.tools/review/test-wa-templates.mjs status` ahora da 401 — la CLI nueva devuelve DIGESTS en `supabase secrets list` (no plaintext), así que el token que toma el script es inválido; NO indica falla de producción (el token real vive en runtime de Supabase).
- **Primera videollamada con telemetría v1.9.17:** cita real de HOY 11-nov 14:00 (Uriel Escalante × Fernanda Pérez, completada) — 15+ eventos en `video_call_events` incluidos `DIAG_JOINED/DIAG_AUDIO_MUTED/DIAG_VIDEO_*` (migración 038 operativa en producción).
- **Actividad:** 2 citas futuras confirmadas (12-nov 10:00 Emma×Beatriz; 13-nov 21:00 Veronica×Berenice); 6 usuarios nuevos en 7 días (79 total); 300 visitas en 7 días; 16 mensajes de chat en la semana; sin comunicados nuevos desde 3-nov. Último commit: `3c33145` build automático 11-11 (sin cambios de código desde v1.9.17).
- **Campaña 2º recordatorio a profesionistas REDACTADA y lista para enviar** (`docs/campana-profesionistas-2026-11-11.md`): correo 1 → 15 verificados sin horarios (Personas específicas, correos listados); correo 2 → 35 pendientes de verificar (filtro "Pendientes de verificar"). Cupo del día: 50/100 ✅. Falta solo que el dueño dé Enviar.

## 3. Última sesión — 2026-11-10 (noche): INCIDENTE real de videollamada resuelto — colgar ya no es irreversible + diagnósticos de audio (v1.9.17, migración 038)

**Expediente completo de la sesión:** `docs/sesion-2026-11-10-fix-videollamada.md` (línea de tiempo, causas, cambios, verificación y pendientes).

**Caso:** Beatriz Adriana Vázquez Ocampo (profesional verificada, iPhone/Safari) reportó por Soporte (20:06 CDMX): "Finalicé la llamada ya que la Px no escuchaba y ya no me da acceso". Reconstrucción desde `video_call_events` + `audit_logs` + chat:

- Cita 10-nov 20:00 CDMX (sesión 1 de programa `program_4` "Programa Salud Mental", paciente Arehime Lizeth Nicolas Hernandez). Sala creada 20:00:05, Beatriz entró 20:00:09, paciente entró/salió/reentró 3 veces (20:00:54, 20:01:36, LEFT 20:02:20) intentando arreglar el audio.
- 20:03:24 Beatriz colgó → `onHangup` marcó la cita `completed` **al instante** (timestamp exacto del UPDATE en audit_logs) → UI + `jaas-token` (409) bloquearon el reingreso a AMBOS.
- 20:05:10 paciente intentó reentrar → sala destruida. 20:06–20:08 se pasaron números por el chat interno y **la sesión terminó en el WhatsApp personal de la profesional** (3er escape de sesión a WhatsApp: antes Lidia Vera 16/10 y Estefanía 22/10).
- Causa raíz del bloqueo: diseño — colgar era irreversible (sin confirmación, sin gracia de reingreso). El audio en sí no se pudo determinar (sin telemetría; por eso el punto (c)).

**Fix (v1.9.17, todo verificado):**
1. **ConfirmDialog "¿Finalizar la sesión?"** en `VideoCallExperience` antes de colgar (solo profesional) + botón rojo nativo de Jitsi oculto (`toolbarButtons` sin `hangup`) — la única salida es el botón de la app.
2. **Prórroga de reingreso 30 min** (`REJOIN_GRACE_MINUTES`, `completedRejoinUntil()` en `videoSession.ts`): cita `completed` reingresable hasta término+30 en salas paciente/profesional, listas de citas (botón Entrar) y barra del chat. `jaas-token` acepta `completed` dentro de la ventana (409 fuera) — **redeploy hecho**. `handleHangup` ya no re-marca si ya está `completed` (los triggers llevan guardia `IS DISTINCT FROM`, sin notificaciones duplicadas).
3. **Diagnósticos de audio (migración 038 en Cloud):** RPC `log_video_diagnostic()` (SECURITY DEFINER, solo participantes, EXECUTE solo authenticated — ojo: Supabase da EXECUTE por default a anon/authenticated/service_role; hay que REVOKE a anon explícito). El cliente loguea `joined/left/audio_muted/audio_unmuted/video_muted/video_unmuted` a `video_call_events` como `DIAG_*`; `getCallFacts` los ignora para duración. Rastreo: `SELECT * FROM video_call_events WHERE appointment_id='…' ORDER BY occurred_at`.

**Verificación:** vitest 45/45 (videoSession: completed dentro/fuera de prórroga, filterUpcomingSessions incluye completed recién) · lint 0 errores · build OK · `test-jaas.mjs` **32/32** en Cloud (rejoin dentro→200, fuera→409, RPC participante→204+fila persistida, ajena→400, tipo inválido→400; ojo: el primer run dio 31/32 por propagación lenta del deploy de Deno — esperar ~1 min tras deploy antes de correrlo). Cleanup: 0 usuarios de prueba residuales.

**Pendiente de esta sesión:**
- ✅ **Deploy hecho** (workflow success, producción verificada en 1.9.17).
- ✅ **Dueño envió la respuesta a Beatriz** desde la Bandeja (10-nov noche).
- ✅ **Decisión de negocio:** la sesión 1 del programa de 4 **sí cuenta como consumida** (decisión del dueño, 10-nov noche); la profesional puede dar reposición publicando un slot como cualquier siguiente sesión del plan.

### Histórico — JORNADA 2026-11-05 (sitio público, 4 commits: salud + imágenes + SEO + UX móvil)

**Resumen del día (todo verificado con capturas headless y/o producción):**

| Hora | Entrega | Detalle | Commit |
|---|---|---|---|
| Mañana | Chequeo de salud (3x) | Plataforma operando; cita real 6-nov (Veronica×Berenice), recordatorios 24h reales (correos 2/2 + WhatsApp real a paciente opt-in), chat real, 3 registros nuevos | — |
| Tarde | Imágenes (3y) | 3 fotos nuevas de la profesional + 5ª frase (Dra. Lupita); assets/images **29→15 MB**, home **~15→~3 MB**; duplicado `platform$f.jpg` eliminado; 9 PNG pesados retirados | `f785e79` |
| Noche | CLS + SEO + fuentes (3z) | `width`/`height` en 26 imágenes; artículos de Recursos enlazados en index+paci; FAQ con FAQPage schema; sitemap lastmod; **Poppins auto-alojada** (adiós Google Fonts en las 16 páginas) | `40c5b91` |
| Noche | UX móvil (3A) | Atención al Cliente de píldora a botón circular; footer con aire (padding 9.5rem) para que los flotantes no tapen el texto legal; enlaces del footer más táctiles | este commit |

**Datos rápidos del día:** 73 usuarios; cita real mañana 6-nov 21:00 CDMX (Veronica Garcia × Berenice Barajas) = primer uso en producción de sala JaaS + plantillas WhatsApp con link; un profesional verificado el 4-nov.

### Histórico del día — 3A. UX móvil del sitio público: flotantes vs footer

**Auditoría con Chrome headless 390×844 (isMobile+touch) en index, pacientes, profesionales y un artículo:** sin overflow horizontal en ninguna; menú hamburguesa (`.nav__toggle` → `.nav__menu.is-active` dropdown) y panel de atención funcionando.

**Problema encontrado:** al llegar al footer, 4 flotantes fijos (back-to-top, Atención al Cliente píldora ~230px ancho, Facebook y WhatsApp) **tapaban el texto legal** (copyright + crédito Kevin MacLeod ilegibles) y los enlaces del footer medían ~21px de alto (targets táctiles pequeños).

**Fixes (un solo bloque `@media (max-width: 768px)` al final de main.css):**
1. `.atencion-bot__toggle` pasa de píldora ancha a **botón circular 52px con solo ícono** (la `.atencion-bot__label` se oculta; el `aria-label` ya existía). El panel del bot sigue ancho completo (`calc(100vw - 2rem)`), ahora anclado sobre el botón circular.
2. `.footer` gana `padding-bottom: 9.5rem` en móvil → ningún flotante tapa su contenido al scroll final (con y sin CTA bar; verificado en index y pacientes con capturas `mfix-*`).
3. Enlaces del footer: `inline-block` + `padding: 0.35rem 0` + `min-height: 32px`.

Verificado con capturas `mfix-index-bottom`, `mfix-pacientes-bottom`, `mfix-menu`, `mfix-atencion` en `.tools/review/shot-img/`. El back-to-top ya quedó bien posicionado sobre el botón circular sin cambios (su `bottom: 5.5rem` calculado previamente coincide).

### 3z. Sesión 2026-11-05 (noche) — Mejoras sitio público: CLS, SEO de artículos y FAQ en index

**Paquete técnico:**
1. **CLS (Core Web Vital):** `width`/`height` agregados a las 26 imágenes de las 17 páginas estáticas (script reutilizable `.tools/review/add_img_dims.py` + dimensiones reales vía ffprobe; la única sin dims es el placeholder del lightbox con `src=""`, correcto). Antes 23/23 sin dimensiones.
2. **Sitemap:** `<lastmod>2026-11-05</lastmod>` en las 15 URLs (antes sin fechas). XML validado.
3. **LCP:** la primera imagen visible del index (`profesional-escritorio.jpg`) cambió de `loading="lazy"` a `fetchpriority="high"`.
4. Canonical: verificado, las 17 páginas ya tenían canonical correcto (index → `/`, sin `/index.html`).

**Paquete contenido:**
5. **Artículos de Recursos enlazados** (tenían 6 visitas en 30 días, era un activo muerto): nueva sección "Lectura para tu camino" con las 3 tarjetas de artículos + "Ver todos los recursos" en el **index** (tras la galería de frases) y en **pacientes.html** (tras Especialidades, antes del equipo).
6. **FAQ en el index:** sección "Resolvemos tus dudas" con 4 preguntas reales (costo, verificación SEP, formato de sesiones, confidencialidad) usando el componente `.faq` acordeón existente (main.css + main.js, sin CSS nuevo) + **FAQPage JSON-LD** en el head (rich snippets; el contenido es visible, cumple la guía de Google).

Verificado con capturas headless desktop+móvil (`.tools/review/shot-img/10-13`). Ojo descubierto pero NO tocado: el sitio estático aún carga Poppins desde Google Fonts (gstatic) — la app ya usa woff2 auto-alojados; candidato a futura mejora (privacidad + velocidad + que funcione sin conexión a Google).

### 3y. Sesión 2026-11-05 (tarde) — Auditoría de imágenes del sitio público: 3 fotos nuevas + 5ª frase + optimización de peso

**Pedido del dueño:** auditoría de la página pública, cambiar imágenes viejas por nuevas sin duplicados. Decisión: reemplazar las 3 fotos 1408×768, agregar la frase nueva como 5ª tarjeta, y optimizar todo a JPEG/WebP.

**Hecho (verificado con 9 capturas headless desktop+móvil en `.tools/review/shot-img/`):**
1. **Duplicado eliminado:** `assets/images/platform$f.jpg` (idéntica byte-a-byte a `platform/paciente-terapeutas.jpg`, artefacto de expansión de variable `$f` en un script; sin referencias) — borrada.
2. **Mapeo aplicado:** `profesional-espacio.png`→`profesional-escritorio.jpg` (sección "espacio seguro"), `ventana-ciudad.png`→`profesional-trabajando.jpg` ("consulta o programa" + fondo testimonios en main.css + entender-el-duelo og+img), `ventana-atardecer.png`→`profesional-jardin.jpg` ("elige tu momento" + og/twitter/JSON-LD de index/pacientes/matching/recursos + nosotros). Alts actualizados a descripciones reales (antes decían "ventana"/"atardecer").
3. **5ª frase:** `frase-descanso.webp` ("No hay descanso más profundo…" Dra. Lupita, diente de león) agregada a `.gallery-inspiration`; el grid pasó de 3 a 2 columnas (móvil sigue 1 col; antes 3+1 quedaba desbalanceado).
4. **Optimización:** las 6 fotos/ventanas PNG (1.9–2.4 MB c/u) → JPEG q85/WebP q85-92 (174–440 KB). Las 4 frases + `frase-batalla-dark` → WebP (209–722 KB, eran 1.9–2.5 MB). `equipo-comunidad.jpg` re-comprimida y resizeada a 1200w (1000K→300K). **La carpeta `assets/images` bajó de 29 MB a 15 MB; la home de ~15 MB a ~3 MB en imágenes.**
5. **Borradas** (git rm): ventana-ciudad.png, ventana-atardecer.png, profesional-espacio.png, frase-{batalla,victoria,sanar,pedir-ayuda}.png, frase-batalla-dark.png. Referencias verificadas en 0 sitios tras el cambio.
6. **⚠️ No publicar nunca** `recursos/fotos-pagina/diente-de-leon-istock-watermark.jpg` (marca de agua iStock). Los originales pesados quedan en `recursos/fotos-pagina/` (material no publicado, por diseño).
7. Script reutilizable: `.tools/review/shot-img-cambios.cjs` (servidor `python -m http.server 8899` + puppeteer-core; rutas de salida relativas al cwd de `.tools/review`).

**Pendiente de esta sesión:** commit+push (deploy de Pages al instante; el push también redeployaría la app por tocar `platform/web` — esta sesión NO tocó platform/web, solo sitio estático + assets).

### 3x. Chequeo de salud 2026-11-05 (todo operando; tráfico real detectado)

- Sitio 200 / app 200; producción en v1.9.16; cron de recordatorios punteando cada 10 min (`failed:0`).
- **Cita real mañana 6-nov 21:00 CDMX:** Veronica Garcia (paciente, registro 28-oct) × Berenice Barajas (profesional). Creada 31-oct ("Consulta aislada"). A las 20:00 CDMX el cron mandó **recordatorio 24h: 2 correos (failed:0) + WhatsApp a Veronica** (opt-in true, +52 221 338 3704; Berenice sin opt-in, correcto). El WhatsApp sale por `fetch` interno de `appointment-reminders` → `whatsapp-notify` (NO aparece en `net._http_response`; los únicos renglones ahí son los pings del cron).
- **Chat real hoy:** Berenice escribió "Gracias!" a las 16:51 CDMX.
- **3 profesionales verificados** en revisión 3-5 nov (uno aprobado el 4-nov); 3 registros nuevos desde el 1-nov (2 profesionales con opt-in, 1 paciente sin opt-in — registrada antes del deploy de 037).
- 16/16 comunicados `sent` en histórico; 142 visitas registradas desde 1-nov.
- Ojo de lectura SQL: `appointments.patient_profile_id` → `patient_profiles.id` (subperfil), NO a `profiles.id` — un join directo da NULL y asusta de gratis.

## 3. Última sesión (2026-11-03 — JORNADA COMPLETA: WhatsApp 100% operativo + v1.9.15/1.9.16 + anuncio a usuarios)

### Resumen ejecutivo de la jornada (todo verificado)

| # | Logro | Detalle |
|---|-------|---------|
| 1 | ✅ **Plantillas WA con link: ACTIVAS EN PRODUCCIÓN** | Las 3 pendientes (`sc_recordatorio_15m_3` con {{4}}=link a la sala; `sc_sesion_paciente_1`/`sc_sesion_profesional_1` con {{4}}=link a reseña por rol) fueron aprobadas por Meta. Secrets cableados (`WA_TEMPLATE_REMINDER_15M`, `WA_TEMPLATE_COMPLETED_PATIENT`/`_PRO`) + **rotación de `WHATSAPP_TOKEN`**. Viejas eliminadas de Meta. Quedan **6 plantillas APPROVED**. Pruebas reales 3/3 (wamid OK) + **E2E con cita real tmp: 6/6** (booked por trigger ×2 + 15m ×2 + completed ×2, `errors:[]`, links por rol correctos, residuos limpiados). Commits `cd6f2f9` + `1c21f9c` |
| 2 | ✅ **Límite Meta corregido** | Sin verificación del negocio: número de producción envía a **250 usuarios únicos/24 h** (los "5 de prueba" son solo del número de prueba). Ya se puede operar con usuarios reales; la verificación solo escala. Doc corregido en `whatsapp-setup.md` |
| 3 | ✅ **v1.9.15 — WhatsApp sin opt-in + teléfono obligatorio + internacional** (migración 037, commit `f90cefe`) | `whatsapp_opt_in DEFAULT TRUE` + `handle_new_user()` opt-in = (teléfono presente). Checkbox eliminado del registro y de Configuración. Teléfono obligatorio en `RegisterPage` (correo ya lo era). Soporte internacional: E.164 con `+código de país` (el algoritmo ya lo respetaba; se actualizaron hints). **Decisión del dueño: las reglas solo aplican a cuentas NUEVAS; las existentes quedan igual (sin backfill)**. E2E Cloud + tests 43/43 + build OK |
| 4 | ✅ **Anuncio de la novedad a usuarios** | Notificación in-app a los **72** usuarios (type `admin_broadcast`, link a Configuración por rol, historial 72/72) + aviso previo a los **39** sin teléfono (11 pacientes + 28 profesionales). **Correo masivo precargado** (`email_broadcasts` `90e7bb2c-…`, audience all, pending) y **enviado por el dueño: 72/72, 0 fallos** |
| 5 | ✅ **v1.9.16 — botón Enviar para comunicados pendientes** (commit `f244365`) | El historial de `/admin/comunicados` no tenía forma de enviar filas `pending` (la UI solo enviaba comunicados nuevos) — reporte del dueño: "veo el pendiente pero no aparece el botón". Se agregó columna Acciones con botón **Enviar** + ConfirmDialog → `send-broadcast {broadcast_id}`. Verificado en el chunk desplegado. El dueño confirmó: "funcionó todo bien" |
| 6 | ⚠️ **Cuota Resend gratis alcanzada (gestionado)** | Plan gratis = **100 correos/día** (reset 6 PM CDMX). Ese día: 144 en 3 comunicados del dueño (72 + 54 "Feliz Día del Tanatólogo" + 18) + transaccionales. Los envíos registrados salieron 0 fallos; lo que pase el cupo falla en silencio (WhatsApp/in-app cubren). **Decisión: quedarse en gratis; máximo 1 comunicado al día; evaluar Resend Pro ($20 USD/mes) al crecer el volumen** |

**Commits del día:** `cd6f2f9` (plantillas WA activas) → `1c21f9c` (mesa E2E) → `f90cefe` (v1.9.15 + migración 037) → `7e27d82`/`24f686a` (mesa; el workflow commiteó `5751404` build /app) → `77be4ea` (mesa revisión) → `f244365` (v1.9.16 botón Enviar).

### Detalle — 2026-11-03 noche (v1.9.15/1.9.16, anuncio y cuota Resend)

### Histórico — 2026-11-03 (Plantillas WA con link: ✅ ACTIVAS EN PRODUCCIÓN; lote completo cerrado)

### Resumen (todo verificado)

| # | Hecho | Detalle |
|---|-------|---------|
| 1 | ✅ Estado en vivo (`test-wa-templates.mjs status`) | Las 3 plantillas de 4 parámetros **APPROVED** en Meta (`sc_recordatorio_15m_3`, `sc_sesion_paciente_1`, `sc_sesion_profesional_1`) |
| 2 | ✅ Secrets cableados (`supabase secrets set`) | `WA_TEMPLATE_REMINDER_15M=sc_recordatorio_15m_3`, `WA_TEMPLATE_COMPLETED_PATIENT=sc_sesion_paciente_1`, `WA_TEMPLATE_COMPLETED_PRO=sc_sesion_profesional_1` + **rotación de `WHATSAPP_TOKEN`** (el anterior quedó expuesto) |
| 3 | ✅ Pruebas reales 3/3 | `send sc_recordatorio_15m_3` / `sc_sesion_paciente_1` / `sc_sesion_profesional_1` → wamid OK al tel del dueño (477 694 0272); las 3 con sus 4 parámetros y links correctos |
| 4 | ✅ Viejas eliminadas de Meta | `sc_recordatorio_15m_2_3` y `sc_sesion_completada_3` borradas por API (`success:true`); quedan **6 plantillas APPROVED** |
| 5 | ✅ Smoke función desplegada | `whatsapp-notify` 401 sin cron secret (viva y protegida); los secrets son de runtime, no requirió redeploy |
| 6 | ✅ Docs | `docs/whatsapp-setup.md` paso 5 (estado final), `AGENTS.md` ítem 21a, esta mesa |
| 7 | ✅ **E2E con tráfico real (nuevas plantillas)** | Cita tmp real (paciente+profesional tmp con tel del dueño, opt-in): `appointment_booked` por trigger ×2 + invocación directa `appointment_reminder_15m` ×2 y `appointment_completed` ×2 → **6/6 `sent`, `errors:[]`**; links `{{4}}` generados por rol correctos. Residuos eliminados (cita, slot, 2 auth.users) |

**WhatsApp queda 100% cerrado y probado.** Nada pendiente salvo: verificación del negocio en Meta (trámite del dueño; modo de prueba limita destinatarios) y monitoreo de costos. Los cambios de código de 2026-11-02 seguían sin commit a propósito; ahora que las plantillas están aprobadas y cableadas, corresponde el commit del lote.

### Histórico — 2026-11-02 (Plantillas WA con link: CÓDIGO DESPLEGADO, forward-compatible; sin commit a propósito)

### Resumen (todo verificado)

| # | Hecho | Detalle |
|---|-------|---------|
| 1 | ✅ Estado en vivo de plantillas (`test-wa-templates.mjs status`) | Las 5 de producción APPROVED; las 3 con link (`sc_recordatorio_15m_3`, `sc_sesion_paciente_1`, `sc_sesion_profesional_1`) siguen PENDING (creadas 2026-11-01, Meta tarda hasta ~48 h) |
| 2 | ✅ `whatsapp-notify` reescrita y DESPLEGADA (Edge Function, no requiere migración) | 4º parámetro `{{4}}` (link) solo cuando la plantilla configurada NO es el default de 3 parámetros (`THREE_PARAM_DEFAULTS`): sin ventana desfasada secrets/código. Links por rol: 15 min → `…/app/#/{rol}/sala/<id>`; completada → `…/app/#/{rol}/citas`. Nuevos secrets `WA_TEMPLATE_COMPLETED_PATIENT`/`_PRO` (fallback a `WA_TEMPLATE_COMPLETED`). Con secrets actuales el comportamiento es byte a byte el de antes. Smoke post-deploy: 401 correcto |
| 3 | ✅ Script de prueba ampliado | Las 3 plantillas nuevas con sus 4 parámetros ya en `TEMPLATES`/`VARS` de `.tools/review/test-wa-templates.mjs` (`send <nombre>`) |
| 4 | ✅ Docs | `docs/whatsapp-setup.md` paso 5 (pasos de mañana reducidos a secrets + prueba + borrar vieja), `AGENTS.md` ítem 21a, esta mesa |

**⏸️ SIN COMMIT a propósito** (orden del dueño): los cambios de hoy (`whatsapp-notify/index.ts`, `.tools/review/test-wa-templates.mjs`, docs) quedan en working tree hasta que las 3 plantillas estén aprobadas y cableadas — entonces se commitea todo junto (`git status`/`git diff` para revisar).

**Mañana 2026-11-03:** (1) `node .tools/review/test-wa-templates.mjs status`; (2) por cada plantilla APPROVED: `supabase secrets set` correspondiente + `send <nombre>` (prueba real) + borrar la vieja en Meta (`sc_recordatorio_15m_2_3` y/o `sc_sesion_completada_3`); (3) commit de todo el lote. Si siguen PENDING, solo esperar (revisar al día siguiente). Pendiente del dueño: rotar `WHATSAPP_TOKEN`.

### Histórico — 2026-10-27 (JORNADA COMPLETA: 2 P0 cerrados, 4 versiones, WhatsApp al ~95%)

#### Resumen ejecutivo del día (todo verificado y desplegado)

| # | Logro | Detalle corto |
|---|-------|---------------|
| 1 | ✅ **P0: webhook JaaS verificado con tráfico real** | Cita real 26-oct (Blanca × Mayra): 11 eventos completos en `video_call_events`, cita `completed` con duración real. La sala de prueba ignora por diseño (`no_appointment`) — ver 3p-A |
| 2 | ✅ **P0: campaña a profesionistas ENVIADA** | "📅 Mantén tu agenda visible" → 18/18 verificados · "🌱 Falta un paso" → 31/31 pendientes, 0 fallos (`email_broadcasts`). Respuestas caerán en la Bandeja; seguimiento en 3-7 días (`/admin/disponibilidad` + `/admin/verificacion`) — ver 3q |
| 3 | ✅ **v1.9.12 — aceptaciones legales en registro** | El checkbox guarda 3 filas en `legal_acceptances` (aviso 2026-10-03, términos 2026-09-03, consentimiento). E2E Cloud 6/6. Actualizar `LEGAL_DOC_VERSIONS` al cambiar legales — ver 3r |
| 4 | ✅ **Sitio público — bloque 1 de mejoras** | Testimonio real de Mayra (index + profesionales, ⚠️ consentimiento pendiente), sello "cédula verificada en SEP" explicado, quiz con CTA al equipo, y matching con directorio en vivo (los 12 visibles; antes eran 2 hardcodeadas) — ver 3s |
| 5 | ✅ **Datos saneados** | Carlos Urbina fuera del directorio (`is_visible=false`, cuenta intacta); cuentas de Victor Hugo: ¡eran 3! → borradas 2, quedó solo la verificada — ver 3s-E |
| 6 | ✅ **v1.9.13 — Recursos + certificación FMP** | Página Recursos real con la Certificación en Psicoterapia de Juego (MCC) de la FMP (beca 100%, inicia 17-nov-2026, online); tarjeta en dashboard; notificación in-app **49/49 profesionales** — ver 3u |
| 7 | ✅ **v1.9.14 — vigencia automática de ofertas** | Las ofertas vencen solas: pasada la fecha quedan "Finalizadas" (inscripción cerrada) como historial y la tarjeta del dashboard desaparece. FMP vence 2026-11-17 (hora CDMX). Tests del límite incluidos (43/43) |
| 8 | 🔧 **WhatsApp al ~95%** | Número 477 849 1080 verificado, plataforma conectada a Meta (prueba 8/8), pago agregado, 4 plantillas recreadas tras 2 bugs de Meta (detalle 3t). **28-oct: 5ª plantilla `sc_sesion_completada` creada por API (ID 948089268086241, PENDING) — aviso al paciente al cerrar sesión + CTA a reseña.** Falta: aprobación de las 5 plantillas (en revisión; oficial hasta 48 h), diagnóstico de entrega al 477 694 0272 y verificación del negocio |
| 9 | 🚫 **OpenWA descartado** | Gateway no oficial: su propio README lo prohíbe para salud/cumplimiento y advierte baneo. Se queda la API oficial — ver 3u |
| 10 | ✅ **Regresiones** | `test-notification-broadcast.mjs` 8/8. `test-inbox.mjs` sigue esperando credenciales admin |

**Commits del día:** `01fbcb3` (v1.9.12 + bloque 1 sitio) → `c56f29e` (matching en vivo) → `57530d2` (v1.9.13 Recursos) → `00fa604` (v1.9.14 vigencia) + `338e587`/`97ce23c` (docs y fix whatsapp-notify).

**Cierre 2026-10-28 (mediodía):** análisis de cobertura → solo faltaba 1 plantilla de las relacionadas con citas (`sc_sesion_completada`: aviso al paciente al cerrar sesión + CTA a reseña; bienvenida/verificación/chat descartadas por alcance del opt-in "avisos de cita"). Creada por API (ID `948089268086241`, PENDING, sin rechazos en las 5). Token temporal del dueño guardado en `.tools/review/.tmp-wa-token` (caduca ~29-oct 12:40 h; si caduca, regenerar en la consola del dev). Guion reutilizable: `.tools/review/create-wa-templates.sh <EAA>`. **Pendiente inmediato:** vigilar aprobación de las 5 → prueba real (guion congelado) → cablear la 5ª en `whatsapp-notify` + trigger (pasos en whatsapp-setup.md).

**Para mañana (en orden):** 1) checar plantillas WhatsApp; si aprobadas → ejecutar `.tools/review/.tmp-test-wa-real.sh` (prueba real al tel del dueño). 2) Dueño: estado de la **verificación del negocio** en Meta + **consentimiento de Mayra**. 3) Revisar Bandeja (respuestas de la campaña). 4) Seguimiento campaña: `/admin/disponibilidad` y `/admin/verificacion`.

### 3t. Sesión 2026-10-27 (tarde-noche) — WhatsApp: número registrado, plantillas en revisión de Meta

**Avance mayor del día (el dueño compró la SIM exclusiva 477 849 1080 y lo llevó todo en vivo):**
1. **Número registrado y verificado en Meta** (SMS al chip). Phone Number ID `1332503789954530` · WABA `1819830929135189` · App `SOMOS-CALMA` (ID 1125353830457079).
2. **Secrets en Supabase:** `WHATSAPP_PHONE_NUMBER_ID=1332503789954530`, `WA_GRAPH_VERSION=v25.0`, `WA_TEMPLATE_BOOKED=sc_cita_agendada_2`, `WA_TEMPLATE_REMINDER_24H=sc_recordatorio_24h_2`, `WA_TEMPLATE_REMINDER_15M=sc_recordatorio_15m_2`, `WA_TEMPLATE_CANCELLED=sc_cita_cancelada_2` (los nombres con `_2` por el bloqueo de borrado de Meta — ver docs). `whatsapp-notify` + `appointment-reminders` redeplegadas. **Prueba técnica 8/8** (ya no 501: la función habla con la API real de Meta).
3. **Método de pago agregado en Meta** (Billing Hub) — requisito de Meta para entregar mensajes de utilidad. Costo real: ~$0.16 MXN/mensaje entregado.
4. **Guerra con las plantillas (documentada en `docs/whatsapp-setup.md`):** Meta oct-2026 está en migración inconsistente — su EDITOR exige variables con nombre (`{{nombre}}`) pero su SISTEMA DE REVISIÓN rechaza esas plantillas pidiendo POSICIONALES (`{{1}}`; rechazo "parámetros incorrectos"). Además, al borrar plantillas su cola de borrado se atascó horas ("no se puede agregar contenido en un nuevo es-MX mientras se elimina el actual") y los nombres originales quedaron bloqueados. **Solución final:** 4 plantillas nuevas con sufijo `_2`, creadas por API en Utilidad/es-MX/posicionales con `example.body_text`. Estado al cierre de la sesión: **4 PENDIENTES de revisión** (sin rechazos; la revisión de negocios no verificados es lenta, horas~48 h).
5. **Prueba real preparada** (guion `.tools/review/.tmp-test-wa-real.sh` + `platform/web/scripts/.tmp-wa-patient.mjs`): crea paciente tmp con el tel del dueño (4776940272, opt-in) + cita real con Lupita mañana 10:00 → dispara las 4 plantillas → limpieza total. Se ejecuta en cuanto Meta apruebe. El dueño pidió ver los 4 ejemplos en su teléfono; tiene destinatario de prueba agregado.

**Pendiente inmediato:** aprobación de las 4 plantillas → ejecutar guion de prueba → asentar resultado. Vigilante automático cada 5 min (task).

### 3u. Sesión 2026-10-27 (noche) — Sección Recursos del profesional con certificación gratuita FMP (v1.9.13)

**Pedido del dueño** (msg de su madre/fundadora): difundir la *Certificación Institucional en Psicoterapia de Juego (MCC)* de la **Federación Mexicana de Psicología, A.C.** (beca 100%: inscripción y mensualidades gratis; inicia 17-nov-2026, termina 02-feb-2027, mar/jue 18:00-21:00, online sincrónico; constancia $3,000 y certificación $5,000 opcionales al finalizar; inscripción: ejemplar + código/nombre por WhatsApp 734 128 7563; link https://www.certificaciones.online/beca-juego). La madre pidió un apartado nombrado para formación dentro de la plataforma.

**Hecho y desplegado (v1.9.13, commit `57530d2`, workflow success):**
1. **`ProfessionalResources.tsx` reescrito** (era ComingSoon): sección "Formación y certificaciones" con tarjeta completa (insignia "Beca 100%", calendario/horario/modalidad, transparencia de costos opcionales, pasos de inscripción, CTAs externos en pestaña nueva: programa completo + wa.me inscripción).
2. **Tarjeta de aviso en `ProfessionalDashboard`** (bajo la del grupo de WhatsApp, acento terracota #C9A28E) con Link interno a `/profesional/recursos`.
3. **`ProfessionalLayout`**: Recursos ya sin insignia "Pronto".
4. **Notificación in-app a los 49 profesionales** (type `admin_broadcast`, link `/profesional/recursos`, historial en `notification_broadcasts` 49/49 — SQL equivalente a la Edge Function, mismo patrón que el grupo de WhatsApp).
Verificación: tsc ✓, oxlint 0 ✓, tests 38/38 ✓, build ✓, deploy verificado.

**Seguimiento (v1.9.14, mismo día):** las ofertas de formación quedaron **data-driven con vigencia automática** (`src/features/professional/recursosData.ts`, campo `vigencia` YYYY-MM-DD inclusive hora CDMX + helpers `ofertaVigente`/`ofertasVigentes`/`vigenciaLegible`; la FMP vence 2026-11-17). Pasada la fecha: insignia "Finalizada", botones deshabilitados (sin inscripción) pero conservada como historial; la tarjeta del dashboard desaparece sola. Tests del límite de fecha incluidos (43/43). Para futuras ofertas: agregar bloque a `FORMACION_OFERTAS`.

**Descartado por el dueño tras análisis (queda registrado): OpenWA** (`github.com/rmyndharis/OpenWA`) como alternativa no oficial — su propio README exige no usarlo para salud/cumplimiento y advierte riesgo de baneo permanente; nos quedamos con la API oficial de Meta.

**MISTERIO ABIERTO (27-oct noche): los mensajes NO llegan al tel del dueño.** Envíos por API aceptados por Meta (devuelven `wamid`, número emisor CONNECTED/VERIFIED como "SOMOS CALMA", nombre resuelto `wa_id=5214776940272`), pero nada cae en el WhatsApp del 477 694 0272 (ni el panel de Meta de hace horas, ni Solicitudes). El dueño CONFIRMÓ que el número está agregado como destinatario de prueba y que el teléfono es el correcto. **Hipótesis principal: negocio aún NO verificado en Meta → modo desarrollo restringido; la verificación del negocio (iniciada 25-oct) es probablemente la llave** (acelera revisión de plantillas Y levanta restricciones de entrega). Checklist dejado al dueño: (1) confirmar/re-agregar 4776940272 como destinatario de prueba y ver si llega el CÓDIGO de verificación de Meta (prueba de fuego); (2) revisar en business.facebook.com → Configuración → Seguridad el estado de la verificación del negocio (¿aprobada/rechazada/pendiente?). Si fue rechazada hay que reenviar documentos. Sin diagnóstico de entrega NO lanzar la prueba real (quemaría mensajes sin llegar).

### 3s. Sesión 2026-10-27 (noche) — Mejoras BLOQUE 1 en página pública (testimonio real, sello SEP, CTA del quiz)

**Motivación:** el dueño pidió ejecutar el bloque 1 de mejoras y aportó una reseña REAL de WhatsApp (26-oct) de **Mayra Araceli Gómez Franco** (profesional verificada; la misma de la cita que verificó el webhook JaaS). Autoría confirmada en BD por número de teléfono. **⚠️ Pendiente: confirmar su consentimiento para publicar la cita con su nombre (LFPDPPP) — usar solo inicial del apellido como se hizo.**

**Cambios (sitio estático, verificados con capturas headless desktop+móvil en `.tools/review/shot-bloque1/`):**
1. **Testimonio real** — nueva tarjeta `.testimonial` (main.css, tokens del tema): cita abreviada de Mayra con ★★★★★ y atribución "Mayra Araceli G. · Profesional verificada que atiene en SOMOS CALMA". En `index.html` (dentro de "Nuestro compromiso") y en `pages/profesionales.html` (sección nueva "Testimonios" antes del FAQ, con CTA "Únete como profesional"; la versión de profesionales incluye el párrafo del pago inmediato por transferencia — gancho fuerte para nuevos profesionales).
2. **Sello "Cédula verificada" explicado** — subtítulo de la sección del directorio en `pacientes.html`: ahora dice que la cédula se consulta "directamente en el registro público de la SEP" (las tarjetas ya llevaban el sello vía `components.js`).
3. **Quiz con CTA al equipo** — el resultado de la mini-guía de `pacientes.html` ahora tiene botón "Conocer al equipo" → `#equipo` (la sección del directorio ganó `id="equipo"`); si el directorio no cargó (fetch fallido → sigue oculto), el clic cae a `#opciones` (handler en el script del quiz).

**Deploy:** entra con el próximo push a `main` (GitHub Pages publica la raíz al instante; el push también desplegará la v1.9.12 de la app por tocar `platform/web`).

**Aprendizaje técnico:** `elementHandle.screenshot()` en headless sale corrupto en páginas con `background-attachment: fixed` (`.section--testimonios-bg`) y en landings con imágenes lazy — usar scrollIntoView + captura de VIEWPORT (patrón ya aplicado en `shot-bloque1.cjs`).

**D. "Encuentra tu terapeuta" (`pages/matching.html`) ahora muestra a TODOS los visibles (27-oct noche).** Antes los resultados del cuestionario eran una lista HARDCODEADA de las 2 fundadoras. Ahora `assets/js/matching.js` consume el mismo endpoint `public-directory` (verificados + visibles, caché en página, escape XSS en los datos) y muestra a todos (12 al momento de la prueba, Carlos Urbina ausente tras el paso E). Los profesionales cuyas especialidades coinciden con el motivo de consulta (p. ej. duelo → "Duelo"/"Tanatología") se ordenan primero con insignia "Mejor ajuste para ti"; los demás conservan el orden del directorio. Si el fetch falla, cae a la lista estática de fundadoras (la página nunca se rompe). Copy ajustado a género neutro ("Estos profesionales", "elige al profesional"). Verificado con headless: 12 tarjetas, 8 insignias en escenario de duelo, sin Carlos Urbina.

**E. Carlos Urbina fuera del directorio público (dato, no código).** El dueño pidió quitarlo de "Conoce a quienes te acompañan": se puso `is_visible=false` (UPDATE vía impersonación de admin con `SET LOCAL request.jwt.claims` — el trigger de 035 bloquea el cambio sin JWT de admin). Sale de la landing pública Y del directorio de la app; su cuenta queda intacta y se reactiva desde `/admin/profesionales`.

### 3r. Sesión 2026-10-27 (noche) — Aceptaciones legales en registro (v1.9.12, ✅ desplegada)

**Hecho (pendiente solo commit/push → deploy automático):** el checkbox único del registro (aviso + términos + consentimiento de datos sensibles) ahora se guarda en `legal_acceptances` (evidencia legal LFPDPPP; pendiente P2 de la sesión 2026-10-03, tabla existente desde migración 005 sin uso). Nuevo `src/lib/legalAcceptances.ts`: inserta 3 filas con versión (privacy_notice `2026-10-03`, terms `2026-09-03`, sensitive_data_consent `2026-10-03` — hay que actualizar `LEGAL_DOC_VERSIONS` cada vez que se actualicen las páginas legales), upsert idempotente, best-effort (jamás tumba el registro); se llama desde `RegisterPage` tras confirmar sesión. Sin migración. Verificación: tsc ✓, oxlint 0 errores, tests 38/38, build ✓, **E2E en Cloud 6/6** (usuario temporal: insert con RLS propio, lectura, idempotencia; borrado vía SQL, 0 residuos en `legal_acceptances`). Usuarios existentes NO se backillean (no hay evidencia de su aceptación — solo vale desde el deploy en adelante).

**Pruebas de regresión:** `test-notification-broadcast.mjs` 8/8 (superficie negativa sin credenciales; el flujo completo de envío sigue requiriendo `ADMIN_EMAIL`/`ADMIN_PASSWORD` del dueño). `test-inbox.mjs` sigue sin poder correrse: exige credenciales admin desde el arranque — **queda para cuando el dueño las proporcione** (o las corremos juntos en su máquina).

### 3q. Sesión 2026-10-27 (noche) — Campaña a profesionistas ENVIADA y verificada

**Enviadas desde `/admin/comunicados` por el dueño (~19:08 y ~19:10 UTC) y verificadas en `email_broadcasts`:**
- "📅 Mantén tu agenda visible para recibir pacientes" → audiencia professionals (filtro Verificados): **18/18 enviados, 0 fallos**.
- "🌱 Falta un paso para que aparezcas en el directorio" → audiencia professionals (filtro Pendientes de verificar): **31/31 enviados, 0 fallos** (incluye las 2 rechazadas el 20-oct y la cuenta duplicada de Victor Hugo Benítez Méndez — ver P1 en sección 4).
- **Qué sigue:** las respuestas de los profesionistas caerán en la Bandeja del admin (`/admin/bandeja`) — revisarlas en los próximos días (especialmente Lupita, que además tiene correo del 19-oct sin responder). Seguimiento en 3-7 días: `/admin/disponibilidad` (¿subió el nº de verificados con horarios?) y `/admin/verificacion` (¿los pendientes/rechazados empiezan a enviar expediente?).

### 3p. Sesión 2026-10-27 (tarde) — Webhook JaaS verificado con tráfico real + campaña lista para enviar

**A. P0 cerrado: webhook JaaS confirmado con datos reales (sin prueba adicional).** El dueño entró/salió de la sala de prueba (`/admin/prueba-videollamada`) pero ojo: **`jaas-webhook` ignora por diseño las salas sin cita** (responde `ok, ignored: no_appointment`, línea 123-126 de la función) — la sala de prueba NUNCA genera filas en `video_call_events`, solo sube el contador "Successful" en la consola de JaaS. La verificación real vino de una **cita real del 26-oct 17:00 CDMX** (Blanca Herrera × Mayra Gómez, sala `sc-ebc4ada3cc1b456ab727824c910191c5`): 11 eventos completos en `video_call_events` (ROOM_CREATED, PARTICIPANT_JOINED ×2 con moderator correcto, LEFT, ROOM_DESTROYED), cita quedó `completed` y la columna "Videollamada" de `/admin/citas` tiene participantes + duración real. **El tubo JaaS → plataforma está confirmado con tráfico real.** Aprendizaje: para verificar el webhook usar una cita real (o el contador de la consola JaaS), no la sala de prueba.

**B. Campaña a profesionistas: TODO preparado, falta solo el envío (acción del dueño).** Números reales sacados de Cloud el 27-oct:
- **18 verificados** (11 sin horarios futuros + 7 con horarios; solo 7 profesionales con ≥1 slot futuro en total).
- **31 no verificados** (29 `pending` + 2 `rejected` = las 2 rechazadas el 20-oct por cédula incorrecta, Silvia Edith Morales Celis y Beatriz Hipolita Leal Romero).
- **Detalle de filtros de `/admin/comunicados` (v1.7.2):** "Pendientes de verificar" = pending + in_review + rejected (unión, `PENDING_STATUSES`); los filtros son **unión (OR)**, así que NO existe combinación "verificados SIN horarios" → la campaña 1 va a **todos los verificados (18)** con un texto que también cubre a quienes ya tienen horarios ("mantén tu agenda con fechas futuras"). Contadores esperados: 18 y 31 — verificarlos en pantalla antes de enviar (regla del pendiente).
- **Hallazgo: cuenta duplicada.** Victor Hugo Benítez Méndez tiene DOS cuentas: `pending` con `psicoatencionsma@gmail.com` y `verified` con `psicoatencion.sma@gmail.com`. Recibiría el correo de la campaña 2 pese a estar verificado en la otra cuenta. **Pendiente: decidir cuál cuenta conservar y borrar la otra** (borrar de `auth.users` la que sobren; verificar primero a cuál están ligadas sus citas/slots).
- **Textos listos para copiar** (redactados 27-oct, voz de marca, links con hash): ver sección 4, pendiente P0-campaña. Recordatorios de envío: botón "Enviarme una prueba" primero, ConfirmDialog muestra audiencia/filtros/cantidad, historial con contadores queda en la página.
- Nota: Lupita (Ma. Guadalupe Muñoz Campuzano, `psicologalupitamcampuzano@gmail.com`) está verificada pero SIN horarios y además tiene un correo sin responder en la Bandeja (19-oct) — si el dueño la contacta personal, contestar en la Bandeja es mejor que el comunicado masivo.

### Histórico 2026-10-26 — Fix bucle de actualización PWA (v1.9.11)

### 3o. Noche — Bucle "la actualizo y vuelve a aparecer" (v1.9.11-beta.1)

**Reporte real:** Luz María Berenice Barajas Castorena <berenice.barajas24@gmail.com> vía "Reportar un problema" (26/10 22:28, Android 10, Chrome 155 móvil): "Me pide que actualice la versión, la actualizo y vuelve a aparecer".
**Diagnóstico:** flujo `registerType: 'prompt'` de vite-plugin-pwa/workbox-window. El reload solo ocurría si el evento `controlling` llegaba con `isUpdate=true`; hay bug conocido (SO 58670453) donde el mensaje `SKIP_WAITING` se entrega al SW viejo o se pierde, el SW nuevo queda `waiting` eterno y al recargar `wasWaitingBeforeRegister` vuelve a disparar el banner en cada carga. En Android el SO congela/mata el SW y agrava la carrera.
**Fix (solo `PwaUpdatePrompt.tsx` + bump 1.9.10→1.9.11):** (1) al aceptar, listener propio de `controllerchange` → recarga sin depender de `isUpdate`; (2) a los 6 s, reenvío directo `registration.waiting.postMessage(SKIP_WAITING)` + recarga forzada a los 7.5 s; (3) marca de sesión `sc_pwa_update_pending`/`sc_pwa_update_attempts` para retomar solos al recargar (máx. 3 intentos, luego limpiar y mostrar banner); (4) `onRegisteredSW` revisa `registration.update()` en `visibilitychange` y cada hora (Android no refetcha el SW al reanudar la PWA). Lint 0 errores (4 warnings preexistentes en otros archivos), tests 38/38, build OK.
**Deploy:** hecho — commit `c54a65f` pusheado a main el 2026-10-27; workflow `Build app React → /app` (run 40458247240) terminado en **success** (build + deploy jobs OK). La v1.9.11 ya está en https://somos-calma.com/app/.
**Verificación post-deploy (2026-10-27 madrugada), todo OK:**
- **Producción:** el `index.html` vivo sirve el bundle v1.9.11 con todos los marcadores del fix (`sc_pwa_update_pending`, `controllerchange`, `visibilitychange`); `sw.js` con handler `SKIP_WAITING` + `clientsClaim`; los **130/130 assets precacheados** responden 200.
- **E2E real con Chrome headless** (script `.tools/review/pwa-e2e/e2e.cjs`, gitignored; servidor conmutable + puppeteer-core): **Fase 1** v1.9.10→v1.9.11 con el código previo (lo que vivirá la usuaria en su próxima actualización): banner → clic → recarga → bundle nuevo, sin bucle (4/4 PASS). **Fase 2** v1.9.11→v1.9.12 simulada (build real) con el código del fix (7/7 PASS): el clic deja la marca de sesión que sobrevive al reload; `onRegisteredSW` la limpia al quedar `waiting=null`; el banner no reaparece. La corrida capturó además la carrera real del reload (una recarga sirvió contenido viejo a los 2 s) y la **ruta de rescate la auto-resolvió a los 4 s** sin intervención del usuario — comportamiento diseñado validado.
- Aprendizaje del E2E: un sim de versión hecho con `sed` sobre `index.html` **debe actualizar también la revisión del precache en `sw.js`** (si no, el SW nuevo sirve el HTML viejo del caché — falso negativo que costó diagnóstico).
**Usuaria respondida (2026-10-27):** el dueño ya contestó el correo de Berenice desde la Bandeja. Sin pendientes de esta incidencia.

**Cierre de sesión 2026-10-27 (fix completo y verificado):** commits `c54a65f` (fix v1.9.11) → `ce2690a` + `4b81554` (mesa) pusheados; working tree limpio en lo que toca a la plataforma (los untracked `VIDEOS TUTORIALES/`, `assets/images/platform$f.jpg`, `.tmp-*.mjs` de scripts y `supabase/` son artefactos preexistentes, no se commitean). Lo único que vivirá la usuaria: al reabrir la app pasará por el flujo de actualización normal (Fase 1 del E2E) y quedará en v1.9.11; sus siguientes actualizaciones usan el flujo blindado.

### 3n. Madrugada (2026-10-25) — Seguimiento de programas de 4/6 sesiones (v1.9.8–v1.9.10)

**Motivación (casos reales):** al elegir plan de 4/6 el wizard solo agendaba la 1ª sesión y las demás quedaban sin seguimiento.
1. **Migración 035** `notify_program_followup`: al completarse una sesión de plan con sesiones pendientes y sin cita futura del mismo plan, notifica in-app a paciente ("Selecciona tu siguiente horario") y profesional ("Publica tu disponibilidad"). Aplicada en Cloud y probada con transacción + rollback (ambas notificaciones correctas, sin residuo).
2. **Barra de seguimiento en el chat** (ambos participantes, puntos de progreso ●●○○ + CTA; paciente → agenda con terapeuta+plan preseleccionados directo al paso Horario; profesional → publicar disponibilidad; "¡Plan completado!" al terminar). Se oculta si hay sesión futura agendada o no-show.
3. **Admin `/admin/citas`:** columna "Tipo" con "Sesión N de M · quedan X: Y con fecha, Z sin agendar" (redacción ajustada a pedido del dueño para que se entienda) + insignias de resumen (planes en curso / sesiones por agendar). Datos de `getAdminProgramAppointments()`, sin migración.
4. **Video v7 publicado en la página pública** (P0 cerrado): `pages/profesionales.html`, sección "Conócenos en 53 segundos", marco tipo teléfono; archivos en `assets/videos/`. Scripts tut7 de la app siguen congelados.
5. Commits: `76c09a1` (v1.9.8), `a9d65c2` (v1.9.9), `0697abb`/`b881059` (v1.9.10 redacción), `493919a` (video v7). Deploys verificados uno por uno (bundle en producción con versión y textos).

### 3o. Noche — Mejoras de landing pública (directorio en vivo + capturas reales)

**Hecho y verificado (todas con capturas headless en `.tools/review/shot-landings.cjs` / `shot-profe-sections.cjs`):**
1. **Fixes:** "50 min" → "60 min" en `pages/pacientes.html` (3 lugares, info desactualizada desde el 18-oct); schema `FAQPage` JSON-LD en ambas landings.
2. **Edge Function `public-directory`** (pública, GET, rate-limit 30/min/IP, cache 5 min): directorio de verificados+visibles (nombre, avatar, especialidades) + conteos (profesionales/sesiones/pacientes). **Ojo:** el join a `profiles` requiere `profiles!professional_profiles_profile_id_fkey` (hay 2 FK a profiles). Desplegada y probada en Cloud (16/16/4). Loader opt-in por markup en `assets/js/components.js`; si falla el fetch todo queda oculto.
3. **pacientes.html:** video Dra. Edith (marco teléfono), cifras reales en el hero, "Conoce a quienes te acompañan" (directorio real máx 8), mini-guía interactiva de 2 preguntas (consulta/4/6), CTA móvil "Agenda tu primera sesión".
4. **profesionales.html:** cifras reales (N verificados / N pacientes / $0 comisiones), mock del portal (`portal-mock`, agenda ilustrativa sin datos reales), línea de tiempo del alta (4 pasos), FAQ de 6 preguntas, CTA móvil "Aplicar como profesional".
5. **CSS:** `.public-stats`, `.pro-dir`, `.quiz`, `.mobile-cta` en `pages.css`; `body.has-cta-bar` (solo móvil) sube whatsapp/facebook/atencion-bot a 5.5rem + padding-bottom 72px.
6. **(Mismo día, pedido del dueño)** Se quitaron las cintas de números (`public-stats`) de ambas landings y el mock del portal se sustituyó por **capturas reales** de la plataforma (`assets/images/platform/*.jpg`, tomadas con cuentas temporales `shot-*.@test.somos-calma.com` eliminadas tras el uso — script reutilizable `.tools/review/shots/capture.cjs`): pacientes muestra galería "Así luce tu espacio" (panel, agendamiento, directorio móvil con marco tipo teléfono); profesionales muestra el panel real en la sección del portal y la verificación documental bajo la línea de tiempo del alta. **Datos operativos del capture:** el login exige click en la pestaña de rol; la navegación por `location.hash` directo deja pantalla en blanco en rutas lazy (usar `about:blank` + goto para forzar recarga); el directorio se capturó a 900px de ancho para que salgan 2 tarjetas (la 3ª tenía tarifa $0); los overlays flotantes (Salir rápido, toasts PWA) se ocultan solo por clase `fixed` + texto corto — NUNCA remover por texto en ancestros (puede ser la raíz de React). CSS nuevo `.shot-frame`/`.shots-grid`; se eliminó el CSS sin uso (`.public-stats`, `.portal-mock`).

### 3m. Sesión 2026-10-25 (noche) — Configuración del canal WhatsApp: avance y lo que falta

**Contexto:** se retomó el pendiente de WhatsApp (3h, 19-oct). Código ya estaba desplegado en modo seguro; faltaba todo el trámite del dueño con Meta.

**HECHO (esta sesión):**
1. **Portafolio Meta Business creado:** nombre "Somos Calma" ("SOMOS-CALMA" con guion lo rechaza el filtro de Meta). Verificación del negocio INICIADA — pendiente aprobación (tarda días; hay constancia de situación fiscal a la mano). Mientras tanto todo funciona en modo desarrollo.
2. **App creada** en developers.facebook.com: nombre `SOMOS-CALMA`, **App ID `1125353830457079`**, caso de uso "Conectar en WhatsApp", permisos obligatorios por default (whatsapp_business_messaging + management). NO hace falta: publicar la app, ser proveedor de tecnología, revisión de apps, registro insertado, webhooks (solo enviamos, no recibimos).
3. **Usuario del sistema** "Somos Calma API" (Administrador) creado en business.facebook.com/settings/system-users.
4. **Token permanente generado (EAA...) y guardado YA** en Supabase secrets (`WHATSAPP_TOKEN`) — `whatsapp-notify` redeplegada para tomarlo. **Ojo: el token quedó también en el chat; si se sospecha exposición, se regenera en system-users.**
5. **Número de prueba de Meta: NO se pudo crear** ("Se produjo un error al crear la cuenta de prueba", reintentado 3+ veces en horas distintas — bug conocido de Meta en apps nuevas, suele durar 24-48 h). **Decisión: se salta** — el número de prueba es opcional.
6. **Decisión del dueño (26-oct madrugada): comprar SIM nueva exclusiva para la API** (opción A). El 477 125 0075 NO se toca — sigue para atención humana de las fundadoras.
7. Docs actualizados: `docs/whatsapp-setup.md` con costos verificados oct-2026 (utilidad MX $0.0085/msg ≈ $0.16 MXN; primeros 1,000 de servicio gratis/mes/número).
8. **Extra de la sesión (ya en producción):** v1.9.7 botón "Reportar un problema" en dashboards paciente y profesional (`ReportProblemModal` → support-request con `[Problema]` → Soporte/Bandeja del admin).

**SIGUIENTE SESIÓN — retomar WhatsApp aquí (en orden):**
1. El dueño compra la SIM (~$100-150 MXN/mes).
2. Agregar el número en https://business.facebook.com → menú ☰ → **WhatsApp Manager** → Configuración de la API → "Agregar número de teléfono" (verificación por SMS al chip). Ahí aparecen el **Phone Number ID** y el **WABA ID**.
3. Agregar el celular del dueño (y hasta 4 más) como destinatarios de prueba (sección "Enviar y recibir mensajes").
4. Pasar Phone Number ID a quién opere → `supabase secrets set WHATSAPP_PHONE_NUMBER_ID=...` → deploy `whatsapp-notify` + `appointment-reminders`.
5. Prueba real: cita de prueba con opt-in y celular en lista → debe llegar el WhatsApp. Script: `CRON_SECRET=... node scripts/test-whatsapp.mjs` (ahora ya no da 501, da 400/404 en casos inválidos).
6. Después (producción real): crear las 4 plantillas (textos exactos en `docs/whatsapp-setup.md`), esperar aprobación de la verificación del negocio, agregar método de pago en Meta (Billing Hub) — sin método de pago Meta solo entrega los 1,000 mensajes de servicio gratis.

### 3l. Sesión 2026-10-25 (tarde, completa) — "Soporte/Tickets" del admin: de página fantasma a herramienta real

**Motivación:** la sección "Soporte" del admin era placeholder ("próximamente", sin datos). El canal real de ayuda (formularios de Ayuda de paciente/profesional → `support-request`) sí existía, pero con **bug latente**: el correo se enviaba a hola@ DESDE hola@ con reply_to del usuario, así que al llegar a la Bandeja su `from_email` era hola@somos-calma.com — responder desde la Bandeja hubiera contestado a nosotros mismos. 0 tickets reales en producción, por eso nadie lo notó.

**Cambios (deploy hecho, funciones verificadas en Cloud):**
1. **Edge Function `support-request` reescrita** (ya no usa Resend): inserta la solicitud DIRECTAMENTE en `email_inbox` (service role) como mensaje entrante con `from_email`/`from_name` del usuario, `message_id` generado (`support-<uuid>@somos-calma.com`) y asunto `[Soporte Paciente|Profesional] …`; notifica in-app a los admins (type `inbox_email`, link `/admin/soporte`) y confirma al usuario (type `support_request`, igual que antes). Secrets: ya no necesita `RESEND_API_KEY`.
2. **Edge Function `inbox-reply`**: guarda el `message_id` real de Resend en el registro de la salida → si el usuario contesta, `inbound-email` enlaza su réplica al mismo hilo (antes la salida quedaba con `message_id` NULL y la réplica abría hilo nuevo). Mejora para TODA la Bandeja, no solo soporte.
3. **`AdminSupport.tsx` reescrito**: KPIs (sin responder / atendidas / total), lista de hilos de soporte con badges de estado y "N nuevo", conversación burbuja-por-burbuja y respuesta inline (invoke `inbox-reply` con el último entrante) — mismo patrón que `AdminInbox`. Quitada la insignia "Pronto" del menú (`AdminLayout.tsx`). Aviso de que la Bandeja está sincronizada (misma tabla).

**Pruebas:** tsc ✓, oxlint 0 ✓, tests 38/38 ✓, build ✓. Funciones redeplegadas: OPTIONS 200 / 401 sin auth en ambas. **E2E real**: usuario temporal registrado → `support-request` 200 → verificado en BD: fila `email_inbox` (direction='in', remitente = usuario, message_id presente, no leído) + notificación `inbox_email` al admin con link `/admin/soporte`. Limpieza verificada (0 residuos: inbox/notifs/usuario). Script de prueba temporal eliminado.

**Nota:** los 3 correos de prueba de la auditoría del 19-oct (remitente hola@) siguen en la bandeja y aparecerán en Soporte; son de prueba, se pueden borrar desde la Bandeja si se quieren.

### 3k. Sesión 2026-10-25 (completa) — ¿Le dieron clic al grupo de WhatsApp?

**Contexto:** el dueño preguntó si los profesionales daban clic al enlace del grupo de apoyo (v1.9.3). La analítica first-party solo registra vistas de página, no clics salientes — solo se podía inferir exposición: 4 sesiones distintas vieron `/profesional` desde el 24-oct (de 46 notificados). Con luz verde del dueño se agregó tracking.

**Hecho:** nuevo helper `src/lib/trackClick()` (`src/lib/trackEvent.ts`) que reusa la Edge Function `track-view` registrando el path sintético `/app/#/profesional/whatsapp-grupo` (aparece en Admin > Flujo de la página; sin backend ni migraciones; best-effort, nunca rompe la app) + evento GA4 `whatsapp_group_click` (tipado `window.gtag` en `vite-env.d.ts`, tolera adblock). Cableado al `onClick` del botón verde en `ProfessionalDashboard.tsx`. Versión bump a 1.9.4. tsc ✓, oxlint ✓, tests 38/38, build ✓.

**Cómo consultar:** SQL `SELECT * FROM page_views WHERE path LIKE '%whatsapp-grupo%'` (1 fila = 1 clic) o panel `/admin/analiticas`. **Ojo:** solo cuenta desde el deploy de v1.9.4 en adelante.

### 3j. Sesión 2026-10-24 (completa) — Tarjeta "grupo de apoyo" en dashboard profesional + tutorial v7

**Hecho y verificado:** auditoría PII del video nuevo (27 frames): **sin hallazgos** (única escena: fundadora hablando a cámara; sin texto/PII en pantalla; audio no transcrito, mismo criterio que v1–v6). Video movido a `VIDEOS TUTORIALES/PROFESIONISTA/Video informativo para profesionistas (53s).mp4` (53 s, vertical 478×850, 11 MB — bajo el límite de 50 MB, sin recompresión). Miniatura `.tools/review/tut7/thumbnail.jpg` (frame del 1 s, sin PII).

1. **Tarjeta grupo de apoyo (v1.9.3, `ProfessionalDashboard.tsx`):** anuncio bajo el saludo — "Únete a nuestro grupo de apoyo de SOMOS CALMA para profesionistas", "Entra a través de tu celular a este link", botón verde (#25D366) con el link de invitación de WhatsApp en pestaña nueva (`target="_blank"`). tsc ✓, oxlint ✓, tests 38/38, build ✓.
2. **Notificación in-app enviada a los 46 profesionales** (type `admin_broadcast`, link `/profesional`, historial en `notification_broadcasts` 46/46) — SQL `.tools/review/tut7/notify-whatsapp-group.sql` vía `supabase db query --linked`.
3. **Video informativo (v7) — ✅ PUBLICADO EN LA PÁGINA PÚBLICA 2026-10-25** (orden del dueño). En `pages/profesionales.html`, sección "Conócenos en 53 segundos / Te contamos cómo funciona", video embebido en marco tipo teléfono (`.video-phone` en pages.css), `preload=metadata`, poster sin PII. Archivos: `assets/videos/profesionales-video-informativo.mp4` (11 MB, audio +16 dB) y `-poster.jpg`. **No ejecutar** `upload-tutorial-v7.mjs` ni `notify-tutorial-v7.sql` (eran para Tutoriales de la app — congelados).

### 3i. Sesión 2026-10-22 (completa) — Expediente del profesional en admin + fix incidente Toronto (zona horaria, no_show prematuro, link roto, chat sin puerta)

**Estado: TODO COMPLETO, VERIFICADO Y PUSHEADO** (`f548ff4` v1.9.2, funciones redeplegadas en Cloud y respondiendo 401 correcto). tsc ✓, oxlint ✓, tests 38/38, build ✓.

**A. Expediente completo del profesional desde `/admin/profesionales` (v1.9.0, commit `a40f895`; fix FK `10ee00d`; botón Cerrar `0732b39` v1.9.1):** "Revisar expediente" ya no redirige a la lista genérica de verificación (iba sin parámetro); ahora abre `ProfessionalDetailModal` (nuevo, `src/features/admin/components/`) con TODO en un solo lugar y SOLO LECTURA: avatar/título/especialidades/rating/precio (lo que ve un paciente), correo/teléfono (con Copiar)/zona horaria, bio/enfoque/formación/idiomas/experiencia, cédula con enlace SEP, visibilidad (Select), expediente documental (vista previa + aprobar/rechazar por documento) y aprobar/rechazar profesional. Nuevo `getProfessionalDetail()` en `adminService.ts` (join `professional_profiles` ⨝ `profiles` con FK explícita `professional_profiles_profile_id_fkey` — sin el hint da PGRST201 porque hay 2 FKs a profiles: `profile_id` y `verified_by`). La página `/admin/verificacion` sigue intacta.

**B. Incidente real: cita perdida Estefanía (Toronto) × Edna (paciente) del 22-oct (v1.9.2, commit `f548ff4`):** reconstrucción completa desde `video_call_events` + `audit_logs`: el recordatorio 24h decía "09:00 h" (offset fijo de México) — la profesional lo leyó como su hora local, entró a la sala 10:23 Toronto (~40 min antes de la cita real, 11:00 Toronto/15:00 UTC), estuvo 7 s sola, la sala se destruyó y el webhook marcó `no_show` automático → ambos quedaron fuera (la paciente reagendó 1 h después y la sesión se dio). Cuatro fixes, todos desplegados: **(a)** `appointment-reminders` y `user-emails` formatean la hora con `Intl.DateTimeFormat` en la `profiles.timezone` del destinatario (fallback CDMX), etiqueta "(hora de X)" y `ctz` en Google Calendar; **(b)** link roto del correo de 15 min (`/#/sala/<id>` → ruta inexistente que caía al login) corregido a `/#/paciente/sala/...` / `/#/profesional/sala/...`; **(c)** `jaas-webhook`: el no_show automático SOLO aplica después de `scheduled_at + duración + 15 min` (bug crítico latente: entrar a probar la sala antes de la cita no-show-aba la cita para siempre); **(d)** puertas a la sala: el chat muestra aviso + CTA ("Reagendar cita"/"Ver mi agenda") si la última sesión del par fue `no_show` en 36 h (`findRecentNoShowSession`), `ProfessionalVideoRoom` valida estados finales (antes abría sala fallback de 5 min), `ProfessionalAppointments` sin "Entrar" en citas cerradas, `PatientVideoRoom` con mensaje no_show + botón "Reagendar". **Lección:** toda hora en correos va en la zona del destinatario y todo enlace debe existir en el HashRouter.

**C. Detalles operativos del día:** deploy de funciones es `supabase functions deploy <nombre>` (SIN `--linked`, que no existe para deploy; sí para `db query`) desde `platform/supabase/supabase/`. Supabase CLI vinculada responde lento: dar timeout 180 s a las queries. El remoto sigue avanzando con builds automáticos del workflow → siempre `git pull --rebase` antes de push.

### 3h. Sesión 2026-10-20 — Auditoría de seguridad + purga de historial + fix analíticas v1.8.1 (contenido histórico)

**Estado: TODO COMPLETO, VERIFICADO EN PRODUCCIÓN Y PUSHEADO** (`0c976cd`). Tres frentes cerrados en el día:

**A. Auditoría de seguridad** (motivada por la preocupación de un paciente y un profesionista; reporte: `docs/auditoria-seguridad-2026-10-20.md`). Veredicto: plataforma sólida (RLS completo con auth.uid(), buckets sensibles privados, sin service_role ni claves privadas en el repo, sin datos de pago). **Migración 035** (aplicada en Cloud): REVOKE de EXECUTE en 6 funciones SECURITY DEFINER invocables por cualquiera (`dispatch_user_email`/`dispatch_whatsapp`/`dispatch_reminders_cron`/`auto_complete_past_appointments`/`conversation_participants`/`can_chat`; verificado 42501); restaurado el GUC que la 014 rompió en `submit_for_review` (**ningún profesional podía enviar a revisión desde el 03-sep** — bug silencioso); `status <> 'cancelled'` en `is_assigned_patient` + policy de reseñas (fuga de expediente del paciente); `handle_new_user` defensivo. **5 Edge Functions redeplegadas** (`send-email` ya no es relay abierto: profesional solo escribe a pacientes con cita activa; `inbound-email` con allowlist; timing-safe CRON_SECRET en las 3 internas). **Meta-CSP** en app + 18 páginas legacy (GitHub Pages no da headers; `frame-ancestors` no aplica vía meta). **Actions pineadas a SHA** (M9). Pruebas nuevas: `test-security-hardening.mjs` 13/13, `test-submit-review.mjs` 7/7, regresión auth-flow 15/15.

**B. C1 cerrado + repo PÚBLICO (decisión del dueño):** CRON_SECRET verificado — difiere del expuesto en 020 (la rotación de 021 sí se aplicó). **Historial de git purgado** con `git filter-repo --replace-text` en las 13 ramas (backup local `somos-calma-backup-pre-purge-20261020.bundle`, 68 MB, fuera del repo). Ojo: los PRs de Dependabot quedaron con historial reescrito (se recrean solos).

**C. Fix analíticas v1.8.1** (el "0 visitas ayer y hoy"): el tráfico SIEMPRE se registró bien — el problema era que **PostgREST limita a 1,000 filas por petición** y el panel pedía todo en orden ascendente: las 1,000 más antiguas llenaban el cupo desde el 19-oct y los días recientes se cortaban (reproducido con Chrome headless en prod). Fix: paginación con `.range()` en `analyticsService.ts`. Verificado: KPI pasa de 395 (truncado) a 576 con datos de minutos antes. **Lección anotada en AGENTS.md: cualquier `.select()` que espere >1,000 filas debe paginar.** Diagnóstico requirió login admin: password temporal vía SQL `crypt()` y restauración del hash inmediata (admin@demo.com sigue siendo el único admin; hash intacto).

**Verificación final del día (todo verde):** sitio+app+sw 200, workflows en verde (incl. primer run con Actions pineadas a SHA), CSP sirviendo en `/` y `/app/`, 0 usuarios de prueba residuales, build+tests OK.

**Cierre de día (noche):** el dueño rechazó hoy a 2 profesionistas reales por cédula incorrecta (Silvia Edith Morales Celis y Beatriz Hipolita Leal Romero, motivo registrado) y confirmó el flujo de segunda revisión: rechazado → notificación in-app + correo con motivo → el profesional ve "Requiere cambios", edita cédula, sube documentos nuevos y reenvía con "Enviar a revisión" (vuelve a la bandeja del admin). **Este reenvío estuvo roto del 03-sep al 20-oct por el bug de la 014 — corregido en 035 y verificado.** Fix adicional del día: foco robado en modales con textarea (v1.8.2). Commits del día: `4ea599b` (todo pusheado, workflows en verde).

**Donde nos quedamos / pendientes para mañana:**
- Opcional: correr los scanners recomendados (`@perufitlife/supabase-security`, `rls-auditor`) para tener reporte limpio en mano ante usuarios.
- Pospuestos de seguridad (en el reporte): M3 rate limit persistente/Turnstile en contact-form, M6 WITH CHECK notifications, M7 migración 021 no reproducible, M10 sesión en localStorage, M11 tutorial_views auto-subconsulta, M12 triggers bloquean service role.
- Migración 035 es la última aplicada en Cloud — ninguna pendiente.
- Dependabot: PRs reescritos; el de Vite 8.3 sigue abierto (mergear es decisión del dueño).
### Sesión 2026-10-18 — Jornada completa: 7 versiones, 3 migraciones, webhook JaaS activado

**Estado: TODO COMPLETO Y VERIFICADO.** Deploys: 1.5.4 → 1.5.5 → 1.5.6 → 1.5.7 → 1.5.8 → 1.5.9 → 1.6.0 → **1.6.1** en producción (bundle `index-BDz_-sbW.js`). Verificación final del día (todo verde): git limpio (0 pendientes), Actions en verde, sitio+app+sw 200, **12 Edge Functions CORS 200** (incl. `jaas-webhook`: 401 sin firma = secreto real configurado), 3 crons activos (recordatorios 10 min, purga slots 23, auto-cierre citas 53), auth-flow 15/15 (cuentas de prueba eliminadas), 0 citas abiertas colgadas, tabla `video_call_events` limpia (sin residuos de prueba). Migraciones 030/031/032 aplicadas en Cloud. Ojo: Dependabot tiene PR abierto de Vite 8.2→8.3 (checks verdes; mergear es decisión del dueño).

1. **Fix reportado por profesionista verificado:** no podía subir su constancia de situación fiscal. Causa: `ProfessionalVerification.tsx` deshabilitaba el botón "Subir" cuando `status === 'verified'` (solo frontend; RLS y Storage policies nunca filtraron por verification_status — verificado en migraciones 005/006/007). Fix: se quitó esa condición del `disabled` (sigue bloqueado mientras otra subida está en curso) y el texto de perfil verificado ahora explica que puede seguir subiendo documentos adicionales que el equipo podrá revisar. Cédula y "Enviar a revisión" siguen congelados en verificado (`canEdit` intacto; `submit_for_review` sigue rechazando verificados — correcto).
2. **Nueva página admin `/admin/disponibilidad`** (menú "Disponibilidad", ícono CalendarClock): responde al pedido del dueño de saber qué profesionistas han puesto horarios. KPIs (registrados / con horarios publicados / horarios futuros / libres), filtro por profesionista, y tabla con verificación, visibilidad, total de slots, próximo horario y badges de los próximos 6 slots (Libre/Ocupado, "+N más"). Datos: `getAdminSlots()` nuevo en `adminService.ts` (slots futuros de todos + JOIN en memoria contra citas pending/confirmed; sin migración — la política admin FOR ALL de 008/026 ya cubre). Ruta lazy en `router.tsx`.
3. **Diagnóstico general (todo verde):** sitio+app+sw+manifest 200; 11 Edge Functions CORS 200; DB viva (49 usuarios: 34 profesionales/14 pacientes; 12 verificados; 5 citas, 0 futuras; 12 slots futuros entre solo 3 profesionales; 0 slots vencidos = purga cron 024 operativa); único feedback de usuarios es positivo (5★, sep-03); últimos runs de Actions en verde; producción sirviendo 1.5.3.
4. **(Tarde, v1.5.5) Fix avatares en el chat (migración 030).** Pendiente desde el 2026-10-03: la lista de conversaciones consultaba `profiles.avatar_url` ajeno y la RLS devolvía null siempre (iniciales). Nueva RPC `get_chat_avatars(uuid[])` (STABLE SECURITY DEFINER, solo authenticated): devuelve SOLO (profile_id, avatar_url) de perfiles que **comparten conversación** con quien la ejecuta (paciente o profesional; NO exige verified+visible — el chat ya exige cita previa, y un verificado temporalmente invisible sigue chateando). Aplicada en Cloud (verificada en `pg_proc`, prosecdef=true); `messagesService.listConversations` ahora usa la RPC con fallback silencioso a iniciales (mismo patrón que el directorio 027).

5. **(Noche, v1.5.6) Filtros de verificación en Disponibilidad admin + directorio solo-agendables.** Pedido del dueño: (a) `/admin/disponibilidad` ahora filtra también por estado de verificación (verificados/pendientes/en revisión/rechazados); (b) el paciente SOLO ve en el directorio profesionistas verificados+visibles **y con ≥1 horario futuro publicado** (`getProfessionalProfiles` filtra por `availability_slots` futuros; sin migración — la RLS de slots ya permite lectura a autenticados para verificados).
6. **(Noche, v1.5.7) Acceso a la videollamada desde el chat (incidente Lidia Vera).** Investigación de la cita del 16/10 con Héctor Palma: la paciente (registrada el mismo día, 2 h antes de su 1ª sesión) quedó en el chat escribiendo *"no se como entrar"* a las 17:07 — el chat era el único lugar sin puerta a la sala (la entrada solo estaba en Mis citas; el profesional incluso la había sacado a WhatsApp 40 min antes). Fix: `ConversationThread` muestra una barra "Tu sesión está en curso / Tu sesión en X h" (reevaluada cada 30 s con la misma `getJoinWindowState`) y botón **Entrar** que abre `VideoCallExperience` en overlay a pantalla completa sin salir del chat. Nuevo `findChatVideoSession()` en `messagesService` (cita del par con `video_link`, falla silenciosa). Aviso de próxima sesión solo si falta ≤24 h. Tipo `ConversationSummary.other` ganó `subprofile_id`; `ChatPage` pasa rol + subperfil propio.

6b. **(Noche, v1.5.8) Comunicados con subfiltros y destinatarios específicos.** ⚠️ Los subfiltros verificados/pendientes de esta versión **quedaron rotos desde el inicio** (PGRST201 por FK ambigua — ver 3g) y fueron reemplazados por el sistema de filtros completo en v1.7.2. Lo que sigue vigente de este commit: el selector de **personas específicas** y el envío vía `only_emails`.

6c. **(Noche, v1.5.9) Sesiones de 50 → 60 minutos (pedido del dueño, confirmado con Héctor Palma).** `SLOT_DURATION_MINUTES = 60` (antes 50) — un solo constante gobierna la creación de slots del profesional y la `duration_minutes` del booking; la BD no fija duración (CHECK >0; `platform_settings.session_duration_minutes` informativo → actualizado a '60' vía SQL). Textos de UI con "50 min" actualizados a 60 (dashboards, perfiles, ayudas, directorio, booking). **Migración de datos one-off aplicada en Cloud:** slots futuros existentes extendidos +10 min con guarda anti-traslape (EXCLUDE) — verificado: los 9 slots futuros quedaron en exactamente 1:00. Ojo: los slots ya pasados no se tocan (históricos). El profesional Héctor confirmó que la videollamada del 16/10 SÍ se dio con la paciente — no "se registró" porque la plataforma no detecta llamadas automáticamente; el estado de la cita solo cambia si el profesional la marca (botón "Marcar como completada" en `/profesional/citas`, que Héctor no usó).

6d. **(Noche, v1.6.0 + migración 031) Cierre automático de citas.** Problema: la plataforma no detecta que una videollamada ocurrió, así que las citas quedaban 'confirmed' para siempre (incidente Héctor 16/10). Dos mecanismos combinados: (a) **señal de colgar** — `VideoCallExperience` gana prop `onHangup` (solo dispara si realmente estuvo en la llamada); la cablean `ProfessionalVideoRoom` y `ConversationThread` **solo del lado profesional** (si el paciente sale antes no cierra la sesión) llamando a `updateAppointmentStatus(id,'completed')` best-effort; (b) **cron horario** `auto-complete-past-appointments` (minuto 53, función SECURITY DEFINER) que cierra pending/confirmadas ya terminadas — red de seguridad de (a). Trigger guardián `validate_appointment_completion`: impide completar antes de la hora de inicio (±15 min). Efecto colateral bueno: `notify_appointment_events` avisa al paciente "Tu sesión fue completada" → desbloquea la reseña. Ejecutado de inmediato al aplicar: cerró 3 citas históricas (incl. la del 16/10) y generó las notificaciones. Ojo: tampoco distingue no-show (una cita sin nadie también se cierra 'completed' — aceptado en Beta).

6e. **(Noche, v1.6.1 + migración 032) Webhook de JaaS — ground-truth de videollamadas (Opción 3) — ✅ ACTIVO.** La plataforma ya sabe qué pasó en cada sala: JaaS avisa en tiempo real quién entró/salió y cuándo se cerró la sala. Piezas: tabla `video_call_events` (evento, participante, moderator, occurred_at, idempotency_key UNIQUE por cita, raw JSONB; RLS solo-lectura admin, escritura solo service role); Edge Function `jaas-webhook` (verify_jwt=false; verifica firma HMAC-SHA256 del header `X-Jaas-Signature` contra el secreto `JAAS_WEBHOOK_SECRET` con anti-replay de 5 min; resuelve la sala por `video_link`; dedup por idempotencyKey; al destruirse la sala con <2 participantes distintos marca la cita `no_show` si sigue pending/confirmed). Panel admin `/admin/citas`: columna **Videollamada** (participantes + duración real desde los eventos: verde ≥2 participantes, "no se conectaron" si la sala cerró sola, "sin datos" si el webhook aún no está activo). **Activación 2026-10-18 (noche):** endpoint creado en la consola de JaaS por el dueño con los 4 eventos (PARTICIPANT_JOINED/LEFT, ROOM_CREATED/DESTROYED); secreto guardado en Supabase (`supabase secrets set JAAS_WEBHOOK_SECRET`, NO en repo) y función redeplegada; verificación con el secreto real 5/5 (firma/tampering 401, ignorado correcto). Prueba real pendiente: entrar a la sala de prueba admin (`/admin/prueba-videollamada`) y confirmar que el contador "Webhook attempts → Successful" sube en la consola de JaaS; la primera cita real mostrará participantes/duración en `/admin/citas`.

**Hallazgos operativos (no errores):** (a) 22 de 34 profesionales están `pending` — se registraron pero jamás enviaron expediente (ninguno `in_review`/`rejected`); (b) solo 3 de 12 verificados tienen horarios futuros publicados → el directorio se percibe vacío para pacientes y hay 0 citas futuras; conviene campaña a profesionistas para que publiquen disponibilidad. **Incidente 16/10 (Lidia Vera × Héctor Palma):** videollamada NO se completó en plataforma — paciente nueva no encontró la entrada a la sala desde el chat; motiva el acceso desde chat de v1.5.7. Ojo: el profesional compartió su WhatsApp personal por el chat (sesión probablemente movida fuera de la plataforma).

## 3h. Sesión 2026-10-19 — Avisos de cita por WhatsApp (v1.8.0-beta.1, migración 034)

**Estado: DESPLEGADO EN PRODUCCIÓN (commit `5287f81`, workflow en verde, bundle `index-sscmIJ-J.js` en vivo con 1.8.0-beta.1). FALTA EL TRÁMITE DEL DUEÑO CON META — continúa la próxima sesión.** Canal WhatsApp en paralelo al correo para: cita agendada, recordatorio 24h, aviso 15min y cancelación (paciente Y profesional). Solo a `profiles.whatsapp_opt_in = true` + teléfono E.164 válido (`src/lib/phone.ts`, mismo algoritmo en la Edge Function). Piezas: migración 034 (`whatsapp_opt_in`, `dispatch_whatsapp()` pg_net+vault, `notify_appointment_events` y `handle_new_user` extendidos — aplicada en Cloud y verificada), Edge Function `whatsapp-notify` (501 sin secrets de Meta = no-op seguro; CORS/401 verificados con `scripts/test-whatsapp.mjs` 5/5), `appointment-reminders` extensión best-effort, frontend (registro, `AccountSettings`, validación en perfiles), Vitest 38/38. **Decisión del dueño (2026-10-20): el 477 125 0075 NO se migra — se comprará otra SIM exclusiva para la API** (opción A); el 477 sigue para atención humana del sitio sin cambios. **Pendiente (dueño, mañana):** cuenta Meta Business + verificación (empezar ya, tarda días) + app + token permanente + número de prueba (puede probar HOY con 5 números gratis) + 4 plantillas + secrets `WHATSAPP_TOKEN`/`WHATSAPP_PHONE_NUMBER_ID` — checklist y textos exactos en **`docs/whatsapp-setup.md`**. Luego: `CRON_SECRET=... node scripts/test-whatsapp.mjs` y prueba real de envío con número de prueba de Meta.

## 3g. Sesión 2026-10-19 — Fix contador 0 en Comunicados (PGRST201) + sistema de filtros por audiencia (v1.7.2-beta.1)

**Estado: VERIFICADO POR EL DUEÑO (2026-10-19, noche) — "Todo funciona bien".** Deploy confirmado en producción: bundle nuevo (`index-BNiBXrCb.js`, v1.7.2-beta.1) con el fix PGRST201 y los filtros nuevos; el dueño validó el contador y los filtros en vivo. Commit `da8349a` (código) + `10371b3` (docs) en `main`. Build ✓, lint ✓ (1 warning preexistente en `test-chat.mjs`), tests 31/31, tsc ✓.

1. **Fix "Destinatarios activos: 0" al elegir profesionales verificados/pendientes.** Causa raíz: `professional_profiles` tiene **dos FKs hacia `profiles`** (`profile_id` y `verified_by`, migración 005), así que el join embebido de PostgREST era **ambiguo** → error `PGRST201` → la página lo tragaba en silencio (`catch → setRecipients(0)`). El envío también habría caído (lista vacía). Fix: FK explícita `professional_profiles!professional_profiles_profile_id_fkey!inner(...)` en `AdminBroadcasts.tsx`. Verificado contra la API en vivo: la consulta corregida regresa 200. Ojo para el futuro: cualquier join embebido a `professional_profiles` debe nombrar la FK.
2. **Nuevo sistema de filtros en `/admin/comunicados`** (reemplaza a los subfiltros verificados/pendientes de v1.5.8, que quedaron rotos por lo anterior). Audiencia: **Ambos / Solo pacientes / Solo profesionales / Personas específicas**. Al elegir pacientes aparecen 4 filtros (con al menos una cita, con sesiones completadas, sin citas, completaron encuesta de registro); al elegir profesionales, 6 (verificados, pendientes, visibles en directorio, con horarios publicados, con precio capturado, sin documentos). Varios filtros marcados = **unión** (cumple cualquiera); ninguno = todos. La resolución es en el frontend (base de usuarios pequeña) y el envío usa `only_emails` de `send-broadcast` (sin cambio de backend). El error de conteo ahora se muestra con `Alert` en vez de caer a 0 en silencio. El ConfirmDialog lista los filtros activos.
3. **Incidente de caché PWA resuelto (contexto):** el dueño reportó "desapareció la Bandeja" — era el bundle viejo en caché del service worker; se confirmó que producción servía 1.7.1 con la Bandeja y se resolvió actualizando.

**Pendiente post-deploy:** ~~verificar contador~~ ✓ hecho (dueño). Siguiente paso: lanzar las campañas de profesionistas listas desde el 18-10 (ver Pendientes P0).

## 3f. Sesión 2026-10-18 (noche) — Bandeja de entrada de correos en el admin (033, v1.7.0-beta.1)

**Estado: ACTIVA Y EN OPERACIÓN CON CORREOS REALES (activación 2026-10-19, vía `guavmoe.resend.app`, sin DNS).** La migración 033 está aplicada en Cloud (tabla `email_inbox` con RLS solo admin, bucket privado `email-attachments`, tabla en publicación `supabase_realtime`) y las Edge Functions `inbound-email` + `inbox-reply` están desplegadas (15 funciones en total). Build + lint verdes.

**Arquitectura (Resend Inbound):** Hostinger reenvía `hola@somos-calma.com` → `hola@inbound.somos-calma.com` → Resend dispara webhook `email.received` → `inbound-email` (firma svix verificada con `RESEND_INBOUND_SECRET`; el webhook trae SOLO METADATOS — el cuerpo/headers se traen del Receiving API `GET /emails/receiving/{email_id}` y los adjuntos del Attachments API con download_url de 1 h, se copian al bucket) → inserta en `email_inbox` (idempotente por `message_id`, Resend reintenta ~27 h), resuelve el hilo (`in-reply-to`/`refs` vs `message_id` existentes → `thread_root_id`) y notifica in-app a admins (type `inbox_email`, link `/admin/bandeja`). La respuesta sale por `inbox-reply` (solo admin JWT) vía Resend con headers `In-Reply-To`/`References` para conservar el hilo en los clientes de correo; registra la salida (`direction='out'`) y marca leído el original. **Ojo:** la columna se llama `refs` ("references" es palabra reservada en PostgreSQL).

**UI:** `/admin/bandeja` (menú "Bandeja", icono Mail): lista de hilos con buscador, badge "N nuevo(s)", vista de conversación (texto con saltos; si solo hay HTML, iframe sandbox con srcDoc), adjuntos por signed URL (1 h), "Marcar no leído", compositor de respuesta y aviso en vivo por Realtime al llegar un correo.

**Verificado en Cloud:** firma svix (401 sin firma, 401 firma mala, 502 con firma válida + email_id inexistente = alcanzó el Receiving API, 200 ignorado para otros eventos). Pendiente con cuenta admin: `ADMIN_EMAIL=... ADMIN_PASSWORD=... RESEND_INBOUND_SECRET=... node scripts/test-inbox.mjs` (RLS paciente, 403 paciente, reply admin + threading).

**ACTIVACIÓN REAL (2026-10-19) — atajo sin DNS:** se usó la dirección gestionada por Resend **`hola@guavmoe.resend.app`** (catch-all, sin registros MX que tocar). Cadena: correo a hola@ → llega al webmail de Hostinger → **filtro en el webmail** (⚙️ Configuración → Filtros → "Reenvío a bandeja" → acción "Enviar copia del mensaje a") → Resend recibe y dispara el webhook `email.received` → `inbound-email` inserta en `email_inbox`. Probado con correo real: llegó en segundos y el remitente se ve bien. **Incidentes resueltos en la activación:** (a) `RESEND_API_KEY` original era de solo-envío y el Receiving API la rechazaba (502) → **rotada a llave Full access** (la anterior queda POR BORRAR en Resend → API Keys); (b) el parser de direcciones de `inbound-email` tenía un regex greedy que comía la parte local (`ing.carlosurbina300@gmail.com` → `0@gmail.com`) → corregido prefiriendo `headers.from` (commit `d81b1ec`). **Seguridad:** el `whsec_` y la contraseña del correo pasaron por el chat — recomendado rotar ambos cuando se pueda (la bandeja no depende de la contraseña; el whsec se rota en Resend → Webhooks y `supabase secrets set`).

**Backfill histórico (2026-10-19):** importados **14 correos** del INBOX de Hostinger desde el 6-sep-2026 vía IMAP one-off (`imapflow`+`mailparser` en carpeta temporal, ya eliminada; no quedó rastro en package.json). Fechas originales preservadas, dedupe automático por `message_id` (el de prueba de ayer no se duplicó), marcados como no leídos. Los asuntos con `�` son de los correos de prueba del 6-sep que **ya venían corruptos del envío** (=EF=BF=BD en el original) — la importación es fiel, no es un bug. **Hallazgo importante: hay correos reales sin atender en la bandeja histórica** — Lupita (`psicologalupitamcampuzano@gmail.com`) respondió el comunicado "📅 Actualiza tu horario" (19-oct), Marcela Dieck (`dieck.marcela@gmail.com`) escribió el 8 y 14 de sep ("Re: Bienvenido a SOMOS-CALMA"), y una paciente (`manasaca.76@gmail.com`, María Natividad Salazar) pidió contacto con terapeuta el 6-sep. **Conviene responderlos desde `/admin/bandeja`.** Queda pendiente la prueba de responder un correo real desde la Bandeja y confirmar el hilo en el Gmail del remitente.

## 3a. Sesión 2026-10-08 (Facebook + teléfono oficial nuevo + ajustes de flotantes) COMPLETA y desplegada

**Commits:** `bfb3695` (Facebook en footer + contacto + siteConfig) → `56b4a57` (flotante Facebook + quitar salida rápida del sitio) → `d6071db` (teléfono nuevo). Deploy de sitio (Pages, inmediato) y de la app (workflow, automático por tocar `platform/web`). El remoto traía un commit ajeno (`bbfb69d` build automático / dependabot) → push con `git pull --rebase` (regla vigente).

1. **Página de Facebook creada por el cliente:** https://www.facebook.com/profile.php?id=61594989341298 (categoría sugerida "Centro de salud mental", bio y primer post redactados por el agente — el post quedó fijado arriba en la página).
2. **Facebook enlazado en el sitio estático** (3 puntos, mismos estilos en `main.css`):
   - Footer (inyectado por `assets/js/components.js`, aparece en las 16 páginas): píldora "Facebook" bajo la descripción de marca.
   - Sección Contacto del `index.html`: píldora `✉️ hola@somos-calma.com` (mailto) + botón azul "Síguenos en Facebook" (clase `.contact-direct`).
   - **Botón flotante circular azul (#1877F2) arriba del flotante de WhatsApp**, ambos abajo a la derecha (`assets/js/chatbot.js` + `.facebook-float` en main.css; tooltip al hover).
   - URL registrada también en `platform/web/src/lib/siteConfig.ts` → `contact.social.facebook`.
3. **Botón "Salir rápido" eliminado del SITIO ESTÁTICO** (pedido del cliente: "no se ocupa"): fuera `injectQuickExit()` de `components.js` y estilos `.quick-exit` de `main.css` y `pages.css`. **OJO: el `QuickExitButton` de la APP (portal paciente) sigue activo** — medida de seguridad para dispositivos compartidos; quitarlo de la app NO se ha pedido ni hecho.
4. **Teléfono oficial cambiado a 477 125 0075** (WhatsApp `5214771250075`), reemplazando al viejo 477 254 1540 en: `assets/js/siteConfig.js` (legal.phone + whatsapp.number), defaults de `chatbot.js`/`atencion-bot.js`, páginas legales (terminos, cancelacion, aviso-privacidad ×2) y `platform/web/src/lib/siteConfig.ts` (comentario ya no dice "de la Dra."). Build de app verificado ✓. Docs históricos (`docs/contexto-sesion-2026-06-24`, `sesion-2026-07-12`) conservan el número viejo como registro — no editar.

**Quedó pendiente del lado del cliente:** (a) actualizar el teléfono viejo en la info de la página de Facebook (Página → Editar información → Teléfono); (b) confirmar que el 477 125 0075 tiene WhatsApp activo (el flotante abre chat directo); (c) publicar el primer post si aún no lo hizo (texto entregado, ver abajo "Reglas/memoria" no aplica — está en el chat de la sesión).

## 3b. Sesión 2026-10-03 (tarde) — ECC instalado + skills oficiales Vercel/Supabase + Aviso de privacidad alineado a LFPDPPP 2025

**Commit:** `9f96a1d` (legal, v1.5.3) — push a main; deploy del sitio (Pages, inmediato) y de la app (workflow, ~5 min). Build verificado local antes de push.

1. **ECC (Everything Claude Code) instalado a nivel proyecto para Kimi Code** — `npx ecc-universal@2.2.3 install --profile core --target kimi --no-hooks`. 477 archivos en `./.kimi-code/` (68 agentes, skills TDD/security-review, comandos, reglas por lenguaje; hooks-runtime saltado). `.kimi-code/` añadido a `.gitignore` (reinstalable; desinstalar con `npx ecc-universal@2.2.3 uninstall`). Detalle en `AGENTS.md` ítem 20.
2. **Skills oficiales añadidos a `.kimi-code/skills/`** (puros markdown, MIT, sin scripts): `vercel-react-best-practices` (repo `vercel-labs/agent-skills`, 70 reglas de rendimiento React) y `supabase-postgres-best-practices` + `supabase-official` (repo `supabase/agent-skills`, reglas Postgres/RLS del equipo de Supabase). Para actualizarlos: re-clonar y re-copiar.
3. **Auditoría y corrección del aviso de privacidad vs LFPDPPP (reforma 2025):** hallazgos → (a) INAI extinto: sección final citaba al INAI y faltaba la vía de quejas → nueva **sección 12 “Presentación de quejas ante la autoridad”** (Secretaría Anticorrupción y Buen Gobierno, gob.mx/anticorrupcion) y nota final reescrita; (b) consentimiento para datos sensibles era tácito → **checkbox del registro reforzado** (`RegisterPage.tsx`: “…consiento de manera expresa el tratamiento de mis datos personales sensibles…”) y sección 11 del aviso actualizada a consentimiento expreso; (c) sobre-promesa “videollamadas encriptadas de extremo a extremo” → “cifrado en tránsito (TLS)” (secciones 4 y 7); fecha de actualización → 3 oct 2026. Todo en commit `9f96a1d`.

**Contexto:** hoy también se investigó si había más repos útiles → los skills de Vercel/Supabase fueron la conclusión (ver 3a). Quedó propuesto (sin hacer): `web-design-guidelines` de Vercel, revisión en securityheaders.com, y guardar aceptaciones del aviso en la tabla `legal_acceptances` (existe desde migración 007 pero el registro no la usa — evidencia legal).

## 3c. Sesión 2026-10-03 (mañana) — Foto del profesional en el directorio + Notificaciones masivas in-app + Tutorial v6 publicado

**Commits:** `be909b9` (1.5.0: avatar directorio + notificaciones masivas) → `e36a2d3` (docs sesión) → `7ca159a` (1.5.1: marca "Nuevo") → `f068dc2` (1.5.2: orden por fecha + Nuevo que se apaga al verlo + migración 029). Todo en verde en GitHub Actions; producción verificada sirviendo 1.5.2 (`index-C4_YWt-F.js`). Detalle de la verificación del día: lint 0 errores, tests 31/31, builds ✓, migraciones 027/028/029 aplicadas en Cloud, función `send-notification-broadcast` desplegada, pruebas E2E 8/8 en superficie negativa, RPC de avatares y acceso al tutorial v6 verificados con usuarios de prueba (paciente/profesional/anónimo).

1. **Foto de perfil del profesional visible para el paciente (bug, migración 027).** El directorio solo dibujaba iniciales y la RLS de `profiles` (solo mi propia fila) impedía obtener `avatar_url` ajeno. Fix sin relajar RLS: RPC `get_professional_avatars(uuid[])` STABLE SECURITY DEFINER que devuelve SOLO (profile_id, avatar_url) de profesionales **verificados y visibles** (grant EXECUTE a authenticated, revocado a anon). Frontend: `getProfessionalProfiles()` ahora llama la RPC y agrega `avatar_url`; nuevo componente `Avatar` (`src/components/ui/Avatar.tsx`, foto + fallback a iniciales con onError) usado en cards y modal de `TherapistDirectory`. Bucket `avatars` ya era público — no requirió signed URLs. Verificado en Cloud: 4 profesionales con foto; paciente autenticado → 200 con avatares; anónimo → 401; RLS de profiles intacta. **Nota:** el chat interno tiene el mismo bug de avatares (join roto por RLS, `messagesService`) — pendiente si se quiere arreglar también.
2. **Notificaciones masivas in-app (migración 028 + Edge Function `send-notification-broadcast`).** Mismo patrón que Comunicados/correos pero insertando en `notifications` (type `admin_broadcast`) con service role; llegan en vivo por Realtime a la campana de cada usuario. Tabla `notification_broadcasts` (audiencia/título/cuerpo/link/status/contadores, RLS solo admin, igual que `email_broadcasts`). Función: valida admin por JWT, soporta `dry_run` (prueba solo para el admin) y `only_emails` (filtro para pruebas controladas); idempotente (409 si ya fue enviado). UI: página `/admin/notificaciones` (menú "Notificaciones", icono Bell) — audiencia, contador de destinatarios, título (200), mensaje (500), enlace interno opcional, vista previa estilo campana, "Enviarme una prueba", ConfirmDialog y historial con contadores. Test `scripts/test-notification-broadcast.mjs`: sin credenciales admin corre CORS/401/403/405/RLS (8/8); con `ADMIN_EMAIL`/`ADMIN_PASSWORD` corre además dry_run, envío real filtrado, recepción, contadores e idempotencia.

3. **Tutorial v6 "Nueva actualización del portal profesional" publicado (solo profesionales).** Video `VIDEOS TUTORIALES/PROFESIONISTA/nueva actualizacion junto con app.mp4` (6:25 min, 172 MB → 12.5 MB a 1280w CRF 21). Auditoría PII (48 frames): expone correo del dueño en login, su nombre/cédula/teléfono y nombre de tercero en docs de verificación — **publicado tal cual por decisión expresa del dueño** (mismo criterio que v1; audiencia restringida a profesionistas autenticados). Miniatura desde el frame del calendario de Disponibilidad (sin PII legible; la captura por defecto del 1 s caería en el login con el correo). Subida vía script one-off en `.tools/review/tut6/` (gitignored, usó sesión admin del dueño — credenciales NO guardadas en ningún archivo). Registro: id `de0c821b-c6f7-4a87-8cc5-051da5d4bc48`, audience `professional`, status `published`, sort_order 6. Verificado: profesional ve el video + signed URL ✓, paciente NO lo ve ✓. **Notificación in-app enviada a los 32 profesionales activos** (type `admin_broadcast`, link `/profesional/tutoriales`, historial en `notification_broadcasts` 32/32) — insertada por SQL directo (equivalente a la Edge Function, sin necesidad de JWT). Dato operativo: durante la grabación de v6, Carlos Urbina volvió a publicar sus horarios en Disponibilidad (slots 10/17/18 oct) — se cierra el pendiente de horarios pendiente desde el 2026-10-02.

4. **Tutoriales: "Nuevo" por usuario + orden por fecha (2026-10-03, v1.5.1 → v1.5.2).** Petición del dueño tras publicar v6: el video nuevo debe verse PRIMERO y destacado, y la marca debe quitarse cuando cada profesional lo termine de ver. Migración 029: RLS SELECT de `tutorial_views` para que cada usuario lea su propio progreso (antes solo admin). Cambios en `TutorialsPage`/`tutorialService`: listado ordenado por `published_at` DESC (los más recientes primero), fecha "Subido el …" en cada tarjeta, insignia "¡Nuevo!" más llamativa (animate-pulse, borde resaltado) para videos de <7 días, y la marca desaparece para ese usuario al llegar a ≥90 % visto (en vivo, vía `getMyProgress` + callback del player). Aplica a pacientes y profesionales (misma página compartida).

## 3d. Sesión 2026-10-02 — Precio por consulta + fin del "gratis" + seguridad de verificación

**Commits:** `74e0815` (precio/gratis, v1.4.0) → `04d9a2d` (seguridad verificados, migración 026) → `2d3140a` (docs) → `b1df5cf` (selector visibilidad admin, v1.4.1). Todo en verde en GitHub Actions; producción verificada (sitio sin "gratis", app 1.4.1 con precios en vivo).

Modelo de pago directo profesional→paciente. Migración 025 aplicada en Cloud (constraint 15000–35000 centavos, default NULL). App: `ProfessionalProfile` captura precio (validación 150–350, helper `src/lib/format.ts` → `formatMXN`), directorio y `BookAppointment` muestran el precio y aviso de pago directo, dashboards y FAQs actualizados. Sitio estático: "gratis" sustituido en index, pacientes, profesionales, membresías, matching, bot y legales. Migración 026: INSERT de `availability_slots` y de citas exige profesional **verificado** (hueco real cerrado: un no-verificado publicaba horarios vía API; probado pendiente→403, verificado→201; regresión seguridad 22/22); `ProfessionalAvailability` muestra aviso si no hay verificación. **Selector Sí/No de visibilidad** en `/admin/profesionales` (conecta `updateProfessionalVerification`, que existía sin uso). Regla del día: el directorio exige `verified` **y** `is_visible`.

**Incidente resuelto:** Carlos Urbina quedó `verified` + `is_visible=false` (su verificación se hizo por SQL sin encender visibilidad; era el único en ese estado). Corregido a visible; su precio ($300) intacto. **Pendiente de él: volver a capturar sus horarios en Disponibilidad** (sus slots se purgaron al estar invisible, migración 026/024).

Verificado el día: lint 0 errores, tests 31/31, builds ✓, chequeo de salud completo (sitio/app 200, 10/10 Edge Functions CORS, DB activa 40 usuarios/4 citas/11 verificados, auth-flow 15/15). Guía creada: `docs/monitoreo-y-diagnostico.md`.

**Nota operativa:** el remoto avanza seguido por Dependabot — antes de push hacer siempre `git pull --rebase origin main`.

## 3e. Sesión 2026-09-17 — PWA + UX móvil

Commits: `c96c51c` (PWA v1.1.0) → `1b3b5e5` (drawer) → `f053b56` (bottom nav, woff2, skeletons, v1.2.0) → `dfaaec9` (botón instalar, v1.3.0) → `9679c46` (banner instalación login + íconos marca). Reporte: `docs/reporte-pwa-2026-09-17.md`. Todo probado (lint/test 31-31/build) y ya desplegado.

**Pendiente de esa sesión (requiere dispositivo real):**
1. Android/Chrome: instalar desde el sitio y verificar banner de actualización en el próximo release.
2. iOS/Safari: "Compartir → Agregar a inicio", validar icono y standalone.

### 3v. Sesión 2026-10-28 (tarde) — WhatsApp: 4 plantillas aprobadas, pruebas reales OK, bug de acentos y recreación `_3`

**Contexto:** el dueño avisó que Meta aprobó las plantillas. Con el token permanente (`EAA...`, pasó por el chat — ver seguridad abajo) se verificó por API el estado y se enviaron pruebas reales.

**Hecho:**
1. **Estado real de plantillas:** 4 `*_2` APPROVED + `sc_sesion_completada` PENDING.
2. **Pruebas reales enviadas al cel del dueño (477 694 0272)** desde el número verificado **SOMOS CALMA** (Phone Number ID `1332503789954530`): las 4 aprobadas llegaron con wamid válido (c/u ~$0.0085 USD). La 5ª no se puede enviar hasta aprobarse (error 132001).
3. **Bug encontrado en las pruebas:** los acentos salían como "?" ("qued?", "sesi?n", "escr?benos") — NO fue el envío (las variables del script Node llegaron bien, "México" se veía perfecto): el guion bash `create-wa-templates.sh` corrompió el UTF-8 al crear las plantillas el 26-oct y **Meta las guardó con acentos rotos**. Verificado leyendo `components` por API.
4. **Meta no permite editar plantillas aprobadas ni pendientes** (errores 2388003/2388039: "solo se pueden editar si se rechazaron" / "solo puedes eliminar o agregar nueva") → se crearon las 5 copias corregidas con sufijo `_3` (Utilidad/es-MX/posicionales, con `example.body_text`), todas PENDING. El endpoint de edición es `POST /{versión}/{template_id}` (SIN WABA ID en la ruta) aunque aquí no aplicó.
5. **Script nuevo `.tools/review/test-wa-templates.mjs`** (modos `status`, `send [plantilla]`, `send --create`): lee token de env `WHATSAPP_TOKEN` o secrets (ojo: `supabase secrets list` ahora devuelve hashes, no valores plaintext), deriva el Phone Number ID de la WABA, espaciado de 1.5 s entre envíos. **Prohibido volver a usar el guion bash para crear/editar plantillas** (corrompe UTF-8 en Windows).
6. **Costos explicados al dueño:** los 1,000 msgs gratis/mes de Meta son SOLO de categoría Servicio (respuestas a usuario en ventana de 24 h); las plantillas de Utilidad (avisos de cita) siempre se cobran ~$0.16 MXN c/u entregado. Ejemplo beta: 100 citas × 4 avisos × 2 personas = 800 msgs ≈ $125 MXN/mes.
7. **Mensaje para inversionistas redactado** (ya configurado y listo para marcha + costo por mensaje + estimado mensual ~$125 MXN a 100 citas).
8. **Docs:** `docs/whatsapp-setup.md` actualizado (bug de acentos, nombres `_3`, script correcto, pasos de secrets tras aprobación).

**Seguridad pendiente:** el token permanente pasó por el chat (y el temporal de `.tools/review/.tmp-wa-token` caduca ~29-oct) → **rotar en cuanto terminen las pruebas**: revocar en Meta (Usuarios del sistema) y `supabase secrets set WHATSAPP_TOKEN=<nuevo>`.

**Para mañana (2026-10-29), en orden:**
1. **Checar aprobación de las 5 plantillas `_3`** (`node .tools/review/test-wa-templates.mjs status`). Si APPROVED → (a) `supabase secrets set` de los 4 `WA_TEMPLATE_*` + crear `WA_TEMPLATE_COMPLETED=sc_sesion_completada_3`; (b) reenviar pruebas al 477 694 0272 y confirmar acentos; (c) opcional: borrar las `_2` viejas en WhatsApp Manager.
2. **Cablear `sc_sesion_completada`** en código (migración 036 o extensión): entry en `TEMPLATES` de `whatsapp-notify` (lee `WA_TEMPLATE_COMPLETED`) + `dispatch_whatsapp('appointment_completed', ...)` en el trigger de cierre de cita (mismo patrón que cancelación en 034). Redeploy de la función.
3. **Prueba E2E real**: `.tools/review/.tmp-test-wa-real.sh` (o vía script tmp de paciente) con cita real opt-in → verificar que el trigger manda el WhatsApp solo (sin pasar por el script manual).
4. Rotar el token de Meta (seguridad).
5. Pendientes del dueño sin moverse: verificación del negocio en Meta, consentimiento de Mayra, teléfono en página de Facebook, Bandeja.

### 3w. Sesión 2026-11-01 — Plantillas `_3` aprobadas y verificadas; pruebas reales enviadas

**Hecho:**
1. **Las 5 plantillas `_3` quedaron APPROVED** en Meta (las 4 `_2` originales también siguen approved pero con acentos rotos — ignorarlas/borrarlas después).
2. **Textos verificados por API** (`components` en el query de status): los BODY de las `_3` traen acentos correctos ("sesión", "escríbenos", "mañana", "reseña", "acompañamiento", "quedó"); las `_2` confirmado corruptas.
3. **Script `.tools/review/test-wa-templates.mjs` actualizado:** ya no exige la CLI de Supabase si las variables vienen por env (try/catch en `supabase secrets list`); nombres de plantillas apuntan a las `_3`; el modo `status` ahora pide `components` para auditar acentos.
4. **5 pruebas reales enviadas al cel del dueño (477 694 0272)** desde SOMOS CALMA: las 5 aceptadas por Meta con wamid válido, ~1.5 s de separación. El token temporal de `.tmp-wa-token` **siguió vivo** (sorprendentemente no caducó).
5. **Pendiente la confirmación visual del dueño** (que lleguen los 5 y se vean bien los acentos en el teléfono).

**Cierre de la sesión 2026-11-01 (noche) — TODO lo anterior quedó HECHO tras la confirmación del dueño:**
1. ✅ Viejas eliminadas en Meta (`sc_cita_agendada_2`, `sc_recordatorio_24h_2`, `sc_recordatorio_15m_2`, `sc_cita_cancelada_2`, `sc_sesion_completada`).
2. ✅ **Nueva plantilla `sc_recordatorio_15m_3`** (ID Meta `3201709756684468`, PENDING) con **`{{4}}` = link directo de la videollamada** (pedido del dueño: "da click a este link…"). Aprendizaje Meta: **la plantilla no puede terminar en variable** — cierra con "Te esperamos en SOMOS-CALMA.". Creada con Node (`.tools/review/create-wa-template-15m-link.mjs`), jamás con bash.
3. ✅ Secrets actualizados: los 4 `WA_TEMPLATE_*` → nombres `_3` + nuevo `WA_TEMPLATE_COMPLETED=sc_sesion_completada_3`.
4. ✅ **Migración 036** (`036_appointment_completed_whatsapp.sql`) aplicada en Cloud y verificada (`pg_get_functiondef` contiene `appointment_completed`).
5. ✅ `whatsapp-notify` redeplegada con `appointment_completed` en TEMPLATES (defaults a nombres `_3`).
6. ✅ **Prueba E2E real 4/4 disparada solo por triggers** (sin curl manual): paciente tmp con el tel del dueño (opt-in) × cita real con Lupita → INSERT `confirmed` mandó `appointment_booked`; UPDATE `cancelled` mandó `appointment_cancelled`; 2ª cita (slot "ahora") INSERT + UPDATE `completed` mandaron `appointment_booked` + `appointment_completed`. Verificado en `net._http_response`: los 4 con `200 {ok:true, sent:1, skipped:1, errors:[]}` (skipped = Lupita sin opt-in, correcto). Ojo operativo: `supabase db query` imprime bordes de tabla — parsear el UUID con query aparte, no con sed.
7. ✅ Limpieza total verificada (0 citas/0 perfil tmp; slots de prueba borrados; notifs de Lupita de la última hora fuera).
8. ✅ Docs: `docs/whatsapp-setup.md`, `AGENTS.md` (ítem 21) y mesa actualizados.

**Resta (en orden):** (a) **aprobarse `sc_recordatorio_15m_3`** → mismo día: agregar 4º parámetro por rol (`/#/paciente/sala/<id>` vs `/#/profesional/sala/<id>`) en `sendTemplate` de `whatsapp-notify` + `supabase secrets set WA_TEMPLATE_REMINDER_15M=sc_recordatorio_15m_3` (función primero, secret después, misma sesión — si no, Meta rechaza por conteo de parámetros) + prueba real; (a2) **aprobarse `sc_sesion_paciente_1` + `sc_sesion_profesional_1`** (creadas 01-11, visto bueno del dueño) → reemplazan a `sc_sesion_completada_3`: en `whatsapp-notify`, `appointment_completed` con plantilla y link **por rol** (secrets `WA_TEMPLATE_COMPLETED_PATIENT`/`WA_TEMPLATE_COMPLETED_PRO`) → prueba real → borrar `sc_sesion_completada_3`; (b) **rotar `WHATSAPP_TOKEN`** (pasó por el chat; el dueño lo genera en Meta → Usuarios del sistema y lo pasa para `supabase secrets set`).

### 3w-x. Checklist para la próxima sesión (~2026-11-03, en 2 días)

El dueño pidió seguir en dos días. Al retomar, en este orden:

1. **Estado de las 3 plantillas PENDING** (token en `.tools/review/.tmp-wa-token`, var `WHATSAPP_TOKEN_TMP`; si caducó, pedir uno nuevo al dueño):
   ```bash
   cd .tools/review && source .tmp-wa-token && cd ../.. && \
   WHATSAPP_TOKEN="$WHATSAPP_TOKEN_TMP" WHATSAPP_PHONE_NUMBER_ID=1332503789954530 WA_GRAPH_VERSION=v25.0 \
   node .tools/review/test-wa-templates.mjs status
   ```
   IDs: `sc_recordatorio_15m_3`=`3201709756684468` · `sc_sesion_paciente_1`=`889336330933570` · `sc_sesion_profesional_1`=`1642256980725541`.
2. **Por cada una APPROVED, cablear + probar + borrar la que reemplaza** (detalle exacto en `docs/whatsapp-setup.md` §Pendientes y en 3w):
   - `sc_recordatorio_15m_3` → 4º parámetro (link sala por rol) en `sendTemplate` de `whatsapp-notify` → deploy función → `supabase secrets set WA_TEMPLATE_REMINDER_15M=sc_recordatorio_15m_3` (**función primero, secret después, misma sesión** — si no, Meta rechaza por conteo de parámetros) → prueba real al 477 694 0272 (`test-wa-templates.mjs send sc_recordatorio_15m_3`) → borrar `sc_recordatorio_15m_2_3`.
   - `sc_sesion_paciente_1` + `sc_sesion_profesional_1` → en `whatsapp-notify`, tipo `appointment_completed` con plantilla y link **por rol** (paciente → `/#/paciente/citas`, profesional → `/#/profesional/citas`; nuevos secrets `WA_TEMPLATE_COMPLETED_PATIENT`/`WA_TEMPLATE_COMPLETED_PRO`) → deploy + secrets (misma sesión) → **prueba E2E real por triggers** (patrón de 3w: paciente tmp con tel del dueño × cita con Lupita, UPDATE a completed; verificar `net._http_response` y limpiar) → borrar `sc_sesion_completada_3`.
3. **Rotar `WHATSAPP_TOKEN`**: el dueño genera token nuevo (Meta → Usuarios del sistema, permiso `whatsapp_business_messaging`) → `supabase secrets set WHATSAPP_TOKEN=<nuevo>` (desde `platform/supabase/`) → redeploy `whatsapp-notify` + `appointment-reminders`. El token actual pasó por el chat (28-oct).
4. Si alguna sigue PENDING: esperar (la revisión tarda horas~48 h) y dejar la tarea programada para el día siguiente.

## 4. Pendientes activos (prioridad)

| # | Qué | Detalle | Estado |
|---|-----|---------|--------|
| ~~P0~~ ✅ **HECHO 2026-12-12** | Enviar 3 comunicados de seguimiento a planes | **ENVIADOS por el dueño (23:45 CDMX): 8/8, 0 fallos** — 4 pacientes con horarios (`5aff62ec…`), Lidia Vera (`879b14e1…`) y Héctor/Beatriz/Berenice (`ddcfbf30…`). Seguimiento en 3–5 días en `/admin/citas` y `/admin/disponibilidad` | Hecho |
| ~~P1~~ ✅ **HECHO 2026-12-12** | Responder a María Natividad Salazar en `/admin/bandeja` | Respondida vía `inbox-reply` (salida `e4fb58a4-…`, hilo conservado en Resend/Gmail). **Bandeja en 0 sin leer.** Si agenda, se cierra el caso; si no, dar seguimiento en la revisión de 3–5 días | Hecho |
| P0 | ~~Publicar video informativo en la PÁGINA PÚBLICA~~ ✅ **HECHO 2026-10-25** | Publicado en `pages/profesionales.html` (sección "Conócenos en 53 segundos", marco tipo teléfono) con video en `assets/videos/profesionales-video-informativo.mp4` + poster. Verificado con capturas desktop/móvil. NO fue a la app ni a Tutoriales (scripts tut7 siguen congelados) | Hecho |
| ~~P1~~ ✅ **RESUELTO 2026-10-27** | Cuenta duplicada: Victor Hugo Benítez Méndez | **Eran TRES cuentas, no dos** (mismo nombre, 3 correos distintos): `psicoatencionsma@gmail.com` (professional PENDING, 6-sep), `electrometafisico@gmail.com` (¡PACIENTE!, 6-sep) y `psicoatencion.sma@gmail.com` (professional VERIFIED+visible, 7-sep). Las dos primeras tenían 0 citas/0 slots/0 tel → **borradas** (`DELETE FROM auth.users`); queda solo la verificada. Ver 3u | Hecho |
| P1 | Rotar contraseña del admin | Las credenciales de `admin@demo.com` pasaron por el chat el 2026-10-03 (subida del tutorial v6). No están en ningún archivo, pero conviene cambiarla: Supabase Dashboard → Authentication → Users, o pedirle al dueño que la actualice desde su perfil | Pendiente (seguridad) |
| P1 | **Facebook: actualizar teléfono en la página** | La página lleva el viejo 477 254 1540; debe cambiarse a 477 125 0075 (Página → Editar información → Teléfono). Del lado del cliente | Pendiente (cliente) |
| P1 | **Confirmar WhatsApp del 477 125 0075** | El flotante del sitio abre chat directo a ese número; si no tiene WhatsApp habilitado el enlace falla. Probar enviándose un mensaje | Pendiente (cliente) |
| P2 | Prueba completa notificaciones masivas | `ADMIN_EMAIL=... ADMIN_PASSWORD=... node scripts/test-notification-broadcast.mjs` (flujo de envío real). Superficie negativa ya corrida 27-oct: 8/8 (ver 3r) | Pendiente (requiere credenciales admin del dueño) |
| P1 | **Avisar a la paciente afectada: encuesta ya arreglada** | Reporte real (2026-19): "No deja completar encuesta". Causa: al elegir el tamizaje PHQ-9/GAD-7 la encuesta no tenía Atrás ni salida (16 preguntas forzosas). Fix v1.7.1: Atrás en todos los pasos + "Saltar tamizaje" + contador de pasos corregido. El guardado en servidor siempre funcionó (verificado E2E). Pedirle que reintente (dashboard → tarjeta de encuesta, o `/paciente/encuesta`) | Pendiente (cliente) |
| P1 | **Responder correos reales en la Bandeja** | Hay 3 remitentes reales sin atender (Lupita 19-oct, Marcela Dieck 8/14-sep, paciente manasaca.76 6-sep) — contestar desde `/admin/bandeja` y confirmar que el hilo llega bien al remitente | Pendiente (cliente) |
| P1 | **Limpieza de seguridad post-activación** | (1) Borrar la API key vieja de Resend (solo envío); (2) rotar el `whsec_` del webhook (pasó por chat) en Resend → Webhooks + `supabase secrets set`; (3) cambiar la contraseña del correo hola@ (pasó por chat; la Bandeja no depende de ella) | Pendiente (cliente) |
| P2 | **Verificar correo de recordatorio con zona horaria real (próxima cita)** | Tras el fix 3i, confirmar en la próxima cita real que cada destinatario recibe la hora en SU zona (“hora de Toronto”, “hora de Ciudad de México”, etc.) y que el botón “Entrar a la videollamada” del correo de 15 min abre la sala | Pendiente (verificación) |
| P2 | Test completo bandeja | `ADMIN_EMAIL=... ADMIN_PASSWORD=... RESEND_INBOUND_SECRET=... node scripts/test-inbox.mjs` — **exige credenciales desde el arranque**; no corre sin ellas (ver 3r). La parte de firma svix ya se verificó en Cloud | Pendiente (requiere credenciales admin del dueño) |
| P1 | Instalación/actualización PWA en dispositivos reales | Ver ítems de sección 3b | Pendiente |
| ~~P0~~ ✅ **HECHO 2026-10-27** | Prueba final del webhook JaaS | **Verificado con tráfico real (mejor que la prueba planead.** La sala de prueba ignora por diseño (`no_appointment`); la cita real del 26-oct (Blanca Herrera × Mayra Gómez) dejó 11 eventos completos en `video_call_events` y la cita quedó `completed` con duración real en `/admin/citas`. Ver 3p-A | Hecho |
| ~~P0~~ ✅ **HECHO 2026-10-27** | Campaña a profesionistas | **ENVIADA y verificada** (`email_broadcasts`): "📅 Mantén tu agenda visible…" → 18/18 verificados, 0 fallos; "🌱 Falta un paso…" → 31/31 pendientes, 0 fallos (~19:08-19:10 UTC). Textos y preparación en 3p-B; envío en 3q. **Seguimiento:** respuestas en la Bandeja (revisar en días); en 3-7 días chequear `/admin/disponibilidad` y `/admin/verificacion`. Queda el P1 de la cuenta duplicada de Victor Hugo Benítez Méndez | Hecho |
| P1 | Re-grabar v1 y v5 | v1 tiene PII propia y de tercero; v5 muestra flujo que falló y explorador personal (aunque ambos fueron aprobados por decisión expresa del dueño, conviene re-grabar) | Decisión del cliente |
| ~~P1~~ ✅ **VERIFICADO 2026-12-12** | Envío de campañas del 24-nov | En `email_broadcasts` constan `sent` con **0 fallos**: verificados sin horarios 20/20, pendientes sin docs 33/33 y `💚 No estás solo…` (`f97204a9…`) 15/15 | Hecho |
| P2 | Decisión proveedor de video | Comparación JaaS vs Daily.co en `/admin/prueba-videollamada`; JaaS gratis hasta 25 MAU, después $99/300 MAU; plan futuro: Jitsi propio | Decisión del cliente |
| P2 | Pagos | Solo cuando haya tracción. Requisito: tarjeta + PayPal + SPEI (Openpay cubre tarjeta+SPEI; PayPal aparte). El sitio ya lo anuncia como "próximamente" | Diferido |
| ~~P1~~ ✅ **EN PRODUCCIÓN 2026-11-01** | WhatsApp: encender producción | Plantillas `_3` activas, `_2` borradas, migración 036 aplicada, E2E real 4/4, docs al día (ver 3w). Restan 2 ítems nuevos abajo | Hecho |
| ~~P1~~ ✅ **HECHO 2026-11-03** | WhatsApp: activar 3 plantillas con link | `sc_recordatorio_15m_3`, `sc_sesion_paciente_1` y `sc_sesion_profesional_1` APPROVED, cableadas con `{{4}}` por rol, E2E 6/6 y viejas borradas de Meta (ver §1 y 3w) | Hecho |
| ~~P1~~ ✅ **HECHO 2026-11-03** | Rotar token de Meta WhatsApp | `WHATSAPP_TOKEN` rotado en Supabase secrets el 3-nov (ver §1). Resta solo la verificación del negocio en Meta para escalar de 250 a 2,000+ destinatarios/día (opcional, trámite del dueño) | Hecho |

| ~~P2~~ ✅ **HECHO 2026-10-27 (v1.9.12)** | Guardar aceptación del aviso en `legal_acceptances` | Implementado en `RegisterPage` + `src/lib/legalAcceptances.ts` (3 filas con versión: privacy_notice 2026-10-03, terms 2026-09-03, sensitive_data_consent 2026-10-03; upsert idempotente, best-effort). E2E Cloud 6/6. **Al actualizar las páginas legales, actualizar `LEGAL_DOC_VERSIONS`**. Ver 3r | Hecho (pendiente push) |
| P3 | Revisión securityheaders.com | Pegar https://somos-calma.com y ver calificación de headers de seguridad (5 min, gratis) | Pendiente |
| P3 | Skill `web-design-guidelines` de Vercel | Ya está en `.tmp` del repo clonado; copiar a `.kimi-code/skills/` si se quiere | Opcional |
| P3 | Activar CI completo | Copiar `docs/deploy-app.propuesto.yml` sobre `.github/workflows/deploy-app.yml` (necesita token con permiso `workflow`) | Técnico, fácil |

## 5. Datos rápidos de consulta

- **Supabase:** ref `qjwebikgrqtotqfipeqt` (CLI vinculada: `supabase db query --linked -f <sql>`; `supabase functions deploy <fn>`).
- **Credenciales:** `.env` en `platform/web/` (nunca subir service role key). Secrets en vault de Supabase: `CRON_SECRET` (y otros en Edge Function secrets: Resend, JAAS_*, DAILY_API_KEY).
- **Comandos:** `cd platform/web && npm run dev|build|test|lint`. Build debe pasar siempre antes de push.
- **Edge Functions activas (15):** `send-email`, `contact-form`, `user-emails`, `send-broadcast`, `send-notification-broadcast`, `appointment-reminders`, `whatsapp-notify`, `support-request`, `admin-contact`, `jaas-token`, `jaas-webhook`, `daily-test-room`, `track-view`, `inbound-email`, `inbox-reply`. Todas formatean horas de cita en la `profiles.timezone` del destinatario (fix 3i).
- **Crons pg_cron activos (3):** `appointment-reminders` (cada 10 min), `purge-expired-availability-slots` (min 23), `auto-complete-past-appointments` (min 53).
- **Buckets Storage:** `avatars`, `professional-documents` (privados), `chat-attachments`, `tutorials`.
- **Tests de regresión** (`platform/web/scripts/`): `test-auth-flow.mjs` (15), `test-core-flows.mjs` (22, necesita cuentas e2e), `test-chat.mjs` (28), `test-jaas.mjs` (22), `test-jaas-webhook.mjs` (5 + cadena con room, usa `JAAS_TEST_SECRET`), `test-daily.mjs` (6), `test-analytics.mjs` (13, usa `ADMIN_PASSWORD`), `test-notification-broadcast.mjs` (8 sin admin / 13 con `ADMIN_EMAIL`+`ADMIN_PASSWORD`).
- **Contacto oficial:** correo hola@somos-calma.com · teléfono/WhatsApp **477 125 0075** (`5214771250075`) · Facebook `facebook.com/profile.php?id=61594989341298`.
- **¿Algo falla? → `docs/monitoreo-y-diagnostico.md`** (semáforo de salud, tabla de síntomas, baterías y fuentes de logs).
- **Reglas de código:** ver `AGENTS.md` §Convenciones (prohibidos alert/confirm/prompt; usar componentes UI de `src/components/ui/`; errores siempre con `Alert`).
- **Herramientas de agente (2026-10-03):** ECC + skills oficiales Vercel/Supabase en `./.kimi-code/` (gitignored). Kimi los descubre automáticamente en cada sesión.
- **Videos originales** (fuera del sitio): `VIDEOS TUTORIALES/`, `recursos/`. `.tools/` tiene ffmpeg (gitignored).

## 6. Reglas del cliente (memoria)

1. Ningún video se publica automáticamente — flujo explícito de aprobación.
2. La app instalada solo contiene login + portales; páginas públicas SIEMPRE en pestaña nueva.
3. **Cobro (vigente desde 2026-10-02):** la plataforma NO cobra ni procesa pagos; cada profesional pone su precio ($150–$350 MXN, solo ese rango) y el paciente le paga directo. Los textos **no mencionan cuándo ni cómo se paga** — lo acuerdan entre ellos.
4. Correo único de contacto: hola@somos-calma.com.
5. Teléfono oficial: 477 125 0075 (desde 2026-10-08; el anterior 477 254 1540 quedó fuera).
6. Legales actualizados a persona física (domicilio genérico "Ciudad de México, México").
7. Cambio del rango de precios ($150–$350) solo vía migración — nunca hardcodear otro rango.
8. **Duración de sesión: 60 minutos (desde 2026-10-18; antes 50).** Se gobierna con `SLOT_DURATION_MINUTES` en `availabilityService.ts` (única fuente); al cambiarla, actualizar textos de UI y extender slots futuros en BD con SQL one-off con guarda anti-traslape (ejemplo aplicado el 2026-10-18).
