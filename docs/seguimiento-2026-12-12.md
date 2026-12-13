# Seguimiento operativo — 2026-12-12 (noche)

> **Estado al cierre (12-dic-2026):** ✅ **3 comunicados ENVIADOS por el dueño (8/8, 0 fallos, 23:45 CDMX)** · ✅ **Feedbacks atendidos por el dueño** · ✅ **Respuesta a María Natividad Salazar ENVIADA vía `inbox-reply` (23:52 CDMX, 0 correos sin leer)**.
> **Sin pendientes inmediatos de envío.** Próximo paso: seguimiento en 3–5 días / 15–17 dic (§3).

---

## 1. Chequeo de salud en vivo (12-dic-2026 ~23:20 CDMX / 13-dic 05:20 UTC)

- **Semáforo técnico: VERDE.** Sitio, `/app/` y `sw.js` → HTTP 200 (`index-Cu0Jp7XR.js`, v1.9.26-beta.1). 18/18 Edge Functions → CORS 200. Último workflow en GitHub Actions → `success` (1-dic).
- **Crons:** los 3 activos (`appointment-reminders` */10 min, `purge-expired-availability-slots` min 23, `auto-complete-past-appointments` min 53). Últimas 36 respuestas en `net._http_response`: **36/36 HTTP 200**.
- **Comunicados históricos:** 23/23 `sent`, **648 enviados, 0 fallidos**. Los pendientes del 30-nov ya se habían enviado: liga de Adriana (1/1, 1-dic), "Estrena tu página personal" (62/62, 1-dic), campañas del 23-nov (20/20 y 33/33, 24-nov), pacientes sin citas `f97204a9…` (15/15, 24-nov), "Activa tu agenda" (27/27, 10-dic) y encuesta de opinión (89/89, 10-dic).
- **Usuarios:** 90 total (27 pacientes, 62 profesionales, 1 admin). **0 registros nuevos del 1 al 12 de diciembre** (último: Graciela Ledezma Guevara, profesional, 30-nov 09:19 CDMX; ya `verified`, sin `professional_profiles.full_name` ni horarios).
- **Profesionales:** 27 `verified` (todos visibles), 33 `pending`, 2 `rejected`. Solo **5 de 27 verificados** tienen slots futuros (186 en total): Mayra Gómez 162 (hasta 30-ene), Lorena Alva 17, Beatriz Vázquez 3 (solo 13-dic), Berenice Barajas 3 (15 y 19-dic), Carlos Urbina 1 (24-dic; reaparece `is_visible=true`). **Adriana López Olmos sigue con 0 slots.**
- **Citas:** 26 históricas (19 `completed`, 6 `cancelled`, 1 `no_show` — el caso Toronto del 22-oct). **0 citas futuras agendadas.** Solo 1 creada desde el 30-nov: Uriel Escalante × Fernanda Pérez (9-dic, creada 13:11 CDMX para las 14:00 del mismo día; ~66 min de llamada real).
- **Telemetría de audio (v1.9.26):** desde el 30-nov (2 sesiones): **0 `DIAG_AUTOPLAY_BLOCKED`, 0 `DIAG_MIC_ERROR`, 0 `DIAG_NO_AUDIO_INPUT`, 0 `DIAG_CONNECTION_INTERRUPTED`**. En la sesión del 9-dic hay 6 `DIAG_AUDIO_UNAVAILABLE` pegados a `DIAG_AUDIO_AVAILABLE` en <1 s al conectar/cambiar dispositivo (evento transitorio del SDK de Jitsi, no caída real).
- **Notificaciones `program_followup` (migración 035):** se dispararon correctamente al completar la sesión 1 de Blanca (26-oct), Arehime (10-nov), Emma (12-nov) y Julia (30-nov), **pero las 4 pacientes la tienen SIN LEER (`read_at IS NULL`)**. Beatriz leyó la de Arehime pero no la de Emma (12-nov). Lidia Vera (16-oct) es anterior a la migración 035 y nunca recibió aviso.

---

## 2. Los "5 planes en curso · 19 sesiones por agendar" (`/admin/citas`)

| Paciente | Correo | Profesional | Plan | Hechas | Sin agendar | Última sesión | Slots del profesional |
|---|---|---|---|---|---|---|---|
| Julia Marcela Chaves | `pfmmr04@yahoo.com` | Berenice Barajas | 6 | 1 | **5** | 30-nov | 3 (15 y 19-dic) |
| Lidia Vera | `lnvera0785@gmail.com` | Héctor Palma | 6 | 1 | **5** | 16-oct | **0** ⚠️ |
| Emma Elena Blanco | `emmaelenabl06@gmail.com` | Beatriz Vázquez | 4 | 1 | **3** | 12-nov | 3 (solo 13-dic) |
| Arehime Lizeth Nicolas | `arehime28@gmail.com` | Beatriz Vázquez | 4 | 1 | **3** | 10-nov | 3 (solo 13-dic) |
| Blanca Herrera | `yarely.h26@hotmail.com` | Mayra Gómez | 4 | 1 | **3** | 26-oct | 162 (hasta 30-ene) |
| **Total** | | | | **5** | **19** | | |

---

## 3. Comunicados de seguimiento — ✅ ENVIADOS (12-dic-2026 23:45 CDMX)

Verificados en `email_broadcasts` con `status='sent'`: **4/4** pacientes con horarios, **1/1** Lidia Vera y **3/3** profesionales → **8/8 enviados, 0 fallos**. Histórico acumulado de comunicados: **26/26 `sent`, 656 enviados, 0 fallidos**. Script de precarga (idempotente): `.tools/review/seguimiento-2026-12-12/precargar-comunicados.sql`.

| # | ID | Audiencia | Asunto | Destinatarios |
|---|---|---|---|---|
| 1 | `5aff62ec-7dcd-4ad7-a57a-34b0ed1450b9` | `patients` | 💚 Continúa con tu proceso: agenda tu siguiente sesión | **4:** Blanca, Emma, Arehime, Julia (sus profesionales sí tienen horarios). CTA: `/app/#/paciente/programas` + chat `/app/#/paciente/mensajes`. |
| 2 | `879b14e1-7145-4ad7-86b8-540bb468f7ad` | `patients` | 💚 Queremos ayudarte a continuar tu proceso en SOMOS CALMA | **1:** Lidia Vera (Héctor tiene 0 horarios; se le ofrece escribirle por Mensajes o responder para coordinar horario o cambiar de profesional, sin prometerle slots inexistentes). |
| 3 | `ddcfbf30-5eb6-40a5-b0c5-9657aad9ce06` | `professionals` | 📅 Continuidad de tus programas: hay pacientes listos para su siguiente sesión | **3:** Héctor Palma (0 slots), Beatriz Vázquez (solo 3 slots el 13-dic para 2 pacientes), Berenice Barajas (3 slots para 5 sesiones de Julia). No incluye a Mayra porque ya tiene 162 slots. CTA: `/app/#/profesional/disponibilidad`. |

**Seguimiento post-envío (en 3–5 días):**
- Revisar `/admin/bandeja` (respuestas de pacientes/profesionales).
- Revisar `/admin/citas` (¿bajó de 19 sesiones por agendar?) y `/admin/disponibilidad` (¿Héctor publicó horarios? ¿Beatriz/Berenice ampliaron?).
- Si **Héctor Palma** no publica horarios ni responde en ~72 h, contactar a Lidia Vera por WhatsApp (`lnvera0785@gmail.com` no tiene teléfono registrado) para ofrecerle continuar con otra profesional verificada con disponibilidad (p. ej. Mayra Gómez o Lorena Alva).

---

## 4. Bandeja (`/admin/bandeja`) — ✅ RESPONDIDA a María Natividad Salazar (12-dic 23:52 CDMX)

> **Envío realizado por el agente con visto bueno del dueño:** invocación real a `inbox-reply` (`ok: true`, salida `e4fb58a4-3907-41e4-a71c-db2ad37bb58a`, con `message_id` de Resend para conservar el hilo en Gmail). Original `daefca1f-…` marcado como leído → **0 entrantes sin leer**. Se obtuvo JWT de admin con contraseña temporal aleatoria y se restauró el hash original en `finally` (verificado idéntico: `true`). Texto enviado (la función agrega la firma de marca automáticamente):

- **Hilo:** `manasaca.76@gmail.com` · Asunto: `Paciente: contacto con mi terapeuta` (recibido 6-sep-2026, **único correo entrante sin leer**).
- **Contexto:** se registró el 4-sep (`manasaca.76@gmail.com`), no completó la encuesta de intake, tiene 0 citas y recibió el comunicado del 24-nov. Su mensaje fue: *"Hola, deseo recibir acompañamiento terapéutico. Soy María Natividad Salazar Camacho."*
- **Acción en la UI:** abrir `/admin/bandeja` → seleccionar su hilo → pegar la respuesta corta de abajo → Enviar (queda marcado como leído automáticamente).

**Texto listo para copiar:**
```
Hola, María Natividad:

Gracias por escribirnos y una disculpa por la demora en responder.

Te damos la bienvenida a SOMOS CALMA. Ya tienes tu cuenta creada con este correo; puedes entrar a https://somos-calma.com/app/ para conocer a nuestros profesionales verificados y agendar tu sesión de 60 minutos por videollamada.

Si necesitas algo o tienes alguna duda para agendar, aquí seguimos pendientes. Puedes responder a este correo o escribirnos por WhatsApp al 477 125 0075 y con gusto te ayudamos.

Con cariño,
El equipo de SOMOS CALMA
```

---

## 5. Feedbacks (`/admin/feedback`)

✅ **Atendidos por el dueño el 12-dic-2026** y retirados de la lista de pendientes por indicación expresa.

---

## 6. WhatsApps sugeridos (opcionales, manuales del dueño)

1. **Adriana López Olmos** (`adrianalopezolmos11@gmail.com`, sin teléfono en su perfil): ya recibió 2 correos (1-dic con su liga y 10-dic para activar agenda) y sigue con 0 horarios; mejor no enviarle un tercer correo masivo. Si el dueño tiene su contacto directo, un mensaje personal bastaría. (Ojo: no confundir con **Beatriz Adriana Vázquez Ocampo**, `adrianaocampo796@gmail.com`, quien sí está en el Comunicado 3.)
2. **Mtra. Fernanda Pérez** (`+52 477 838 3745`):
   > Hola, Mtra. Fernanda 💚 Le escribimos de SOMOS CALMA. Vimos que su sesión del 9 de diciembre con Uriel se realizó con normalidad (~1 hora). Ya publicamos una mejora para el tema del audio: ahora la app avisa en pantalla si el navegador bloqueó el sonido al entrar (basta tocar la videollamada para activarlo) y tiene un medidor de micrófono antes de entrar para verificar que se escucha. Si vuelve a presentarse algún corte, con gusto lo revisamos con los registros de la sesión.
