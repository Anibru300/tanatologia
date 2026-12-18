import { describe, expect, it } from 'vitest'
import { describeWeekdays, previewBulkSchedule, type BulkScheduleInput } from './slotGenerator'
import type { AvailabilitySlot } from './availabilityService'

// Miércoles 16-dic-2026 a las 10:00 hora local.
const NOW = new Date(2026, 11, 16, 10, 0, 0, 0)

const BASE: BulkScheduleInput = {
  weekdays: [1, 2, 3, 4, 5],
  startTime: '09:00',
  endTime: '18:00',
  breakEnabled: false,
  breakStart: '14:00',
  breakEnd: '15:00',
  days: 7,
}

function makeSlot(start: Date): AvailabilitySlot {
  return {
    id: start.toISOString(),
    professional_profile_id: 'prof-1',
    slot_start: start.toISOString(),
    slot_end: new Date(start.getTime() + 60 * 60_000).toISOString(),
  }
}

describe('previewBulkSchedule', () => {
  it('genera sesiones de 60 min dentro del rango sin incluir una sesión a medias', () => {
    // Ventana de 1 día (mié 16) iniciando antes de las 08:00.
    const earlyNow = new Date(2026, 11, 16, 7, 0, 0, 0)
    const res = previewBulkSchedule({ ...BASE, startTime: '08:00', endTime: '12:30', days: 1 }, [], earlyNow)
    expect(res.valid).toBe(true)
    expect(res.toCreate).toHaveLength(4) // 08, 09, 10, 11 (12:30 dejaría fuera 12:00–13:00)
    expect(res.toCreate.map((d) => d.getHours())).toEqual([8, 9, 10, 11])
    expect(res.toCreate.every((d) => d.getDate() === 16)).toBe(true)
  })

  it('respeta lunes a domingo y la numeración ISO (domingo = 7)', () => {
    const res = previewBulkSchedule(
      { ...BASE, weekdays: [7], startTime: '10:00', endTime: '12:00', days: 14 },
      [],
      NOW
    )
    expect(res.toCreate).toHaveLength(4) // 2 domingos × 2 sesiones
    expect(res.toCreate.every((d) => d.getDay() === 0)).toBe(true)
    expect(res.toCreate[0].getDate()).toBe(20)
    expect(res.toCreate[2].getDate()).toBe(27)
  })

  it('excluye la pausa de comida sin quitar los bloques contiguos', () => {
    const res = previewBulkSchedule(
      { ...BASE, weekdays: [4], startTime: '12:00', endTime: '17:00', breakEnabled: true, breakStart: '14:00', breakEnd: '15:00', days: 2 },
      [],
      NOW
    )
    // Jue 17: 12–13, 13–14, [14–15 pausa], 15–16, 16–17 → 4 sesiones
    expect(res.toCreate.map((d) => d.getHours())).toEqual([12, 13, 15, 16])
  })

  it('omite horarios en el pasado cuando se genera durante el día', () => {
    const res = previewBulkSchedule(
      { ...BASE, weekdays: [3], startTime: '08:00', endTime: '13:00', days: 1 },
      [],
      NOW // hoy 10:00
    )
    // 08 y 09 son pasado; 10:00 <= now también es pasado; quedan 11 y 12
    expect(res.skippedPast).toBe(3)
    expect(res.toCreate.map((d) => d.getHours())).toEqual([11, 12])
  })

  it('detecta y omite slots ya publicados que traslapen', () => {
    const existing = [makeSlot(new Date(2026, 11, 17, 10, 0, 0, 0))]
    const res = previewBulkSchedule(
      { ...BASE, weekdays: [4], startTime: '09:00', endTime: '12:00', days: 2 },
      existing,
      NOW
    )
    expect(res.valid).toBe(true)
    expect(res.skippedExisting).toBe(1)
    expect(res.toCreate.map((d) => d.getHours())).toEqual([9, 11])
  })

  it('rechaza rangos inválidos con mensaje claro', () => {
    expect(previewBulkSchedule({ ...BASE, weekdays: [] }, [], NOW).reason).toMatch(/al menos un día/)
    expect(previewBulkSchedule({ ...BASE, startTime: '18:00', endTime: '09:00' }, [], NOW).reason).toMatch(/posterior/)
    expect(previewBulkSchedule({ ...BASE, startTime: '09:00', endTime: '09:30' }, [], NOW).reason).toMatch(/60 minutos/)
    expect(
      previewBulkSchedule({ ...BASE, breakEnabled: true, breakStart: '15:00', breakEnd: '14:00' }, [], NOW).reason
    ).toMatch(/pausa/)
  })

  it('marca como inválido cuando todo el rango ya existe o pasó', () => {
    const existing = [makeSlot(new Date(2026, 11, 17, 9, 0, 0, 0)), makeSlot(new Date(2026, 11, 17, 10, 0, 0, 0))]
    const res = previewBulkSchedule(
      { ...BASE, weekdays: [4], startTime: '09:00', endTime: '11:00', days: 1 },
      existing,
      NOW
    )
    expect(res.valid).toBe(false)
    expect(res.toCreate).toHaveLength(0)
    expect(res.reason).toMatch(/No hay horarios nuevos/)
  })

  it('mantiene las horas locales de pared en cambios de horario de verano de EE. UU.', () => {
    // 8-mar-2027 es lunes; en EE. UU. el DST empieza el domingo 14-mar-2027.
    const beforeDst = new Date(2027, 2, 8, 7, 0, 0, 0)
    const res = previewBulkSchedule(
      { ...BASE, weekdays: [1, 2, 3, 4, 5, 6, 7], startTime: '08:00', endTime: '10:00', days: 7 },
      [],
      beforeDst
    )
    expect(res.toCreate).toHaveLength(14)
    expect(res.toCreate.every((d) => d.getHours() === 8 || d.getHours() === 9)).toBe(true)
  })
})

describe('describeWeekdays', () => {
  it('resume combinaciones comunes y listas parciales', () => {
    expect(describeWeekdays([1, 2, 3, 4, 5, 6, 7])).toBe('Todos los días')
    expect(describeWeekdays([5, 3, 1])).toBe('Lunes, Miércoles, Viernes')
    expect(describeWeekdays([1, 2, 3, 4, 5])).toBe('Lunes a viernes')
  })
})
