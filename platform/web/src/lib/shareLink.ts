// Liga compartible de agenda: cada profesional puede enviar a sus pacientes
// una URL directa que, tras registro/login, los deja agendando con él/ella.
// El parámetro ?next= (retorno tras login/registro) se valida para evitar
// open redirects (solo rutas internas de la app).

export const BOOKING_LINK_PARAM = 'profesional'

/**
 * Construye la liga pública del perfil de un profesional.
 * Con HashRouter queda: https://somos-calma.com/app/#/psicologo/<id>
 * La página muestra su perfil (foto, bio, precios, reseñas) sin pedir login
 * y tiene el botón "Agendar" que lleva al booking ya preseleccionado.
 */
export function buildProfileShareLink(
  professionalProfileId: string,
  origin: string = typeof window !== 'undefined' ? window.location.origin : '',
  base: string = import.meta.env.BASE_URL
): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${origin}${normalizedBase}#/psicologo/${professionalProfileId}`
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
