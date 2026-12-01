// Liga compartible de agenda: cada profesional puede enviar a sus pacientes
// una URL directa que, tras registro/login, los deja agendando con él/ella.
// El parámetro ?next= (retorno tras login/registro) se valida para evitar
// open redirects (solo rutas internas de la app).

export const BOOKING_LINK_PARAM = 'profesional'

/**
 * Construye la liga pública de agenda de un profesional.
 * Con HashRouter queda: https://somos-calma.com/app/#/paciente/agendar?profesional=<id>
 */
export function buildBookingShareLink(
  professionalProfileId: string,
  origin: string = typeof window !== 'undefined' ? window.location.origin : '',
  base: string = import.meta.env.BASE_URL
): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${origin}${normalizedBase}#/paciente/agendar?${BOOKING_LINK_PARAM}=${professionalProfileId}`
}

/**
 * Valida una ruta de retorno (?next=). Solo se aceptan rutas internas de la
 * app que empiecen con '/' (nunca '//host' ni URLs absolutas externas).
 */
export function sanitizeNextPath(next: string | null | undefined): string | null {
  if (!next) return null
  if (!next.startsWith('/') || next.startsWith('//')) return null
  return next
}

/**
 * Devuelve la ruta de retorno si pertenece al portal del rol indicado;
 * si no, null (el llamador usa su destino por defecto).
 */
export function nextPathForRole(
  next: string | null | undefined,
  portalPrefix: string
): string | null {
  const clean = sanitizeNextPath(next)
  if (!clean) return null
  return clean === portalPrefix || clean.startsWith(`${portalPrefix}/`) || clean.startsWith(`${portalPrefix}?`)
    ? clean
    : null
}
