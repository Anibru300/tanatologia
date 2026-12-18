import { SLOT_DURATION_MINUTES, type AvailabilitySlot } from './availabilityService'

/** Día de la semana ISO: 1 = lunes … 7 = domingo. */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7

export const WEEKDAY_OPTIONS: { value: Weekday; short: string; label: string }[] = [
  { value: 1, short: 'L', label: 'Lunes' },
  { value: 2, short: 'M', label: 'Martes' },
  { value: 3, short: 'X', label: 'Miércoles' },
  { value: 4, short: 'J', label: 'Jueves' },
  { value: 5, short: 'V', label: 'Viernes' },
  { value: 6, short: 'S', label: 'Sábado' },
  { value: 7, short: 'D', label: 'Domingo' },
]

export type BulkScheduleInput = {
  weekdays: Weekday[]
  /** Hora local de inicio 'HH:mm'. */
  startTime: string
  /** Hora local en la que termina la última sesión 'HH:mm'. */
  endTime: string
  breakEnabled: boolean
  breakStart: string
  breakEnd: string
  /** Horizonte en días a partir de hoy (ej. 7, 14, 28). */
  days: number
}

export type BulkSchedulePreview = {
  valid: boolean
  /** Explicación cuando no hay nada que publicar o el rango es inválido. */
  reason?: string
  toCreate: Date[]
  skippedExisting: number
  skippedPast: number
  rangeStart: Date
  rangeEnd: Date
}

function parseHHmm(value: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value)
  if (!match) return null
  const hh = Number(match[1])
  const mm = Number(match[2])
  if (hh > 23 || mm > 59) return null
  return hh * 60 + mm
}

function emptyPreview(now: Date, days: number, reason: string): BulkSchedulePreview {
  const rangeStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const rangeEnd = new Date(rangeStart)
  rangeEnd.setDate(rangeEnd.getDate() + Math.max(0, days))
  return { valid: false, reason, toCreate: [], skippedExisting: 0, skippedPast: 0, rangeStart, rangeEnd }
}

/**
 * Genera los inicios de sesiones de SLOT_DURATION_MINUTES a partir de una
 * semana tipo (días + rango + pausa opcional), en la zona horaria local del
 * dispositivo. Omite bloques en el pasado y los que traslapen con slots ya
 * publicados. Nunca genera sesiones a medias fuera del rango.
 */
export function previewBulkSchedule(
  input: BulkScheduleInput,
  existingSlots: AvailabilitySlot[],
  now: Date = new Date()
): BulkSchedulePreview {
  const rangeStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const rangeEnd = new Date(rangeStart)
  rangeEnd.setDate(rangeEnd.getDate() + input.days)

  if (input.weekdays.length === 0) {
    return emptyPreview(now, input.days, 'Selecciona al menos un día de la semana.')
  }
  if (!Number.isInteger(input.days) || input.days <= 0) {
    return emptyPreview(now, 0, 'Elige por cuántas semanas quieres publicar.')
  }

  const startMin = parseHHmm(input.startTime)
  const endMin = parseHHmm(input.endTime)
  if (startMin === null || endMin === null) {
    return emptyPreview(now, input.days, 'Ingresa una hora de inicio y de fin válidas.')
  }
  if (startMin >= endMin) {
    return emptyPreview(now, input.days, 'La hora de fin debe ser posterior a la hora de inicio.')
  }
  if (endMin - startMin < SLOT_DURATION_MINUTES) {
    return emptyPreview(now, input.days, `El rango debe permitir al menos una sesión de ${SLOT_DURATION_MINUTES} minutos.`)
  }

  let breakStartMin: number | null = null
  let breakEndMin: number | null = null
  if (input.breakEnabled) {
    breakStartMin = parseHHmm(input.breakStart)
    breakEndMin = parseHHmm(input.breakEnd)
    if (breakStartMin === null || breakEndMin === null || breakStartMin >= breakEndMin) {
      return emptyPreview(now, input.days, 'Revisa tu pausa: la hora de fin debe ser posterior a la de inicio.')
    }
  }

  const selectedDays = new Set(input.weekdays)
  const existing = existingSlots.map((s) => ({
    start: new Date(s.slot_start),
    end: new Date(s.slot_end),
  }))

  const toCreate: Date[] = []
  let skippedExisting = 0
  let skippedPast = 0
  const slotMs = SLOT_DURATION_MINUTES * 60_000

  for (let offset = 0; offset < input.days; offset++) {
    const day = new Date(rangeStart)
    day.setDate(day.getDate() + offset)
    const isoWeekday = ((day.getDay() + 6) % 7) + 1
    if (!selectedDays.has(isoWeekday as Weekday)) continue

    for (let m = startMin; m + SLOT_DURATION_MINUTES <= endMin; m += SLOT_DURATION_MINUTES) {
      const slotEndMin = m + SLOT_DURATION_MINUTES
      if (
        breakStartMin !== null &&
        breakEndMin !== null &&
        m < breakEndMin &&
        breakStartMin < slotEndMin
      ) {
        continue
      }

      const start = new Date(day.getFullYear(), day.getMonth(), day.getDate(), Math.floor(m / 60), m % 60, 0, 0)
      if (start <= now) {
        skippedPast++
        continue
      }
      const end = new Date(start.getTime() + slotMs)
      if (existing.some((ex) => ex.start < end && start < ex.end)) {
        skippedExisting++
        continue
      }
      toCreate.push(start)
    }
  }

  if (toCreate.length === 0) {
    return {
      valid: false,
      reason: 'No hay horarios nuevos en ese rango: todos ya están publicados o quedaron en el pasado.',
      toCreate,
      skippedExisting,
      skippedPast,
      rangeStart,
      rangeEnd,
    }
  }

  return { valid: true, toCreate, skippedExisting, skippedPast, rangeStart, rangeEnd }
}

/** Etiqueta corta de los días seleccionados para el resumen dinámico. */
export function describeWeekdays(weekdays: Weekday[]): string {
  const set = new Set(weekdays)
  if (set.size === 7) return 'Todos los días'
  if (set.size === 5 && [1, 2, 3, 4, 5].every((d) => set.has(d as Weekday))) return 'Lunes a viernes'
  if (set.size === 6 && [1, 2, 3, 4, 5, 6].every((d) => set.has(d as Weekday))) return 'Lunes a sábado'
  const ordered = WEEKDAY_OPTIONS.filter((d) => set.has(d.value)).map((d) => d.label)
  return ordered.join(', ')
}
