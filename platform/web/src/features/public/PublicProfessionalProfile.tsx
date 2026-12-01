import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { StarRating } from '@/features/reviews/StarRating'
import {
  getPublicProfessionalProfile,
  type PublicProfessionalProfile as PublicProfile,
} from '@/features/professional/publicProfileService'
import { formatMXNCompact } from '@/lib/format'
import {
  Briefcase,
  Calendar,
  Check,
  GraduationCap,
  HeartHandshake,
  Languages,
  Quote,
  Share2,
  ShieldCheck,
  User,
  UserX,
  Video,
  Wallet,
  X,
  ZoomIn,
} from 'lucide-react'

/**
 * Página PÚBLICA (sin login) del perfil de un profesional verificado.
 * Es el destino de la liga compartible (Mi perfil → "Comparte tu perfil"):
 * https://somos-calma.com/app/#/psicologo/<id>
 * El botón "Agendar" lleva al booking preseleccionado; si el visitante no
 * tiene sesión, el flujo de login/registro lo regresa aquí (param ?next=).
 */

function initials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p.charAt(0).toUpperCase())
      .join('') || '?'
  )
}

function SectionTitle({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
        <Icon size={17} className="text-primary-dark" />
      </div>
      <h2 className="font-semibold text-text text-lg">{children}</h2>
    </div>
  )
}

export function PublicProfessionalProfile() {
  const { professionalId } = useParams<{ professionalId: string }>()
  const navigate = useNavigate()

  const [profile, setProfile] = useState<PublicProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [photoOpen, setPhotoOpen] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)
  const [bioExpanded, setBioExpanded] = useState(false)

  // Lightbox: cerrar con Escape y bloquear el scroll del fondo mientras está abierto.
  useEffect(() => {
    if (!photoOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhotoOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [photoOpen])

  useEffect(() => {
    if (!professionalId) {
      setIsLoading(false)
      return
    }
    let cancelled = false
    getPublicProfessionalProfile(professionalId)
      .then((data) => {
        if (cancelled) return
        setProfile(data)
        setIsLoading(false)
        if (data) {
          document.title = `${data.professional_title ? `${data.professional_title} ` : ''}${data.full_name} — SOMOS CALMA`
        }
      })
      .catch((err) => {
        if (cancelled) return
        setLoadError(err instanceof Error ? err.message : 'No se pudo cargar el perfil')
        setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [professionalId])

  if (isLoading) {
    return (
      <div>
        <div className="bg-gradient-to-br from-primary-dark to-primary-darker">
          <div className="container-calma max-w-2xl pt-12 pb-24 flex flex-col items-center gap-4">
            <Skeleton className="w-28 h-28 rounded-full" />
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-4 w-36" />
          </div>
        </div>
        <div className="container-calma max-w-2xl -mt-14 space-y-6">
          <Skeleton className="h-40 rounded-md" />
          <Skeleton className="h-56 rounded-md" />
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="section-calma">
        <div className="container-calma max-w-2xl">
          <Alert variant="error" className="p-4 rounded-sm">
            No pudimos cargar este perfil. Intenta de nuevo más tarde.
          </Alert>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="section-calma">
        <div className="container-calma max-w-md">
          <Card className="text-center">
            <CardContent className="p-10">
              <div className="w-16 h-16 mx-auto rounded-full bg-bg-alt flex items-center justify-center mb-4">
                <UserX size={28} className="text-text-light" />
              </div>
              <h1 className="text-xl font-bold text-text mb-2">Este perfil no está disponible</h1>
              <p className="text-text-light text-sm mb-6">
                Es posible que el enlace esté incompleto o que el profesionista ya no aparezca en el
                directorio.
              </p>
              <Button onClick={() => navigate('/login')}>Ir a SOMOS CALMA</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const displayName = `${profile.professional_title ? `${profile.professional_title} ` : ''}${profile.full_name}`
  const firstName = profile.full_name.split(' ')[0]

  const handleBook = () => {
    navigate(`/paciente/agendar?profesional=${profile.id}`)
  }

  // Compartir el perfil (menú nativo del dispositivo; en escritorio sin
  // soporte, copia la liga al portapapeles).
  const handleShare = async () => {
    const url = window.location.href
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${displayName} — SOMOS CALMA`,
          text: `Agenda tu sesión con ${firstName} en SOMOS CALMA`,
          url,
        })
      } catch {
        // El usuario canceló el menú de compartir: sin acción.
      }
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2000)
    } catch {
      // Portapapeles no disponible: sin acción.
    }
  }

  const bioIsLong = (profile.bio?.length ?? 0) > 280

  return (
    <div className="bg-bg">
      {/* ===== HERO con fondo degradado de marca ===== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary-dark to-primary-darker">
        {/* círculos decorativos */}
        <div aria-hidden className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10" />
        <div aria-hidden className="absolute -bottom-32 -left-20 w-64 h-64 rounded-full bg-white/5" />
        <div aria-hidden className="absolute top-12 left-[12%] w-20 h-20 rounded-full bg-white/5" />

        <div className="relative container-calma max-w-2xl pt-12 pb-24 text-center animate-fade-in">
          {/* Compartir perfil (menú nativo o copiar liga) */}
          <button
            type="button"
            onClick={handleShare}
            className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/25 transition-colors"
            aria-label="Compartir este perfil"
          >
            {linkCopied ? <Check size={13} /> : <Share2 size={13} />}
            {linkCopied ? '¡Liga copiada!' : 'Compartir'}
          </button>

          {/* Foto: clic para verla en grande */}
          <button
            type="button"
            onClick={() => profile.avatar_url && setPhotoOpen(true)}
            className={`relative inline-block rounded-full p-1.5 bg-white/20 shadow-xl transition-transform ${profile.avatar_url ? 'cursor-zoom-in hover:scale-[1.03]' : 'cursor-default'}`}
            aria-label={profile.avatar_url ? `Ver foto de ${displayName} en grande` : undefined}
          >
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={displayName}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover ring-2 ring-white/60"
              />
            ) : (
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-white/90 ring-2 ring-white/60 flex items-center justify-center text-4xl font-bold text-primary-dark">
                {initials(profile.full_name)}
              </div>
            )}
            {profile.avatar_url && (
              <span className="absolute bottom-2 right-2 w-9 h-9 rounded-full bg-white text-primary-dark flex items-center justify-center shadow-md">
                <ZoomIn size={16} />
              </span>
            )}
          </button>

          <h1 className="text-white text-2xl sm:text-3xl font-bold mt-4 drop-shadow-sm">
            {displayName}
          </h1>
          {profile.specialties[0] && (
            <p className="text-white/85 mt-1">{profile.specialties[0]}</p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-medium text-white">
              <ShieldCheck size={13} />
              Profesionista verificado
            </span>
            {profile.license_number && (
              <span className="inline-flex items-center rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-medium text-white">
                Céd. Prof. {profile.license_number}
              </span>
            )}
            {profile.years_experience !== null && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-medium text-white">
                <Briefcase size={13} />
                {profile.years_experience} años de experiencia
              </span>
            )}
          </div>

          {profile.rating > 0 && (
            <div className="flex items-center justify-center gap-2 mt-3">
              <StarRating value={Math.round(profile.rating)} size={16} />
              <span className="text-white font-semibold">{profile.rating.toFixed(1)}</span>
              {profile.rating_count > 0 && (
                <span className="text-white/70 text-xs">
                  · {profile.rating_count} reseña{profile.rating_count !== 1 ? 's' : ''}
                </span>
              )}
            </div>
          )}

          {profile.specialties.length > 1 && (
            <div className="flex flex-wrap justify-center gap-1.5 mt-4">
              {profile.specialties.slice(1).map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs text-white/90"
                >
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ===== CONTENIDO (se monta sobre el hero) ===== */}
      <div className="container-calma max-w-2xl -mt-14 relative z-10 pb-36 md:pb-12">
        {/* Precios: los programas se calculan del precio por sesión del
            profesional (las columnas program_*_price tienen defaults viejos
            que el profesional no edita y no cuadran con su precio real). */}
        {profile.session_price !== null && (
          <Card className="mb-6 shadow-md animate-fade-up">
            <CardContent className="p-6">
              <SectionTitle icon={Wallet}>Precios</SectionTitle>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <div className="rounded-md bg-bg-alt/70 border border-border p-3 sm:p-4 text-center">
                  <p className="text-xs text-text-light mb-1.5">Sesión individual</p>
                  <p className="text-lg sm:text-2xl font-bold text-primary-dark leading-tight">
                    {formatMXNCompact(profile.session_price)}
                  </p>
                  <p className="text-[11px] text-muted mt-1.5">60 min</p>
                </div>
                <div className="rounded-md bg-bg-alt/70 border border-border p-3 sm:p-4 text-center">
                  <p className="text-xs text-text-light mb-1.5">Programa de 4</p>
                  <p className="text-lg sm:text-2xl font-bold text-primary-dark leading-tight">
                    {formatMXNCompact(profile.session_price * 4)}
                  </p>
                  <p className="text-[11px] text-muted mt-1.5">
                    {formatMXNCompact(profile.session_price)} por sesión
                  </p>
                </div>
                <div className="rounded-md bg-bg-alt/70 border border-border p-3 sm:p-4 text-center">
                  <p className="text-xs text-text-light mb-1.5">Programa de 6</p>
                  <p className="text-lg sm:text-2xl font-bold text-primary-dark leading-tight">
                    {formatMXNCompact(profile.session_price * 6)}
                  </p>
                  <p className="text-[11px] text-muted mt-1.5">
                    {formatMXNCompact(profile.session_price)} por sesión
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted mt-4">
                Precios en pesos mexicanos (MXN). El pago se realiza directamente con el
                profesionista.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Sobre mí */}
        {(profile.bio || profile.approach) && (
          <Card className="mb-6 shadow-md animate-fade-up" style={{ animationDelay: '90ms' }}>
            <CardContent className="p-6">
              <SectionTitle icon={User}>Sobre {firstName}</SectionTitle>
              {profile.bio && (
                <>
                  <p
                    className={`text-sm text-text-light leading-relaxed whitespace-pre-line ${bioIsLong && !bioExpanded ? 'line-clamp-4' : ''}`}
                  >
                    {profile.bio}
                  </p>
                  {bioIsLong && (
                    <button
                      type="button"
                      onClick={() => setBioExpanded((v) => !v)}
                      className="text-sm font-medium text-primary-dark hover:underline mt-1.5"
                    >
                      {bioExpanded ? 'Leer menos' : 'Leer más'}
                    </button>
                  )}
                </>
              )}
              {profile.approach && (
                <p className="text-sm text-text-light mt-4">
                  <strong className="text-text">Enfoque terapéutico:</strong> {profile.approach}
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Formación e idiomas */}
        {(profile.education || profile.university || profile.languages.length > 0) && (
          <Card className="mb-6 shadow-md animate-fade-up" style={{ animationDelay: '160ms' }}>
            <CardContent className="p-6 space-y-6">
              {(profile.education || profile.university) && (
                <div>
                  <SectionTitle icon={GraduationCap}>Formación</SectionTitle>
                  {profile.university && (
                    <p className="text-sm font-medium text-text">{profile.university}</p>
                  )}
                  {profile.education && (
                    <p className="text-sm text-text-light whitespace-pre-line mt-1.5">
                      {profile.education}
                    </p>
                  )}
                </div>
              )}
              {profile.languages.length > 0 && (
                <div>
                  <SectionTitle icon={Languages}>Idiomas</SectionTitle>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.languages.map((l) => (
                      <span
                        key={l}
                        className="rounded-full bg-bg-alt border border-border px-3 py-1 text-xs text-text-light"
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Reseñas */}
        {profile.reviews.length > 0 && (
          <Card className="mb-6 shadow-md animate-fade-up" style={{ animationDelay: '220ms' }}>
            <CardContent className="p-6">
              <SectionTitle icon={Quote}>Lo que dicen sus pacientes</SectionTitle>
              <div className="space-y-5">
                {profile.reviews.map((r, i) => (
                  <div key={i} className="border-l-4 border-primary/40 pl-4">
                    <div className="flex items-center gap-2 mb-1">
                      <StarRating value={r.rating} size={14} />
                      <span className="text-xs text-muted">
                        {new Date(r.created_at).toLocaleDateString('es-MX', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    {r.comment && (
                      <p className="text-sm text-text-light italic">“{r.comment}”</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Franja de confianza */}
        <div className="grid grid-cols-3 gap-2 text-center mt-8 mb-2">
          {[
            { icon: ShieldCheck, label: 'Identidad verificada por SOMOS CALMA' },
            { icon: Video, label: 'Sesiones por videollamada segura' },
            { icon: HeartHandshake, label: 'Pago directo al profesionista' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                <Icon size={17} className="text-primary-dark" />
              </div>
              <p className="text-[11px] text-text-light leading-tight px-1">{label}</p>
            </div>
          ))}
        </div>

        {/* CTA: fija abajo en móvil, normal en desktop */}
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur border-t border-border p-4 md:static md:bg-transparent md:backdrop-blur-none md:border-0 md:p-0 md:mt-6">
          {profile.has_availability ? (
            <>
              <Button size="lg" className="w-full shadow-lg shadow-primary-dark/30" onClick={handleBook}>
                <Calendar size={20} className="mr-2" />
                Agendar con {firstName}
              </Button>
              <p className="text-xs text-muted text-center mt-2">
                Al agendar crearás tu cuenta gratuita de paciente (o entrarás con la tuya).
              </p>
            </>
          ) : (
            <>
              <Button size="lg" className="w-full shadow-lg" disabled>
                <Calendar size={20} className="mr-2" />
                Agendar con {firstName}
              </Button>
              <p className="text-xs text-muted text-center mt-2">
                {firstName} aún no tiene horarios publicados. Vuelve pronto.
              </p>
            </>
          )}
        </div>
      </div>

      {/* Lightbox: foto en grande (clic fuera, X o Escape para cerrar) */}
      {photoOpen && profile.avatar_url && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto de ${displayName}`}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setPhotoOpen(false)}
        >
          <button
            type="button"
            aria-label="Cerrar foto"
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white"
            onClick={() => setPhotoOpen(false)}
          >
            <X size={28} />
          </button>
          <img
            src={profile.avatar_url}
            alt={displayName}
            className="max-w-full max-h-[85vh] rounded-md shadow-2xl animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}
