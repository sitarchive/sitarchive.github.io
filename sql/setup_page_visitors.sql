-- =====================================================
-- SIT ARCHIVE - PER-PAGE VISITOR COUNTER
-- Mirrors site_stats (increment_visitors / get_visitors)
-- =====================================================

CREATE TABLE IF NOT EXISTS public.page_stats (
    page_path TEXT PRIMARY KEY,
    visitor_count BIGINT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.page_stats ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename = 'page_stats'
          AND policyname = 'Allow public read access to page_stats'
    ) THEN
        CREATE POLICY "Allow public read access to page_stats"
            ON public.page_stats FOR SELECT
            USING (true);
    END IF;
END $$;

CREATE OR REPLACE FUNCTION public.increment_page_visitors(p_page TEXT)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_page TEXT := trim(p_page);
    v_count BIGINT;
BEGIN
    IF v_page IS NULL OR length(v_page) = 0 OR length(v_page) > 100 THEN
        RETURN 0;
    END IF;

    INSERT INTO public.page_stats (page_path, visitor_count, updated_at)
    VALUES (v_page, 1, NOW())
    ON CONFLICT (page_path) DO UPDATE
    SET visitor_count = public.page_stats.visitor_count + 1,
        updated_at = NOW()
    RETURNING visitor_count INTO v_count;

    RETURN v_count;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_page_visitors(p_page TEXT)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_page TEXT := trim(p_page);
    v_count BIGINT;
BEGIN
    IF v_page IS NULL OR length(v_page) = 0 THEN
        RETURN 0;
    END IF;

    SELECT visitor_count INTO v_count
    FROM public.page_stats
    WHERE page_path = v_page;

    RETURN COALESCE(v_count, 0);
END;
$$;

GRANT SELECT ON public.page_stats TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_page_visitors(TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_page_visitors(TEXT) TO anon, authenticated, service_role;
