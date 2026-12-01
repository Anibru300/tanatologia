-- 041_public_professional_profile.sql — Perfil público del profesional (liga compartible).
--
-- Contexto: cada profesional verificado puede compartir una liga
-- (https://somos-calma.com/app/#/psicologo/<id>) que abre una página PÚBLICA
-- (sin login) con su perfil: foto, nombre, insignia de verificado, precios,
-- bio, formación y reseñas, con botón "Agendar" que lleva al flujo de
-- registro/booking ya preseleccionado (v1.9.21/v1.9.22).
--
-- Problema: la RLS de `profiles` es "solo mi propia fila" y las vistas de
-- reseñas solo están grantadas a `authenticated`; un visitante anónimo no
-- puede leer nada del profesional.
--
-- Solución (mismo patrón que 027): RPC STABLE SECURITY DEFINER que devuelve
-- SOLO los campos públicos del directorio y únicamente para profesionales
-- verificados + visibles. No expone email, teléfono, ni datos de pacientes;
-- las reseñas ya son públicas y anónimas (vista professional_reviews_public).
--
-- Aplicar en Supabase Cloud con:
--   supabase db query --linked -f platform/supabase/migrations/041_public_professional_profile.sql
BEGIN;

CREATE OR REPLACE FUNCTION public.get_public_professional_profile(p_professional_profile_id uuid)
RETURNS JSON
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_result JSON;
BEGIN
  SELECT json_build_object(
    'id', pp.id,
    'full_name', p.full_name,
    'professional_title', pp.professional_title,
    'avatar_url', p.avatar_url,
    'license_number', pp.license_number,
    'specialties', pp.specialties,
    'bio', pp.bio,
    'approach', pp.approach,
    'education', pp.education,
    'university', pp.university,
    'languages', pp.languages,
    'years_experience', pp.years_experience,
    'session_price', pp.session_price,
    'program_4_price', pp.program_4_price,
    'program_6_price', pp.program_6_price,
    'rating', pp.rating,
    'rating_count', pp.rating_count,
    -- Misma regla del directorio (1.5.6): agendable = verificado + visible + ≥1 slot futuro
    'has_availability', EXISTS (
      SELECT 1 FROM public.availability_slots s
      WHERE s.professional_profile_id = pp.id
        AND s.slot_start > now()
    ),
    'reviews', (
      SELECT COALESCE(json_agg(json_build_object(
        'rating', r.rating,
        'comment', r.comment,
        'created_at', r.created_at
      ) ORDER BY r.created_at DESC), '[]'::json)
      FROM (
        SELECT rating, comment, created_at
        FROM public.professional_reviews
        WHERE professional_profile_id = pp.id
          AND comment IS NOT NULL
        ORDER BY created_at DESC
        LIMIT 5
      ) r
    )
  ) INTO v_result
  FROM public.professional_profiles pp
  INNER JOIN public.profiles p ON p.id = pp.profile_id
  WHERE pp.id = p_professional_profile_id
    AND pp.verification_status = 'verified'
    AND pp.is_visible = TRUE;

  -- NULL si no existe, no está verificado o no es visible (la página muestra
  -- "perfil no disponible" sin revelar si el id existe).
  RETURN v_result;
END;
$$;

-- La página es pública: anon y authenticated pueden ejecutarla. La función
-- misma filtra (solo profesionales verificados + visibles, solo campos públicos).
REVOKE ALL ON FUNCTION public.get_public_professional_profile(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_professional_profile(uuid) TO anon, authenticated;

COMMIT;
