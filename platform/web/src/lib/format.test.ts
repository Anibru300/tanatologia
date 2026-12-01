import { describe, expect, it } from 'vitest'
import { formatMXN, formatMXNCompact } from './format'

describe('formatMXN', () => {
  it('formatea centavos con sufijo MXN', () => {
    expect(formatMXN(30000)).toBe('$300 MXN')
    expect(formatMXN(120000)).toBe('$1,200 MXN')
  })

  it('devuelve vacío con null/undefined', () => {
    expect(formatMXN(null)).toBe('')
    expect(formatMXN(undefined)).toBe('')
  })
})

describe('formatMXNCompact', () => {
  it('formatea centavos sin sufijo de moneda', () => {
    expect(formatMXNCompact(30000)).toBe('$300')
    expect(formatMXNCompact(30000 * 4)).toBe('$1,200')
    expect(formatMXNCompact(30000 * 6)).toBe('$1,800')
  })

  it('devuelve vacío con null/undefined', () => {
    expect(formatMXNCompact(null)).toBe('')
  })
})
