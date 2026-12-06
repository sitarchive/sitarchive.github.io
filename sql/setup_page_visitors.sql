-- =====================================================
-- SIT ARCHIVE - PER-PAGE VISITOR COUNTER
-- Mirrors site_stats (increment_visitors / get_visitors)
-- =====================================================

CREATE TABLE IF NOT EXISTS public.page_stats (
    page_path TEXT PRIMARY KEY,
    visitor_count BIGINT NOT NULL DEFAULT 0 CHECK (visitor_count >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT page_stats_valid_page_path CHECK (page_path IN (
        'index.html', 'browse.html', 'mocks.html', 'submit.html', 'contributors.html',
        'changelog.html', 'donate.html', 'collaborate.html', 'about.html',
        'faq.html', 'docs.html', 'feedback.html', 'profile.html',
        'privacy.html', 'terms.html', 'unsubscribe.html'
    ))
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

INSERT INTO public.page_stats (page_path, visitor_count)
VALUES
    ('index.html', 0),
    ('browse.html', 0),
    ('mocks.html', 0),
    ('submit.html', 0),
    ('contributors.html', 0),
    ('changelog.html', 0),
    ('donate.html', 0),
    ('collaborate.html', 0),
    ('about.html', 0),
    ('faq.html', 0),
    ('docs.html', 0),
    ('feedback.html', 0),
    ('profile.html', 0),
    ('privacy.html', 0),
    ('terms.html', 0),
    ('unsubscribe.html', 0)
ON CONFLICT (page_path) DO NOTHING;

CREATE OR REPLACE FUNCTION public.increment_page_visitors(p_page TEXT)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_page TEXT := lower(trim(p_page));
    v_count BIGINT;
BEGIN
    IF v_page IS NULL OR v_page NOT IN (
        'index.html', 'browse.html', 'mocks.html', 'submit.html', 'contributors.html',
        'changelog.html', 'donate.html', 'collaborate.html', 'about.html',
        'faq.html', 'docs.html', 'feedback.html', 'profile.html',
        'privacy.html', 'terms.html', 'unsubscribe.html'
    ) THEN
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
    v_page TEXT := lower(trim(p_page));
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
