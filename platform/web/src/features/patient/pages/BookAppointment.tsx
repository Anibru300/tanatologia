import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Skeleton, SkeletonCards } from '@/components/ui/Skeleton'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Stepper } from '@/components/ui/Stepper'
import { Calendar, Clock, Video, Check, User, ArrowLeft, ArrowRight, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { useAuth } from '@/features/auth/useAuth'
import {
  getProfessionalProfiles,
  getPatientProfileId,
  createAppointment,
  type ProfessionalProfile,
  type SessionType,
} from '@/features/appointments/appointmentsService'
import {
  getAvailableSlotsForProfessional,
  SLOT_DURATION_MINUTES,
  type AvailabilitySlot,
} from '@/features/availability/availabilityService'
import { sendEmail } from '@/lib/email'
import { BOOKING_LINK_PARAM } from '@/lib/shareLink'
import { brandedEmail, emailDetailRow, emailDetailsTable } from '@/lib/emailTemplate'
import { formatMXN } from '@/lib/format'

const BOOKING_WINDOW_DAYS = 60

const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] // semana inicia en lunes

const services = [
  {
    id: 'single' as SessionType,
    name: 'Consulta aislada',
    duration: '60 min',
    description: 'Una sesión para hablar de lo que necesites sin compromiso de continuidad.',
  },
  {
    id: 'program_4' as SessionType,
    name: 'Programa Salud Mental',
    duration: '4 sesiones',
    description: 'Espacio guiado para ansiedad, estrés o rutinas de autocuidado.',
  },
  {
    id: 'program_6' as SessionType,
    name: 'Acompañamiento por duelo',
    duration: '6 sesiones',
    description: 'Acompañamiento especializado para atravesar una pérdida.',
  },
]

const steps = [
  { label: 'Servicio', description: 'Elige tu acompañamiento' },
  { label: 'Terapeuta', description: 'Quién te acompañará' },
  { label: 'Horario', description: 'Fecha y hora' },
  { label: 'Confirmar', description: 'Revisa y agenda' },
]

function dateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function slotTimeHHmm(iso: string): string {
  const date = new Date(iso)
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

export function BookAppointment() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()

  // Terapeuta (y plan) preseleccionados desde el chat/directorio (state de navegación)
  // o desde la liga compartida por el profesional (?profesional=<id> en la URL).
  const [searchParams] = useSearchParams()
  const navState = location.state as { therapistId?: string; sessionType?: string } | null
  const preselectedTherapistId = navState?.therapistId || searchParams.get(BOOKING_LINK_PARAM) || null
  const preselectedSessionType: SessionType | null =
    navState?.sessionType === 'program_4' || navState?.sessionType === 'program_6'
      ? navState.sessionType
      : null

  const [step, setStep] = useState(() => (preselectedTherapistId && preselectedSessionType ? 2 : 0))
  const [selectedService, setSelectedService] = useState<SessionType>(preselectedSessionType ?? 'single')
  const [selectedTherapist, setSelectedTherapist] = useState<string | null>(preselectedTherapistId)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [emailWarning, setEmailWarning] = useState(false)

  const [therapists, setTherapists] = useState<ProfessionalProfile[]>([])
  const [loadingTherapists, setLoadingTherapists] = useState(true)
  const [therapistsError, setTherapistsError] = useState('')
  const [preselectedUnavailable, setPreselectedUnavailable] = useState(false)

  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const [freeSlots, setFreeSlots] = useState<AvailabilitySlot[] | null>(null)
  const [slotsError, setSlotsError] = useState('')
  const [loadingSlots, setLoadingSlots] = useState(false)

  const today = new Date()
  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  )

  const selectedServiceData = services.find((s) => s.id === selectedService)!
  const selectedTherapistData = therapists.find((t) => t.id === selectedTherapist)

  useEffect(() => {
    getProfessionalProfiles()
      .then((data) => {
        setTherapists(data)
        setLoadingTherapists(false)
        // Liga compartida con profesional sin agenda visible (sin horarios,
        // no verificado u oculto): avisar y dejar elegir otro terapeuta.
        if (preselectedTherapistId && !data.some((t) => t.id === preselectedTherapistId)) {
          setSelectedTherapist(null)
          setPreselectedUnavailable(true)
          setStep(0)
        }
      })
      .catch((err) => {
        setTherapistsError(err instanceof Error ? err.message : 'Error cargando terapeutas')
        setLoadingTherapists(false)
      })
  }, [preselectedTherapistId])

  // Cargar los horarios libres del terapeuta seleccionado (próximos 60 días).
  useEffect(() => {
    setSelectedDate('')
    setSelectedTime('')
    setSlotsError('')

    if (!selectedTherapist) {
      setFreeSlots(null)
      return
    }

    const from = new Date()
    const to = new Date()
    to.setDate(to.getDate() + BOOKING_WINDOW_DAYS)

    let cancelled = false
    setLoadingSlots(true)
    getAvailableSlotsForProfessional(selectedTherapist, from, to)
      .then((data) => {
        if (!cancelled) setFreeSlots(data)
      })
      .catch((err) => {
        if (!cancelled) {
          setFreeSlots([])
          setSlotsError(
            err instanceof Error ? err.message : 'Error cargando la disponibilidad del profesional'
          )
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false)
      })
    return () => {
      cancelled = true
    }
  }, [selectedTherapist])

  // Slots libres agrupados por fecha local 'YYYY-MM-DD'.
  const slotsByDate = useMemo(() => {
    const map = new Map<string, AvailabilitySlot[]>()
    for (const slot of freeSlots || []) {
      const key = dateKey(new Date(slot.slot_start))
      const list = map.get(key) || []
      list.push(slot)
      map.set(key, list)
    }
    return map
  }, [freeSlots])

  const daySlots = selectedDate ? slotsByDate.get(selectedDate) || [] : []

  // Cuadrícula del mes visible (semana inicia en lunes).
  const monthCells: (Date | null)[] = useMemo(() => {
    const first = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1)
    const offset = (first.getDay() + 6) % 7
    const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate()
    const cells: (Date | null)[] = []
    for (let i = 0; i < offset; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d))
    }
    return cells
  }, [viewMonth])

  // '2026-08-03' -> 'lunes, 3 de agosto de 2026'
  const formatDateLong = (isoDate: string) => {
    const [y, m, d] = isoDate.split('-').map(Number)
    return new Date(y, m - 1, d).toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const canContinue = () => {
    if (step === 0) return true
    if (step === 1) return selectedTherapist !== null
    if (step === 2) return selectedDate && selectedTime
    return true
  }

  // Si el terapeuta ya viene elegido (directorio/chat), se salta el paso 1.
  // Con terapeuta + plan preseleccionados el componente arranca en el paso 2.
  const goNext = () => {
    if (step === 0 && preselectedTherapistId && selectedTherapist) {
      setStep(2)
      return
    }
    setStep((s) => Math.min(steps.length - 1, s + 1))
  }

  const goBack = () => {
    if (step === 2 && preselectedTherapistId) {
      setStep(0)
      return
    }
    setStep((s) => Math.max(0, s - 1))
  }

  const handleConfirm = async () => {
    if (!selectedTherapistData || !selectedDate || !selectedTime || !user) return

    setSubmitting(true)
    setSubmitError('')

    try {
      const patientProfileId = await getPatientProfileId(user.id)
      if (!patientProfileId) {
        throw new Error('No se encontró tu perfil de paciente. Contacta soporte.')
      }

      // Construir la fecha/hora en la zona horaria local del usuario
      // y enviarla como timestamptz (ISO con zona horaria).
      const [year, month, day] = selectedDate.split('-').map(Number)
      const [hours, minutes] = selectedTime.split(':').map(Number)
      const scheduledAt = new Date(year, month - 1, day, hours, minutes, 0, 0).toISOString()

      const appointment = await createAppointment({
        patient_profile_id: patientProfileId,
        professional_profile_id: selectedTherapistData.id,
        scheduled_at: scheduledAt,
        duration_minutes: SLOT_DURATION_MINUTES,
        session_type: selectedService,
        serviceName: selectedServiceData.name,
      })

      // Enviar correo de confirmación al paciente
      try {
        await sendEmail({
          to: user.email,
          subject: 'Tu cita en SOMOS-CALMA ha sido confirmada',
          html: brandedEmail({
            title: 'Cita confirmada',
            greeting: `Hola ${user.fullName},`,
            bodyHtml: `
              <p style="margin:0;color:#555;font-size:15px;line-height:1.6;">
                Tu cita con <strong>${selectedTherapistData.full_name}</strong> ha sido confirmada. Estos son los detalles:
              </p>
              ${emailDetailsTable([
                emailDetailRow('Servicio', selectedServiceData.name),
                emailDetailRow('Fecha', formatDateLong(selectedDate)),
                emailDetailRow('Hora', `${selectedTime} hrs (horario local)`),
              ])}
              <p style="margin:0;color:#555;font-size:14px;line-height:1.6;">
                El día de tu cita, entra a la sala de videollamada desde el siguiente botón:
              </p>
            `,
            ctaText: 'Entrar a la sala de videollamada',
            ctaUrl: `https://somos-calma.com/app/#/paciente/sala/${appointment.id}`,
            note: 'Te recomendamos conectarte 5 minutos antes, en un lugar tranquilo y privado.',
          }),
          type: 'appointment_confirmation',
        })
      } catch (emailErr) {
        // La cita ya quedó agendada; el correo es secundario, pero el paciente
        // debe saber si no se envió (no solo en consola).
        console.error('Error enviando correo de confirmación:', emailErr)
        setEmailWarning(true)
      }

      setConfirmed(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Error al crear la cita')
    } finally {
      setSubmitting(false)
    }
  }

  if (confirmed) {
    return (
      <div className="section-calma">
        <div className="container-calma max-w-2xl">
          <Card className="text-center">
            <CardContent className="p-12">
              <div className="w-20 h-20 mx-auto rounded-full bg-success/10 flex items-center justify-center mb-6">
                <Check size={40} className="text-success-dark" />
              </div>
              <h2 className="text-2xl font-bold text-text mb-2">¡Cita confirmada!</h2>
              <p className="text-text-light mb-6">
                Te enviamos un correo con los detalles. Recuerda que puedes ingresar a tu portal para verla.
              </p>
              {emailWarning && (
                <Alert variant="warning" className="p-3 rounded-sm mb-6 text-left max-w-md mx-auto">
                  Tu cita quedó agendada, pero no pudimos enviarte el correo de confirmación. Todos los
                  detalles están disponibles en "Mis citas".
                </Alert>
              )}
              <div className="bg-bg-alt rounded-md p-6 text-left space-y-3 max-w-md mx-auto mb-6">
                <p className="text-text"><strong>Servicio:</strong> {selectedServiceData.name}</p>
                <p className="text-text"><strong>Terapeuta:</strong> {selectedTherapistData?.full_name}</p>
                <p className="text-text"><strong>Fecha:</strong> {formatDateLong(selectedDate)}</p>
                <p className="text-text"><strong>Hora:</strong> {selectedTime} hrs</p>
              </div>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Button onClick={() => navigate('/paciente/citas')}>
                  Ver mis citas
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setConfirmed(false)
                    setSelectedDate('')
                    setSelectedTime('')
                    setStep(selectedTherapist ? 2 : 0)
                  }}
                >
                  Agendar otra cita
                </Button>
              </div>
              <p className="text-xs text-text-light mt-6">
                Puedes cancelar con al menos 24 horas de anticipación desde "Mis citas".
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="section-calma">
      <div className="container-calma max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-text mb-2">Agendar cita</h1>
          <p className="text-text-light">En pocos pasos programa tu acompañamiento.</p>
        </div>

        <div className="mb-10">
          <Stepper steps={steps} currentStep={step} />
        </div>

        {preselectedUnavailable && (
          <Alert variant="info" className="p-4 rounded-sm mb-6">
            El profesionista de esta liga no tiene horarios disponibles por ahora. Puedes elegir a
            otro terapeuta del listado o intentar más tarde.
          </Alert>
        )}

        {step === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>¿Qué tipo de acompañamiento necesitas?</CardTitle>
              <CardDescription>Selecciona la opción que mejor se ajuste a ti.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`w-full text-left p-5 rounded-md border-2 transition-all ${
                    selectedService === service.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border bg-surface hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-text text-lg">{service.name}</h3>
                      <p className="text-sm text-text-light mt-1">{service.description}</p>
                      <p className="text-sm text-text-light mt-2 flex items-center gap-2">
                        <Clock size={14} />
                        {service.duration}
                      </p>
                    </div>
                    <span className="text-right whitespace-nowrap">
                      <span className="block text-sm font-semibold text-primary-dark">$150–$350 MXN</span>
                      <span className="text-xs text-text-light">por sesión, según tu terapeuta</span>
                    </span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Elige a tu terapeuta</CardTitle>
              <CardDescription>Profesionales certificados disponibles para ti.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loadingTherapists && <SkeletonCards count={2} />}
              {therapistsError && <Alert variant="error">{therapistsError}</Alert>}
              {!loadingTherapists && therapists.map((therapist) => (
                <button
                  key={therapist.id}
                  onClick={() => setSelectedTherapist(therapist.id)}
                  className={`w-full text-left p-4 rounded-md border-2 transition-all flex items-center gap-4 ${
                    selectedTherapist === therapist.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border bg-surface hover:border-primary/50'
                  }`}
                >
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary-dark font-bold text-lg shrink-0">
                    {therapist.full_name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-text">{therapist.full_name}</h3>
                    <p className="text-sm text-text-light">{therapist.specialties.slice(0, 2).join(', ')}</p>
                    <div className="flex items-center gap-1 mt-1 text-success-dark">
                      <CheckCircle size={14} />
                      <span className="text-sm font-medium">Perfil verificado</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-bold text-primary-dark">
                      {therapist.session_price !== null ? formatMXN(therapist.session_price) : 'Precio por definir'}
                    </span>
                    <span className="text-xs text-text-light">por sesión de 60 min</span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Selecciona fecha y hora</CardTitle>
              <CardDescription>
                {selectedTherapistData
                  ? `Horarios disponibles de ${selectedTherapistData.full_name}.`
                  : 'Elige el momento que mejor te funcione.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {slotsError && <Alert variant="error">{slotsError}</Alert>}
              {loadingSlots && <Skeleton className="h-10 w-full" />}
              {!loadingSlots && !slotsError && freeSlots !== null && freeSlots.length === 0 && (
                <div className="p-4 rounded-sm bg-bg-alt text-text-light text-sm">
                  Este profesional no tiene horarios disponibles en los próximos {BOOKING_WINDOW_DAYS} días.
                </div>
              )}

              {!loadingSlots && !slotsError && freeSlots !== null && freeSlots.length > 0 && (
                <>
                  {/* Mini calendario: solo se habilitan días con horarios libres */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <LabelWithIcon
                        icon={Calendar}
                        text={viewMonth.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}
                      />
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
                          }
                          disabled={
                            viewMonth.getFullYear() === today.getFullYear() &&
                            viewMonth.getMonth() === today.getMonth()
                          }
                          aria-label="Mes anterior"
                        >
                          <ChevronLeft size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
                          }
                          aria-label="Mes siguiente"
                        >
                          <ChevronRight size={18} />
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-text-light mb-2">
                      {WEEKDAYS.map((d, i) => (
                        <div key={i} className="py-1">{d}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {monthCells.map((date, i) => {
                        if (!date) return <div key={`empty-${i}`} />
                        const key = dateKey(date)
                        const hasSlots = slotsByDate.has(key)
                        const isSelected = key === selectedDate
                        return (
                          <button
                            key={key}
                            disabled={!hasSlots}
                            aria-disabled={!hasSlots}
                            aria-label={hasSlots ? `Elegir ${date.toLocaleDateString('es-MX', { day: 'numeric', month: 'long' })}` : undefined}
                            onClick={() => {
                              setSelectedDate(key)
                              setSelectedTime('')
                            }}
                            className={`aspect-square rounded-sm text-sm font-medium transition-colors ${
                              isSelected
                                ? 'bg-primary-dark text-white'
                                : hasSlots
                                  ? 'bg-primary/10 text-primary-dark hover:bg-primary/20'
                                  : 'text-text-light/40 cursor-not-allowed'
                            }`}
                          >
                            {date.getDate()}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Horarios del día elegido */}
                  <div>
                    <LabelWithIcon icon={Clock} text="Horario disponible" />
                    {!selectedDate && (
                      <p className="text-sm text-text-light">Primero selecciona una fecha.</p>
                    )}
                    {selectedDate && (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {daySlots.map((slot) => {
                          const time = slotTimeHHmm(slot.slot_start)
                          return (
                            <button
                              key={slot.id}
                              onClick={() => setSelectedTime(time)}
                              className={`px-4 py-3 rounded-sm border text-sm font-medium transition-colors ${
                                selectedTime === time
                                  ? 'bg-primary-dark text-white border-primary'
                                  : 'border-border text-text hover:border-primary bg-surface'
                              }`}
                            >
                              {time}
                            </button>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-text-light">
                    Todos los horarios se muestran en tu hora local ({Intl.DateTimeFormat().resolvedOptions().timeZone}).
                  </p>

                  {preselectedTherapistId && (
                    <button
                      onClick={() => setStep(1)}
                      className="text-sm text-primary-dark hover:underline"
                    >
                      ¿Prefieres otro terapeuta? Cambiar selección
                    </button>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Confirma tu cita</CardTitle>
              <CardDescription>Revisa los detalles antes de agendar.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-bg-alt rounded-md p-6 space-y-4">
                <SummaryRow icon={Check} label="Servicio" value={selectedServiceData.name} />
                <SummaryRow icon={User} label="Terapeuta" value={selectedTherapistData?.full_name || ''} />
                <SummaryRow icon={Calendar} label="Fecha" value={selectedDate ? formatDateLong(selectedDate) : ''} />
                <SummaryRow icon={Clock} label="Hora" value={selectedTime ? `${selectedTime} hrs` : ''} />
                <SummaryRow icon={Video} label="Modalidad" value="Videollamada privada" />
              </div>
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-sm">
                <span className="text-text">Costo de la sesión (60 min)</span>
                <span className="text-xl font-bold text-primary-dark">
                  {selectedTherapistData?.session_price != null
                    ? formatMXN(selectedTherapistData.session_price)
                    : 'Por definir con tu terapeuta'}
                </span>
              </div>
              <Alert variant="info">
                El pago se realiza directamente entre tú y tu profesional, fuera de la plataforma.
                Somos Calma no cobra ningún cargo por agendar.
              </Alert>
              {submitError && <Alert variant="error">{submitError}</Alert>}
            </CardContent>
          </Card>
        )}

        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            onClick={goBack}
            disabled={step === 0}
            className="gap-2"
          >
            <ArrowLeft size={18} />
            Atrás
          </Button>

          {step < steps.length - 1 ? (
            <div className="text-right">
              <Button
                onClick={goNext}
                disabled={!canContinue()}
                className="gap-2"
              >
                Continuar
                <ArrowRight size={18} />
              </Button>
              {!canContinue() && (
                <p className="text-xs text-text-light mt-2">
                  {step === 1 ? 'Elige un terapeuta para continuar.' : 'Selecciona fecha y horario para continuar.'}
                </p>
              )}
            </div>
          ) : (
            <Button onClick={handleConfirm} disabled={submitting} className="gap-2">
              <Check size={18} />
              {submitting ? 'Creando cita...' : 'Confirmar cita'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

function LabelWithIcon({ icon: Icon, text }: { icon: typeof Calendar; text: string }) {
  return (
    <p className="flex items-center gap-2 text-sm font-medium text-text mb-2 capitalize">
      <Icon size={16} className="text-primary-dark" aria-hidden />
      {text}
    </p>
  )
}

function SummaryRow({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="text-primary shrink-0" size={20} />
      <div>
        <p className="text-xs text-text-light">{label}</p>
        <p className="text-text font-medium">{value}</p>
      </div>
    </div>
  )
}
