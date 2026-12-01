import { supabase } from '@/lib/supabase'

/** Perfil público de un profesional (RPC 041, accesible sin login). */
export type PublicProfessionalProfile = {
  id: string
  full_name: string
  professional_title: string | null
  avatar_url: string | null
  license_number: string | null
  specialties: string[]
  bio: string | null
  approach: string | null
  education: string | null
  university: string | null
  languages: string[]
  years_experience: number | null
  session_price: number | null // centavos
  program_4_price: number | null
  program_6_price: number | null
  rating: number
  rating_count: number
  has_availability: boolean
  reviews: { rating: number; comment: string | null; created_at: string }[]
}

/**
 * Devuelve el perfil público (verificado + visible) o null si no existe /
 * no está verificado / no es visible. Accesible para usuarios anónimos.
 */
export async function getPublicProfessionalProfile(
  professionalProfileId: string
): Promise<PublicProfessionalProfile | null> {
  const { data, error } = await supabase.rpc('get_public_professional_profile', {
    p_professional_profile_id: professionalProfileId,
  })
  if (error) throw new Error(error.message)
  if (!data) return null

  const r = data as Record<string, unknown>
  return {
    id: String(r.id),
    full_name: String(r.full_name ?? ''),
    professional_title: r.professional_title ? String(r.professional_title) : null,
    avatar_url: r.avatar_url ? String(r.avatar_url) : null,
    license_number: r.license_number ? String(r.license_number) : null,
    specialties: Array.isArray(r.specialties) ? r.specialties.map(String) : [],
    bio: r.bio ? String(r.bio) : null,
    approach: r.approach ? String(r.approach) : null,
    education: r.education ? String(r.education) : null,
    university: r.university ? String(r.university) : null,
    languages: Array.isArray(r.languages) ? r.languages.map(String) : [],
    years_experience: r.years_experience !== null && r.years_experience !== undefined ? Number(r.years_experience) : null,
    session_price: r.session_price !== null && r.session_price !== undefined ? Number(r.session_price) : null,
    program_4_price: r.program_4_price !== null && r.program_4_price !== undefined ? Number(r.program_4_price) : null,
    program_6_price: r.program_6_price !== null && r.program_6_price !== undefined ? Number(r.program_6_price) : null,
    rating: Number(r.rating ?? 0),
    rating_count: Number(r.rating_count ?? 0),
    has_availability: r.has_availability === true,
    reviews: Array.isArray(r.reviews)
      ? (r.reviews as Record<string, unknown>[]).map((rev) => ({
          rating: Number(rev.rating),
          comment: rev.comment ? String(rev.comment) : null,
          created_at: String(rev.created_at),
        }))
      : [],
  }
}
