import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { StarRating } from '@/features/reviews/StarRating'
import {
  getPublicProfessionalProfile,
  type PublicProfessionalProfile as PublicProfile,
} from '@/features/professional/publicProfileService'
import { formatMXN } from '@/lib/format'
import { Calendar, GraduationCap, Languages, ShieldCheck, UserX } from 'lucide-react'

/**
 * Página PÚBLICA (sin login) del perfil de un profesional verificado.
 * Es el destino de la liga compartible (Mi perfil → "Comparte tu perfil"):
 * https://somos-calma.com/app/#/psicologo/<id>
 * El botón "Agendar" lleva al booking preseleccionado; si el visitante no
 * tiene sesión, el flujo de login/registro lo regresa aquí (param ?next=).
 */
export function PublicProfessionalProfile() {
  const { professionalId } = useParams<{ professionalId: string }>()
  const navigate = useNavigate()

  const [profile, setProfile] = useState<PublicProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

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
      <div className="section-calma">
        <div className="container-calma max-w-2xl space-y-6">
          <div className="flex items-center gap-5">
            <Skeleton className="w-20 h-20 rounded-full" />
            <div className="space-y-3 flex-1">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <Skeleton className="h-28 rounded-md" />
          <Skeleton className="h-48 rounded-md" />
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

  return (
    <div className="section-calma">
      <div className="container-calma max-w-2xl pb-28 md:pb-10">
        {/* Encabezado: foto, nombre, verificación */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <Avatar src={profile.avatar_url} name={profile.full_name} size="lg" />
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-text">{displayName}</h1>
                {profile.specialties[0] && (
                  <p className="text-text-light">{profile.specialties[0]}</p>
                )}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-2">
                  <Badge variant="success">
                    <ShieldCheck size={12} className="mr-1" />
                    Profesionista verificado
                  </Badge>
                  {profile.license_number && (
                    <Badge variant="default">Céd. Prof. {profile.license_number}</Badge>
                  )}
                  {profile.rating > 0 && (
                    <span className="flex items-center gap-1.5">
                      <StarRating value={Math.round(profile.rating)} size={14} />
                      <span className="font-semibold text-text text-sm">{profile.rating.toFixed(1)}</span>
                      {profile.rating_count > 0 && (
                        <span className="text-xs text-text-light">({profile.rating_count})</span>
                      )}
                    </span>
                  )}
                </div>
                {profile.specialties.length > 1 && (
                  <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-3">
                    {profile.specialties.slice(1).map((s) => (
                      <Badge key={s} variant="info">{s}</Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Precios */}
        {profile.session_price !== null && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="font-semibold text-text mb-3">Precios</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-light">Sesión individual (60 min)</span>
                  <span className="font-semibold text-text">{formatMXN(profile.session_price)}</span>
                </div>
                {profile.program_4_price !== null && (
                  <div className="flex justify-between">
                    <span className="text-text-light">Programa de 4 sesiones</span>
                    <span className="font-semibold text-text">{formatMXN(profile.program_4_price)}</span>
                  </div>
                )}
                {profile.program_6_price !== null && (
                  <div className="flex justify-between">
                    <span className="text-text-light">Programa de 6 sesiones</span>
                    <span className="font-semibold text-text">{formatMXN(profile.program_6_price)}</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-muted mt-3">
                El pago se realiza directamente con el profesionista.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Sobre mí */}
        {profile.bio && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="font-semibold text-text mb-2">Sobre {firstName}</h2>
              <p className="text-sm text-text-light leading-relaxed whitespace-pre-line">{profile.bio}</p>
              {profile.years_experience !== null && (
                <p className="text-sm text-text-light mt-3">
                  <strong className="text-text">Experiencia:</strong> {profile.years_experience} años
                </p>
              )}
              {profile.approach && (
                <p className="text-sm text-text-light mt-2">
                  <strong className="text-text">Enfoque:</strong> {profile.approach}
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Formación e idiomas */}
        {(profile.education || profile.university || profile.languages.length > 0) && (
          <Card className="mb-6">
            <CardContent className="p-6 space-y-4">
              {(profile.education || profile.university) && (
                <div>
                  <h2 className="font-semibold text-text mb-2 flex items-center gap-2">
                    <GraduationCap size={18} className="text-primary-dark" />
                    Formación
                  </h2>
                  {profile.university && <p className="text-sm text-text-light">{profile.university}</p>}
                  {profile.education && (
                    <p className="text-sm text-text-light whitespace-pre-line mt-1">{profile.education}</p>
                  )}
                </div>
              )}
              {profile.languages.length > 0 && (
                <div>
                  <h2 className="font-semibold text-text mb-2 flex items-center gap-2">
                    <Languages size={18} className="text-primary-dark" />
                    Idiomas
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.languages.map((l) => (
                      <Badge key={l} variant="default">{l}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Reseñas */}
        {profile.reviews.length > 0 && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="font-semibold text-text mb-4">Lo que dicen sus pacientes</h2>
              <div className="space-y-4">
                {profile.reviews.map((r, i) => (
                  <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                    <div className="flex items-center gap-2 mb-1">
                      <StarRating value={r.rating} size={14} />
                      <span className="text-xs text-text-light">
                        {new Date(r.created_at).toLocaleDateString('es-MX', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    {r.comment && <p className="text-sm text-text-light">{r.comment}</p>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* CTA fija abajo en móvil, normal en desktop */}
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface border-t border-border p-4 md:static md:bg-transparent md:border-0 md:p-0">
          {profile.has_availability ? (
            <>
              <Button className="w-full md:py-4 text-base" onClick={handleBook}>
                <Calendar size={18} className="mr-2" />
                Agendar con {firstName}
              </Button>
              <p className="text-xs text-muted text-center mt-2">
                Al agendar crearás tu cuenta gratuita de paciente (o entrarás con la tuya).
              </p>
            </>
          ) : (
            <>
              <Button className="w-full md:py-4 text-base" disabled>
                <Calendar size={18} className="mr-2" />
                Agendar con {firstName}
              </Button>
              <p className="text-xs text-muted text-center mt-2">
                {firstName} aún no tiene horarios publicados. Vuelve pronto.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
