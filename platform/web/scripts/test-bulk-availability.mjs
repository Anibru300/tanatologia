// Prueba E2E del Generador Masivo de Disponibilidad (migración 042, v1.9.27)
// contra Supabase Cloud real: Auth → RLS → RPC → reserva de paciente → borrado
// selectivo de horarios libres. Crea usuarios e2e-bulk-* temporales y los borra
// en `finally` (con verificación de cascada). No envía correos (no crea alertas).
//
// Uso: node scripts/test-bulk-availability.mjs
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = join(root, '..', '..')
const env = Object.fromEntries(
  readFileSync(join(root, '.env'), 'utf8')
    .split('\n')
    .filter((l) => l.includes('=') && !l.trim().startsWith('#'))
    .map((l) => {
      const i = l.indexOf('=')
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()]
    })
)
const SUPABASE_URL = env.VITE_SUPABASE_URL
const ANON = env.VITE_SUPABASE_ANON_KEY
if (!SUPABASE_URL || !ANON) throw new Error('Faltan VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY en .env')

const stamp = Date.now()
const EMAIL_PRO = `e2e-bulk-pro-${stamp}@test.somos-calma.com`
const EMAIL_PAT = `e2e-bulk-pat-${stamp}@test.somos-calma.com`
const PASSWORD = `E2e!${Math.random().toString(36).slice(2)}A9#${stamp}`

let passed = 0
let failed = 0
function check(name, ok, detail = '') {
  console.log(`${ok ? '✅' : '❌'} ${name}${detail ? ` — ${detail}` : ''}`)
  if (ok) passed++
  else failed++
}

function sql(query) {
  // Archivo temporal para evitar que cmd.exe de Windows mutile comillas/saltos de línea.
  const tmpFile = join(tmpdir(), `sc-e2e-bulk-${process.pid}-${Math.random().toString(36).slice(2)}.sql`)
  writeFileSync(tmpFile, query, 'utf8')
  try {
    return execFileSync('cmd.exe', ['/d', '/s', '/c', 'supabase', 'db', 'query', '--linked', '-f', tmpFile], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
  } finally {
    unlinkSync(tmpFile)
  }
}

async function api(path, { method = 'GET', token, body } = {}) {
  const res = await fetch(`${SUPABASE_URL}${path}`, {
    method,
    headers: {
      apikey: ANON,
      Authorization: `Bearer ${token ?? ANON}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  let json = null
  try {
    json = await res.json()
  } catch {
    /* sin cuerpo */
  }
  return { status: res.status, json }
}

async function signup(email, role, fullName) {
  const r = await api('/auth/v1/signup', {
    method: 'POST',
    body: { email, password: PASSWORD, data: { role, full_name: fullName, whatsapp_opt_in: false } },
  })
  if (!r.json?.access_token) throw new Error(`Signup falló (${email}): ${JSON.stringify(r.json)}`)
  return r.json.access_token
}

const bulkRpc = (startsIso, token) =>
  api('/rest/v1/rpc/bulk_add_availability_slots', {
    method: 'POST',
    token,
    body: { p_slot_starts: startsIso },
  })

// Fechas futuras lejanas a "hoy" para no chocar con la hora actual.
const day2 = new Date()
day2.setDate(day2.getDate() + 2)
const at = (base, h) => {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate(), h, 0, 0, 0)
  return d.toISOString()
}
const day3 = new Date(day2)
day3.setDate(day3.getDate() + 1)

let proUserId = null
try {
  // 1) Registro inmediato (Confirm email desactivado en Cloud)
  const proToken = await signup(EMAIL_PRO, 'professional', 'E2E Bulk Pro')
  const patToken = await signup(EMAIL_PAT, 'patient', 'E2E Bulk Paciente')
  proUserId = (await api('/auth/v1/user', { token: proToken })).json.id
  check('1. Registro de profesional y paciente temporales', Boolean(proUserId))

  // 2) Seguridad antes de verificar / sin sesión
  const unverified = await bulkRpc([at(day2, 8)], proToken)
  check(
    '2. Profesional NO verificado no puede usar el generador masivo',
    unverified.status >= 400 && JSON.stringify(unverified.json).includes('verificación'),
    `status ${unverified.status}`
  )
  const anon = await bulkRpc([at(day2, 8)], null)
  check('3. Anónimo no puede ejecutar el RPC (401/403/404)', anon.status === 401 || anon.status === 403 || anon.status === 404, `status ${anon.status}`)

  // 4) Verificación oficial vía SQL con claim de admin (sin desactivar triggers)
  const proProfId = (
    await api(`/rest/v1/professional_profiles?select=id&profile_id=eq.${proUserId}`, { token: proToken })
  ).json?.[0]?.id
  sql(`
    SELECT set_config('request.jwt.claims', json_build_object('sub', (SELECT id FROM public.profiles WHERE role = 'admin' ORDER BY created_at LIMIT 1))::text, true);
    UPDATE public.professional_profiles SET verification_status = 'verified', is_visible = true WHERE id = '${proProfId}';
  `)
  const checkVerified = (
    await api(`/rest/v1/professional_profiles?select=verification_status&id=eq.${proProfId}`, { token: proToken })
  ).json?.[0]?.verification_status
  check('4. Profesional temporal verificado vía SQL con RLS de admin', checkVerified === 'verified')

  // 5) Lote 1: 8 futuros (2 días × 4 h) + 1 duplicado exacto + 1 pasado
  const batch1 = [
    at(day2, 8), at(day2, 9), at(day2, 10), at(day2, 11),
    at(day3, 8), at(day3, 9), at(day3, 10), at(day3, 11),
    at(day2, 9), // duplicado dentro del mismo lote
    new Date(Date.now() - 2 * 3600_000).toISOString(), // pasado
  ]
  const r1 = await bulkRpc(batch1, proToken)
  check(
    '5. Lote 1 crea 8 bloques de 60 min y omite duplicado + pasado',
    r1.status === 200 && r1.json?.created === 8 && r1.json?.skipped === 2,
    JSON.stringify(r1.json)
  )

  // 6) Lote 2: 2 traslapados existentes + 2 nuevos
  const r2 = await bulkRpc([at(day2, 9), at(day2, 10), at(day2, 12), at(day2, 13)], proToken)
  check(
    '6. Lote 2 omite traslapes con EXCLUDE sin abortar (crea 2, omite 2)',
    r2.status === 200 && r2.json?.created === 2 && r2.json?.skipped === 2,
    JSON.stringify(r2.json)
  )

  // 7) El paciente reserva uno de los bloques generados (09:00 del día +2)
  const patProf = (await api(`/rest/v1/patient_profiles?select=id&profile_id=eq.${(await api('/auth/v1/user', { token: patToken })).json.id}`, { token: patToken })).json?.[0]?.id
  const bookedStart = at(day2, 9)
  const book = await api('/rest/v1/appointments', {
    method: 'POST',
    token: patToken,
    body: {
      patient_profile_id: patProf,
      professional_profile_id: proProfId,
      scheduled_at: bookedStart,
      duration_minutes: 60,
      status: 'confirmed',
      session_type: 'single',
    },
  })
  check('7. Paciente agenda sobre un bloque generado masivamente', book.status === 201, `status ${book.status}`)

  const busy = await api('/rest/v1/rpc/get_booked_slots', {
    method: 'POST',
    token: proToken,
    body: {
      p_professional_profile_id: proProfId,
      p_start: new Date(day2.getFullYear(), day2.getMonth(), day2.getDate(), 0, 0).toISOString(),
      p_end: new Date(day2.getFullYear(), day2.getMonth(), day2.getDate() + 1, 0, 0).toISOString(),
    },
  })
  check('8. get_booked_slots reporta el bloque reservado como ocupado', busy.json?.length === 1, `ocupados: ${busy.json?.length}`)

  // 9) Re-generar el mismo rango no duplica nada ni toca la cita
  const r3 = await bulkRpc([at(day2, 8), at(day2, 9), at(day2, 10)], proToken)
  check('9. Re-generar rango ya cubierto crea 0 y omite 3', r3.json?.created === 0 && r3.json?.skipped === 3)

  // 10) "Vaciar día" selectivo: borra solo libres del día +2, conserva el ocupado (09:00)
  const dayStart = new Date(day2.getFullYear(), day2.getMonth(), day2.getDate(), 0, 0).toISOString()
  const dayEnd = new Date(day2.getFullYear(), day2.getMonth(), day2.getDate() + 1, 0, 0).toISOString()
  const daySlots = (
    await api(
      `/rest/v1/availability_slots?select=id,slot_start&professional_profile_id=eq.${proProfId}&slot_start=gte.${encodeURIComponent(dayStart)}&slot_start=lt.${encodeURIComponent(dayEnd)}`,
      { token: proToken }
    )
  ).json
  const bookedMs = new Date(bookedStart).getTime()
  const freeIds = daySlots.filter((s) => new Date(s.slot_start).getTime() !== bookedMs).map((s) => s.id)
  const del = await api(`/rest/v1/availability_slots?id=in.(${freeIds.join(',')})`, {
    method: 'DELETE',
    token: proToken,
  })
  const remaining = (
    await api(
      `/rest/v1/availability_slots?select=id,slot_start&professional_profile_id=eq.${proProfId}&slot_start=gte.${encodeURIComponent(dayStart)}&slot_start=lt.${encodeURIComponent(dayEnd)}`,
      { token: proToken }
    )
  ).json
  check(
    '10. Vaciar día borra 5 libres y conserva el bloque con cita (09:00)',
    (del.status === 200 || del.status === 204) &&
      remaining.length === 1 &&
      new Date(remaining[0].slot_start).getTime() === bookedMs,
    `quedan: ${remaining.length}`
  )

  // 11) Tope de seguridad de 500 bloques por llamada
  const tooMany = Array.from({ length: 501 }, (_, i) => new Date(Date.now() + (i + 48) * 3600_000).toISOString())
  const rLimit = await bulkRpc(tooMany, proToken)
  check('11. Límite de 500 bloques por llamada se hace cumplir', rLimit.status >= 400, `status ${rLimit.status}`)
} catch (err) {
  check('Ejecución sin excepciones', false, String(err))
} finally {
  try {
    sql(`DELETE FROM auth.users WHERE email LIKE 'e2e-bulk-%@test.somos-calma.com';`)
    const leftUsers = sql(`SELECT count(*) AS n FROM auth.users WHERE email LIKE 'e2e-bulk-%@test.somos-calma.com';`)
    const leftSlots = sql(`SELECT count(*) AS n FROM public.availability_slots WHERE professional_profile_id NOT IN (SELECT id FROM public.professional_profiles);`)
    check('Limpieza: usuarios E2E eliminados y 0 slots huérfanos', leftUsers.includes(' 0') && leftSlots.includes(' 0'))
  } catch (e) {
    check('Limpieza de usuarios temporales', false, String(e))
  }
}

console.log(`\nResultado: ${passed} pasadas, ${failed} fallidas`)
process.exit(failed > 0 ? 1 : 0)
(failed > 0 ? 1 : 0)
