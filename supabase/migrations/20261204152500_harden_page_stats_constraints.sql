-- Add constraints matching strict single-source integrity:
-- 1. visitor_count must never go negative (visitor_count >= 0)
-- 2. page_path is restricted strictly to real site pages so arbitrary paths cannot pollute page_stats
-- 3. Seed all 15 site pages at 0 if not already present

DELETE FROM public.page_stats
WHERE page_path NOT IN (
    'index.html', 'browse.html', 'submit.html', 'contributors.html',
    'changelog.html', 'donate.html', 'collaborate.html', 'about.html',
    'faq.html', 'docs.html', 'feedback.html', 'profile.html',
    'privacy.html', 'terms.html', 'unsubscribe.html'
);

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'page_stats_visitor_count_non_negative'
          AND conrelid = 'public.page_stats'::regclass
    ) THEN
        ALTER TABLE public.page_stats
            ADD CONSTRAINT page_stats_visitor_count_non_negative
            CHECK (visitor_count >= 0);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'page_stats_valid_page_path'
          AND conrelid = 'public.page_stats'::regclass
    ) THEN
        ALTER TABLE public.page_stats
            ADD CONSTRAINT page_stats_valid_page_path
            CHECK (page_path IN (
                'index.html', 'browse.html', 'submit.html', 'contributors.html',
                'changelog.html', 'donate.html', 'collaborate.html', 'about.html',
                'faq.html', 'docs.html', 'feedback.html', 'profile.html',
                'privacy.html', 'terms.html', 'unsubscribe.html'
            ));
    END IF;
END $$;

INSERT INTO public.page_stats (page_path, visitor_count)
VALUES
    ('index.html', 0),
    ('browse.html', 0),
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
        'index.html', 'browse.html', 'submit.html', 'contributors.html',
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
