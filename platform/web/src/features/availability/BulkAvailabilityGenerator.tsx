import { useMemo, useState } from 'react'
import { CalendarPlus, Globe, Sparkles } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cn } from '@/lib/utils'
import { SLOT_DURATION_MINUTES, type AvailabilitySlot } from './availabilityService'
import {
  describeWeekdays,
  previewBulkSchedule,
  WEEKDAY_OPTIONS,
  type Weekday,
} from './slotGenerator'

const HORIZON_OPTIONS = [
  { days: 7, label: '1 semana' },
  { days: 14, label: '2 semanas' },
  { days: 28, label: '4 semanas' },
]

const WEEKDAY_PRESETS: { label: string; days: Weekday[] }[] = [
  { label: 'Lun–Vie', days: [1, 2, 3, 4, 5] },
  { label: 'Lun–Sáb', days: [1, 2, 3, 4, 5, 6] },
  { label: 'Todos los días', days: [1, 2, 3, 4, 5, 6, 7] },
]

const TIME_PRESETS = [
  { label: 'Mañana · 9–14', start: '09:00', end: '14:00' },
  { label: 'Tarde · 16–20', start: '16:00', end: '20:00' },
  { label: 'Completo · 8–21', start: '08:00', end: '21:00' },
]

function sameDays(a: Weekday[], b: Weekday[]): boolean {
  return a.length === b.length && a.every((d, i) => d === b[i])
}

function formatDayMonth(date: Date): string {
  return date.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })
}

interface BulkAvailabilityGeneratorProps {
  existingSlots: AvailabilitySlot[]
  pending: boolean
  onGenerate: (starts: Date[]) => Promise<void>
}

export function BulkAvailabilityGenerator({
  existingSlots,
  pending,
  onGenerate,
}: BulkAvailabilityGeneratorProps) {
  const [weekdays, setWeekdays] = useState<Weekday[]>([1, 2, 3, 4, 5])
  const [startTime, setStartTime] = useState('09:00')
  const [endTime, setEndTime] = useState('18:00')
  const [breakEnabled, setBreakEnabled] = useState(false)
  const [breakStart, setBreakStart] = useState('14:00')
  const [breakEnd, setBreakEnd] = useState('15:00')
  const [days, setDays] = useState(14)

  const timeZone = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone, [])

  // Vista previa reactiva: se recalcula al instante con cada cambio.
  const preview = useMemo(
    () =>
      previewBulkSchedule(
        { weekdays, startTime, endTime, breakEnabled, breakStart, breakEnd, days },
        existingSlots
      ),
    [weekdays, startTime, endTime, breakEnabled, breakStart, breakEnd, days, existingSlots]
  )

  const toggleWeekday = (day: Weekday) => {
    setWeekdays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : ([...prev, day].sort((a, b) => a - b) as Weekday[])
    )
  }

  const inclusiveEnd = new Date(preview.rangeEnd.getTime() - 1)

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Sparkles size={18} className="text-primary" />
          Publicar varios horarios a la vez
        </CardTitle>
        <CardDescription>
          Define tu semana tipo y crea todas tus sesiones de {SLOT_DURATION_MINUTES} minutos en un solo paso.
          Después puedes quitar o agregar horarios sueltos en el calendario.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* 1. Días de la semana */}
        <fieldset>
          <legend className="text-sm font-medium text-text mb-2">1. ¿Qué días atiendes?</legend>
          <div className="flex flex-wrap gap-2 mb-3">
            {WEEKDAY_PRESETS.map((preset) => {
              const active = sameDays(weekdays, preset.days)
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setWeekdays(preset.days)}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-medium border transition-colors',
                    active
                      ? 'bg-primary-dark text-white border-primary-dark'
                      : 'bg-surface text-text-light border-border hover:border-primary hover:text-primary-dark'
                  )}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            {WEEKDAY_OPTIONS.map((day) => {
              const selected = weekdays.includes(day.value)
              return (
                <button
                  key={day.value}
                  type="button"
                  aria-pressed={selected}
                  aria-label={day.label}
                  title={day.label}
                  onClick={() => toggleWeekday(day.value)}
                  className={cn(
                    'w-9 h-9 sm:w-11 sm:h-11 rounded-full text-sm font-semibold border transition-colors',
                    selected
                      ? 'bg-primary-dark text-white border-primary-dark shadow-sm'
                      : 'bg-bg-alt text-text-light border-border hover:border-primary hover:text-primary-dark'
                  )}
                >
                  {day.short}
                </button>
              )
            })}
          </div>
        </fieldset>

        {/* 2. Rango horario y pausa */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-text">2. ¿En qué horario?</legend>
          <div className="flex flex-wrap gap-2">
            {TIME_PRESETS.map((preset) => {
              const active = startTime === preset.start && endTime === preset.end
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setStartTime(preset.start)
                    setEndTime(preset.end)
                  }}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-medium border transition-colors',
                    active
                      ? 'bg-primary-dark text-white border-primary-dark'
                      : 'bg-surface text-text-light border-border hover:border-primary hover:text-primary-dark'
                  )}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            <Input
              type="time"
              label="Hora de inicio"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
            <Input
              type="time"
              label="Fin de tu última sesión"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
          <p className="text-xs text-text-light">
            Si terminas a las 21:00, tu última sesión inicia a las 20:00 y concluye a las 21:00.
          </p>

          <label className="flex items-center gap-2 text-sm text-text cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              checked={breakEnabled}
              onChange={(e) => setBreakEnabled(e.target.checked)}
              className="w-4 h-4 accent-primary-dark"
            />
            Tengo una pausa (por ejemplo, para comer)
          </label>
          {breakEnabled && (
            <div className="grid grid-cols-2 gap-3 max-w-md">
              <Input
                type="time"
                label="Inicio de la pausa"
                value={breakStart}
                onChange={(e) => setBreakStart(e.target.value)}
              />
              <Input
                type="time"
                label="Fin de la pausa"
                value={breakEnd}
                onChange={(e) => setBreakEnd(e.target.value)}
              />
            </div>
          )}
        </fieldset>

        {/* 3. Horizonte */}
        <fieldset>
          <legend className="text-sm font-medium text-text mb-2">3. ¿Para cuánto tiempo?</legend>
          <div className="inline-flex p-1 bg-bg-alt rounded-full border border-border">
            {HORIZON_OPTIONS.map((opt) => (
              <button
                key={opt.days}
                type="button"
                aria-pressed={days === opt.days}
                onClick={() => setDays(opt.days)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                  days === opt.days
                    ? 'bg-surface text-primary-dark shadow-sm'
                    : 'text-text-light hover:text-text'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Vista previa dinámica */}
        <div
          aria-live="polite"
          className={cn(
            'rounded-sm border p-4 space-y-1.5',
            preview.valid ? 'bg-primary/5 border-primary/25' : 'bg-bg-alt border-border'
          )}
        >
          {preview.valid ? (
            <>
              <p className="font-semibold text-primary-dark">
                Se crearán {preview.toCreate.length}{' '}
                {preview.toCreate.length === 1 ? 'sesión nueva' : 'sesiones nuevas'} de{' '}
                {SLOT_DURATION_MINUTES} min
              </p>
              <p className="text-sm text-text">
                {describeWeekdays(weekdays)} · de {startTime} a {endTime}
                {breakEnabled ? ` (pausa de ${breakStart} a ${breakEnd})` : ''}
              </p>
              <p className="text-xs text-text-light">
                Del {formatDayMonth(preview.rangeStart)} al {formatDayMonth(inclusiveEnd)}
                {preview.skippedExisting > 0 &&
                  ` · ${preview.skippedExisting} ${preview.skippedExisting === 1 ? 'horario que ya publicaste se omitirá' : 'horarios que ya publicaste se omitirán'}`}
              </p>
            </>
          ) : (
            <p className="text-sm text-text-light">{preview.reason}</p>
          )}
          <p className="text-xs text-text-light flex items-start gap-1.5 pt-1">
            <Globe size={14} className="shrink-0 mt-0.5" />
            <span>
              Zona horaria de tu dispositivo: <strong>{timeZone}</strong>. Tú publicas en tu hora local;
              cada paciente verá el horario convertido a la hora de su ciudad.
            </span>
          </p>
        </div>

        <div className="flex justify-end">
          <Button
            type="button"
            className="w-full sm:w-auto gap-2"
            disabled={!preview.valid || pending}
            onClick={() => onGenerate(preview.toCreate)}
          >
            <CalendarPlus size={18} />
            {pending
              ? 'Publicando…'
              : preview.valid
                ? `Publicar ${preview.toCreate.length} ${preview.toCreate.length === 1 ? 'horario' : 'horarios'}`
                : 'Publicar horarios'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
