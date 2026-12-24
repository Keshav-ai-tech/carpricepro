-- Remove hardcoded valid_year (<= 2027) constraint and replace with
-- dynamic year validation + safer JSON header extraction on RLS policies.

ALTER TABLE public.car_valuations
  DROP CONSTRAINT IF EXISTS valid_year;

CREATE OR REPLACE FUNCTION public.validate_car_valuation_year()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  max_allowed_year INTEGER := EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER + 1;
BEGIN
  IF NEW.manufacture_year IS NULL
     OR NEW.manufacture_year < 1980
     OR NEW.manufacture_year > max_allowed_year THEN
    RAISE EXCEPTION 'manufacture_year must be between 1980 and %', max_allowed_year
      USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_validate_car_valuation_year ON public.car_valuations;
CREATE TRIGGER trg_validate_car_valuation_year
  BEFORE INSERT OR UPDATE ON public.car_valuations
  FOR EACH ROW
  EXECUTE FUNCTION public.validate_car_valuation_year();

-- Safely extract x-session-id header without throwing on empty request.headers
DROP POLICY IF EXISTS "Session-scoped select for car_valuations" ON public.car_valuations;
CREATE POLICY "Session-scoped select for car_valuations"
  ON public.car_valuations FOR SELECT TO anon, authenticated
  USING (
    session_id IS NOT NULL
    AND session_id = COALESCE(
      NULLIF(current_setting('request.headers', true), '')::jsonb->>'x-session-id',
      ''
    )
  );

DROP POLICY IF EXISTS "Session-scoped update for car_valuations" ON public.car_valuations;
CREATE POLICY "Session-scoped update for car_valuations"
  ON public.car_valuations FOR UPDATE TO anon, authenticated
  USING (
    session_id IS NOT NULL
    AND session_id = COALESCE(
      NULLIF(current_setting('request.headers', true), '')::jsonb->>'x-session-id',
      ''
    )
  )
  WITH CHECK (
    session_id IS NOT NULL
    AND session_id = COALESCE(
      NULLIF(current_setting('request.headers', true), '')::jsonb->>'x-session-id',
      ''
    )
  );

DROP POLICY IF EXISTS "Allow public insert for lead_submissions" ON public.lead_submissions;
CREATE POLICY "Allow public insert for lead_submissions"
  ON public.lead_submissions FOR INSERT TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND contact_method IN ('phone', 'email')
    AND (name IS NULL OR length(name) <= 100)
    AND (phone IS NULL OR phone ~ '^[6-9][0-9]{9}$')
    AND (email IS NULL OR (length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'))
    AND (phone IS NOT NULL OR email IS NOT NULL)
    AND (
      valuation_id IS NULL
      OR EXISTS (
        SELECT 1
        FROM public.car_valuations cv
        WHERE cv.id = valuation_id
          AND cv.session_id = COALESCE(
            NULLIF(current_setting('request.headers', true), '')::jsonb->>'x-session-id',
            ''
          )
      )
    )
  );
