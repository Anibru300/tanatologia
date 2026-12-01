// Formateo de moneda (precios almacenados en centavos MXN)
export function formatMXN(cents: number | null | undefined): string {
  if (cents === null || cents === undefined) return ''
  return `$${Math.round(cents / 100).toLocaleString('es-MX')} MXN`
}

/** Como formatMXN pero sin el sufijo "MXN" (para rejillas de precios donde la moneda se aclara una sola vez). */
export function formatMXNCompact(cents: number | null | undefined): string {
  if (cents === null || cents === undefined) return ''
  return `$${Math.round(cents / 100).toLocaleString('es-MX')}`
}
