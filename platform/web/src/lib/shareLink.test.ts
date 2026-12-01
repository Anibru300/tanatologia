import { describe, expect, it } from 'vitest'
import { buildBookingShareLink, nextPathForRole, sanitizeNextPath } from './shareLink'

describe('buildBookingShareLink', () => {
  it('construye la liga con hash router y el parámetro del profesional', () => {
    expect(buildBookingShareLink('abc-123', 'https://somos-calma.com', '/app/')).toBe(
      'https://somos-calma.com/app/#/paciente/agendar?profesional=abc-123'
    )
  })

  it('normaliza la base sin diagonal final', () => {
    expect(buildBookingShareLink('x', 'https://somos-calma.com', '/app')).toBe(
      'https://somos-calma.com/app/#/paciente/agendar?profesional=x'
    )
  })
})

describe('sanitizeNextPath', () => {
  it('acepta rutas internas de la app', () => {
    expect(sanitizeNextPath('/paciente/agendar?profesional=abc')).toBe(
      '/paciente/agendar?profesional=abc'
    )
    expect(sanitizeNextPath('/profesional')).toBe('/profesional')
  })

  it('rechaza URLs externas y protocol-relative (open redirect)', () => {
    expect(sanitizeNextPath('https://evil.com')).toBeNull()
    expect(sanitizeNextPath('//evil.com/paciente')).toBeNull()
    expect(sanitizeNextPath('javascript:alert(1)')).toBeNull()
    expect(sanitizeNextPath('paciente/agendar')).toBeNull()
  })

  it('rechaza valores vacíos o nulos', () => {
    expect(sanitizeNextPath(null)).toBeNull()
    expect(sanitizeNextPath(undefined)).toBeNull()
    expect(sanitizeNextPath('')).toBeNull()
  })
})

describe('nextPathForRole', () => {
  it('devuelve la ruta si pertenece al portal del rol', () => {
    expect(nextPathForRole('/paciente/agendar?profesional=abc', '/paciente')).toBe(
      '/paciente/agendar?profesional=abc'
    )
    expect(nextPathForRole('/paciente', '/paciente')).toBe('/paciente')
  })

  it('devuelve null si la ruta es de otro portal', () => {
    expect(nextPathForRole('/admin/citas', '/paciente')).toBeNull()
    expect(nextPathForRole('/paciente', '/profesional')).toBeNull()
  })

  it('devuelve null con rutas inválidas', () => {
    expect(nextPathForRole('https://evil.com', '/paciente')).toBeNull()
    expect(nextPathForRole(null, '/paciente')).toBeNull()
  })
})
