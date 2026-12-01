import { useEffect, useState } from 'react'
import { useAuth } from '@/features/auth/useAuth'
import {
  getMyProfile,
  updateProfile,
  updateProfessionalProfile,
  uploadAvatar,
  removeAvatar,
  VerificationStatus,
} from '@/features/profiles/profilesService'
import { AvatarUploader } from '@/features/profiles/AvatarUploader'
import { ChipMultiSelect } from '@/features/profiles/ChipMultiSelect'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import { AlertCircle, Check, Copy, Link2, Loader2, Share2, ShieldCheck } from 'lucide-react'
import { normalizeMxPhone } from '@/lib/phone'
import { buildProfileShareLink } from '@/lib/shareLink'

const TITLE_OPTIONS = [
  { value: '', label: 'Selecciona una opción' },
  { value: 'Lic.', label: 'Lic.' },
  { value: 'Psic.', label: 'Psic.' },
  { value: 'Mtro.', label: 'Mtro.' },
  { value: 'Mtra.', label: 'Mtra.' },
  { value: 'Dr.', label: 'Dr.' },
  { value: 'Dra.', label: 'Dra.' },
]

const SPECIALTY_OPTIONS = [
  'Tanatología',
  'Duelo',
  'Psicología clínica',
  'Ansiedad',
  'Depresión',
  'Trauma',
  'Terapia de pareja',
  'Terapia familiar',
  'Adicciones',
  'Psicología infantil y adolescentes',
  'EMDR',
  'Terapia cognitivo-conductual',
  'Acompañamiento en enfermedad terminal',
  'Cuidados paliativos',
]

const LANGUAGE_OPTIONS = ['Español', 'Inglés', 'Francés', 'Portugués', 'Italiano', 'Lengua de Señas Mexicana (LSM)']

const VERIFICATION_BADGES: Record<VerificationStatus, { variant: 'success' | 'warning' | 'error' | 'info'; label: string }> = {
  pending: { variant: 'warning', label: 'Pendiente de verificación' },
  in_review: { variant: 'info', label: 'En revisión' },
  verified: { variant: 'success', label: 'Verificado' },
  rejected: { variant: 'error', label: 'Verificación rechazada' },
}

type SaveStatus = 'idle' | 'saving' | 'success' | 'error'

export function ProfessionalProfile() {
  const { user } = useAuth()

  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [professionalTitle, setProfessionalTitle] = useState('')
  const [licenseNumber, setLicenseNumber] = useState('')
  const [university, setUniversity] = useState('')
  const [specialties, setSpecialties] = useState<string[]>([])
  const [approach, setApproach] = useState('')
  const [bio, setBio] = useState('')
  const [languages, setLanguages] = useState<string[]>([])
  const [yearsExperience, setYearsExperience] = useState('')
  const [education, setEducation] = useState('')
  const [sessionPrice, setSessionPrice] = useState('')
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>('pending')
  const [professionalProfileId, setProfessionalProfileId] = useState<string | null>(null)
  const [linkCopied, setLinkCopied] = useState(false)

  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const [saveMessage, setSaveMessage] = useState('')

  useEffect(() => {
    if (!user) return

    let mounted = true
    setIsLoading(true)

    getMyProfile(user.id)
      .then(({ profile, professionalProfile }) => {
        if (!mounted) return
        setFullName(profile.full_name || '')
        setEmail(profile.email || '')
        setPhone(profile.phone || '')
        setAvatarUrl(profile.avatar_url)
        if (professionalProfile) {
          setProfessionalProfileId(professionalProfile.id)
          setProfessionalTitle(professionalProfile.professional_title || '')
          setLicenseNumber(professionalProfile.license_number || '')
          setUniversity(professionalProfile.university || '')
          setSpecialties(professionalProfile.specialties || [])
          setApproach(professionalProfile.approach || '')
          setBio(professionalProfile.bio || '')
          setLanguages(professionalProfile.languages || [])
          setYearsExperience(
            professionalProfile.years_experience !== null ? String(professionalProfile.years_experience) : ''
          )
          setEducation(professionalProfile.education || '')
          setSessionPrice(
            professionalProfile.session_price !== null ? String(professionalProfile.session_price / 100) : ''
          )
          setVerificationStatus(professionalProfile.verification_status || 'pending')
        }
      })
      .catch((err) => {
        if (!mounted) return
        setLoadError(err instanceof Error ? err.message : 'No se pudo cargar tu perfil.')
      })
      .finally(() => {
        if (mounted) setIsLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [user])

  const handleAvatarUpload = async (file: File) => {
    if (!user) return
    const url = await uploadAvatar(user.id, file)
    setAvatarUrl(url)
  }

  const handleAvatarRemove = async () => {
    if (!user) return
    await removeAvatar(user.id, avatarUrl)
    setAvatarUrl(null)
  }

  const handleSave = async () => {
    if (!user) return
    setSaveStatus('saving')
    setSaveMessage('')

    const years = yearsExperience.trim() ? Number(yearsExperience) : null
    if (years !== null && (Number.isNaN(years) || years < 0)) {
      setSaveStatus('error')
      setSaveMessage('Los años de experiencia deben ser un número válido.')
      return
    }

    const price = sessionPrice.trim() ? Number(sessionPrice) : null
    if (price !== null && (!Number.isInteger(price) || price < 150 || price > 350)) {
      setSaveStatus('error')
      setSaveMessage('El precio por consulta debe ser un número entero entre $150 y $350 MXN.')
      return
    }

    try {
      const normalizedPhone = normalizeMxPhone(phone)
      if (phone.trim() !== '' && !normalizedPhone) {
        setSaveStatus('error')
        setSaveMessage('El teléfono no tiene un formato válido. Si estás en México usa 10 dígitos; si estás fuera, incluye el código de país con + (ej. +1 416 555 1234).')
        return
      }
      await updateProfile(user.id, {
        full_name: fullName.trim(),
        phone: normalizedPhone,
      })
      await updateProfessionalProfile(user.id, {
        full_name: fullName.trim(),
        professional_title: professionalTitle || null,
        license_number: licenseNumber.trim() || null,
        university: university.trim() || null,
        specialties,
        approach: approach.trim() || null,
        bio: bio.trim() || null,
        languages,
        years_experience: years,
        education: education.trim() || null,
        session_price: price !== null ? price * 100 : null,
      })
      setSaveStatus('success')
      setSaveMessage('Tus cambios se guardaron correctamente.')
    } catch (err) {
      setSaveStatus('error')
      setSaveMessage(err instanceof Error ? err.message : 'No se pudieron guardar los cambios.')
    }
  }

  if (isLoading) {
    return (
      <div className="section-calma">
        <div className="container-calma max-w-3xl space-y-6">
          <div className="h-10 w-64 rounded-sm bg-border/50 animate-pulse" />
          <div className="h-40 rounded-md bg-border/50 animate-pulse" />
          <div className="h-96 rounded-md bg-border/50 animate-pulse" />
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="section-calma">
        <div className="container-calma max-w-3xl">
          <Card>
            <CardContent className="p-6 flex items-center gap-3 text-error-dark">
              <AlertCircle size={20} />
              <p>{loadError}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const badge = VERIFICATION_BADGES[verificationStatus]
  const shareLink = professionalProfileId ? buildProfileShareLink(professionalProfileId) : ''

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2500)
    } catch {
      // Portapapeles no disponible (permisos): el input es seleccionable manualmente.
    }
  }

  // Compartir nativo del dispositivo (WhatsApp, Facebook, correo, etc.) —
  // disponible sobre todo en móvil/PWA; en escritorio puede no existir.
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
  const handleShareLink = async () => {
    try {
      await navigator.share({
        title: 'Mi perfil en SOMOS CALMA',
        text: 'Agenda tu sesión conmigo en SOMOS CALMA',
        url: shareLink,
      })
    } catch {
      // El usuario canceló el menú de compartir: sin acción.
    }
  }

  return (
    <div className="section-calma">
      <div className="container-calma max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Mi perfil profesional</h1>
          <p className="text-text-light">Gestiona tu información pública y credenciales.</p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <AvatarUploader avatarUrl={avatarUrl} fullName={fullName} onUpload={handleAvatarUpload} onRemove={handleAvatarRemove} />
              <div className="text-center md:text-left">
                <h2 className="text-xl font-bold text-text">
                  {professionalTitle ? `${professionalTitle} ` : ''}
                  {fullName || 'Tu nombre'}
                </h2>
                <p className="text-text-light">{specialties[0] || 'Profesional de la salud mental'}</p>
                <div className="mt-2">
                  <Badge variant={badge.variant}>
                    <ShieldCheck size={12} className="mr-1" />
                    {badge.label}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {verificationStatus === 'verified' && shareLink && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link2 size={20} className="text-primary-dark" />
                Comparte tu perfil
              </CardTitle>
              <CardDescription>
                Envía esta liga a tus pacientes: al abrirla verán tu perfil público (foto, precios,
                reseñas) con un botón para agendar directamente contigo.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  readOnly
                  value={shareLink}
                  onFocus={(e) => e.target.select()}
                  className="flex-1 text-sm"
                  aria-label="Liga de tu perfil para compartir"
                />
                <div className="flex gap-2 shrink-0">
                  {canNativeShare && (
                    <Button type="button" onClick={handleShareLink} className="flex-1 sm:flex-none">
                      <Share2 size={16} className="mr-2" />
                      Compartir liga
                    </Button>
                  )}
                  <Button type="button" variant="outline" onClick={handleCopyLink} className="flex-1 sm:flex-none">
                    {linkCopied ? <Check size={16} className="mr-2" /> : <Copy size={16} className="mr-2" />}
                    {linkCopied ? '¡Copiada!' : 'Copiar liga'}
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted mt-3">
                Compártela por WhatsApp, Facebook o donde prefieras: quien la abra verá tu perfil
                y podrá agendar contigo. Para aparecer disponible necesitas mantener horarios
                publicados en "Disponibilidad".
              </p>
            </CardContent>
          </Card>
        )}

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Información profesional</CardTitle>
            <CardDescription>Actualiza tus datos y especialidades.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input label="Nombre completo" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              <div>
                <Input label="Correo electrónico" value={email} disabled className="bg-bg-alt" />
                <p className="text-xs text-muted mt-1">El correo no se puede modificar.</p>
              </div>
              <Input
                label="Teléfono"
                placeholder="477 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Select
                label="Título profesional"
                options={TITLE_OPTIONS}
                value={professionalTitle}
                onChange={(e) => setProfessionalTitle(e.target.value)}
              />
              <div>
                <Input
                  label="Cédula profesional"
                  placeholder="12345678"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                />
                <p className="text-xs text-muted mt-1">
                  Tu cédula se valida en la página de Verificación.
                </p>
              </div>
              <Input
                label="Universidad"
                placeholder="Ej. Universidad de Guanajuato"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
              />
            </div>

            <ChipMultiSelect label="Especialidades" options={SPECIALTY_OPTIONS} values={specialties} onChange={setSpecialties} />

            <Input
              label="Enfoque terapéutico"
              placeholder="Ej. Humanista, cognitivo-conductual, tanatológico"
              value={approach}
              onChange={(e) => setApproach(e.target.value)}
            />

            <Textarea
              label="Biografía"
              rows={4}
              placeholder="Cuéntales a los pacientes quién eres y cómo trabajas."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />

            <Textarea
              label="Formación académica"
              rows={3}
              placeholder="Ej. Maestría en Psicología Clínica — Universidad La Salle; Especialidad en Tanatología — Instituto…"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
            />

            <ChipMultiSelect label="Idiomas" options={LANGUAGE_OPTIONS} values={languages} onChange={setLanguages} />

            <Input
              label="Años de experiencia"
              type="number"
              min={0}
              placeholder="Ej. 10"
              value={yearsExperience}
              onChange={(e) => setYearsExperience(e.target.value)}
            />
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Precio por consulta</CardTitle>
            <CardDescription>
              Define cuánto cobras por cada sesión de 60 minutos. Los pacientes lo verán en tu
              perfil público y al agendar contigo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-w-xs">
              <Input
                label="Precio por sesión (MXN)"
                type="number"
                min={150}
                max={350}
                step={1}
                placeholder="Ej. 250"
                value={sessionPrice}
                onChange={(e) => setSessionPrice(e.target.value)}
              />
              <p className="text-xs text-muted mt-1">
                Rango permitido: $150 – $350 MXN. Durante la Beta la plataforma no cobra
                comisiones: recibes el pago completo directamente del paciente. El cobro y la
                forma de pago los acuerdan entre ustedes.
              </p>
            </div>
          </CardContent>
        </Card>

        {saveMessage && (
          <Alert variant={saveStatus === 'success' ? 'success' : 'error'} className="mb-4">
            {saveMessage}
          </Alert>
        )}

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saveStatus === 'saving' || !fullName.trim()}>
            {saveStatus === 'saving' && <Loader2 size={18} className="animate-spin" />}
            {saveStatus === 'saving' ? 'Guardando...' : 'Guardar cambios'}
          </Button>
        </div>
      </div>
    </div>
  )
}
