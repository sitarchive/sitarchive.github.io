-- =====================================================
-- SIT ARCHIVE - MOCKS, PATTERNS & SOLUTIONS DATABASE
-- 1. Add mocks.html to page_stats allowlist & seed row
-- 2. Add solution_stats (views, helpful/issue votes)
-- 3. Add mock_stats (generated & completed counters)
-- 4. Add solution_reports (structured step/error flags)
-- =====================================================

-- 1. Allow mocks.html in page_stats
ALTER TABLE public.page_stats
    DROP CONSTRAINT IF EXISTS page_stats_valid_page_path;

ALTER TABLE public.page_stats
    ADD CONSTRAINT page_stats_valid_page_path
    CHECK (page_path IN (
        'index.html', 'browse.html', 'mocks.html', 'submit.html', 'contributors.html',
        'changelog.html', 'donate.html', 'collaborate.html', 'about.html',
        'faq.html', 'docs.html', 'feedback.html', 'profile.html',
        'privacy.html', 'terms.html', 'unsubscribe.html'
    ));

INSERT INTO public.page_stats (page_path, visitor_count)
VALUES ('mocks.html', 0)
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

-- 2. Solution stats (read-only public SELECT, atomic SECURITY DEFINER updates)
CREATE TABLE IF NOT EXISTS public.solution_stats (
    solution_key TEXT PRIMARY KEY CHECK (length(trim(solution_key)) BETWEEN 3 AND 120),
    views_count BIGINT NOT NULL DEFAULT 0 CHECK (views_count >= 0),
    helpful_count BIGINT NOT NULL DEFAULT 0 CHECK (helpful_count >= 0),
    issue_votes BIGINT NOT NULL DEFAULT 0 CHECK (issue_votes >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.solution_stats ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'solution_stats'
          AND policyname = 'Allow public read access to solution_stats'
    ) THEN
        CREATE POLICY "Allow public read access to solution_stats"
            ON public.solution_stats FOR SELECT
            USING (true);
    END IF;
END $$;

CREATE OR REPLACE FUNCTION public.record_solution_view(p_key TEXT)
RETURNS TABLE(solution_key TEXT, views_count BIGINT, helpful_count BIGINT, issue_votes BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_key TEXT := trim(p_key);
BEGIN
    IF v_key IS NULL OR length(v_key) < 3 OR length(v_key) > 120 THEN
        RETURN;
    END IF;

    INSERT INTO public.solution_stats (solution_key, views_count, updated_at)
    VALUES (v_key, 1, NOW())
    ON CONFLICT (solution_key) DO UPDATE
    SET views_count = public.solution_stats.views_count + 1,
        updated_at = NOW();

    RETURN QUERY
    SELECT s.solution_key, s.views_count, s.helpful_count, s.issue_votes
    FROM public.solution_stats s
    WHERE s.solution_key = v_key;
END;
$$;

CREATE OR REPLACE FUNCTION public.vote_solution(p_key TEXT, p_vote TEXT)
RETURNS TABLE(solution_key TEXT, views_count BIGINT, helpful_count BIGINT, issue_votes BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_key TEXT := trim(p_key);
    v_vote TEXT := lower(trim(p_vote));
BEGIN
    IF v_key IS NULL OR length(v_key) < 3 OR length(v_key) > 120 THEN
        RETURN;
    END IF;
    IF v_vote NOT IN ('helpful', 'issue', 'undo_helpful', 'undo_issue') THEN
        RAISE EXCEPTION 'Invalid vote action';
    END IF;

    INSERT INTO public.solution_stats (solution_key, updated_at)
    VALUES (v_key, NOW())
    ON CONFLICT (solution_key) DO NOTHING;

    IF v_vote = 'helpful' THEN
        UPDATE public.solution_stats SET helpful_count = public.solution_stats.helpful_count + 1, updated_at = NOW() WHERE public.solution_stats.solution_key = v_key;
    ELSIF v_vote = 'issue' THEN
        UPDATE public.solution_stats SET issue_votes = public.solution_stats.issue_votes + 1, updated_at = NOW() WHERE public.solution_stats.solution_key = v_key;
    ELSIF v_vote = 'undo_helpful' THEN
        UPDATE public.solution_stats SET helpful_count = GREATEST(0, public.solution_stats.helpful_count - 1), updated_at = NOW() WHERE public.solution_stats.solution_key = v_key;
    ELSIF v_vote = 'undo_issue' THEN
        UPDATE public.solution_stats SET issue_votes = GREATEST(0, public.solution_stats.issue_votes - 1), updated_at = NOW() WHERE public.solution_stats.solution_key = v_key;
    END IF;

    RETURN QUERY
    SELECT s.solution_key, s.views_count, s.helpful_count, s.issue_votes
    FROM public.solution_stats s
    WHERE s.solution_key = v_key;
END;
$$;

-- 3. Mock stats per canonical subject
CREATE TABLE IF NOT EXISTS public.mock_stats (
    subject_slug TEXT PRIMARY KEY CHECK (subject_slug ~ '^[a-z0-9-]+$' AND length(subject_slug) BETWEEN 2 AND 80),
    generated_count BIGINT NOT NULL DEFAULT 0 CHECK (generated_count >= 0),
    completed_count BIGINT NOT NULL DEFAULT 0 CHECK (completed_count >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.mock_stats ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'mock_stats'
          AND policyname = 'Allow public read access to mock_stats'
    ) THEN
        CREATE POLICY "Allow public read access to mock_stats"
            ON public.mock_stats FOR SELECT
            USING (true);
    END IF;
END $$;

CREATE OR REPLACE FUNCTION public.record_mock_activity(p_slug TEXT, p_action TEXT)
RETURNS TABLE(subject_slug TEXT, generated_count BIGINT, completed_count BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_slug TEXT := lower(trim(p_slug));
    v_action TEXT := lower(trim(p_action));
BEGIN
    IF v_slug IS NULL OR v_slug !~ '^[a-z0-9-]+$' OR length(v_slug) < 2 OR length(v_slug) > 80 THEN
        RETURN;
    END IF;
    IF v_action NOT IN ('generate', 'complete') THEN
        RAISE EXCEPTION 'Invalid mock action';
    END IF;

    INSERT INTO public.mock_stats (subject_slug, generated_count, completed_count, updated_at)
    VALUES (
        v_slug,
        CASE WHEN v_action = 'generate' THEN 1 ELSE 0 END,
        CASE WHEN v_action = 'complete' THEN 1 ELSE 0 END,
        NOW()
    )
    ON CONFLICT (subject_slug) DO UPDATE
    SET generated_count = public.mock_stats.generated_count + CASE WHEN v_action = 'generate' THEN 1 ELSE 0 END,
        completed_count = public.mock_stats.completed_count + CASE WHEN v_action = 'complete' THEN 1 ELSE 0 END,
        updated_at = NOW();

    RETURN QUERY
    SELECT m.subject_slug, m.generated_count, m.completed_count
    FROM public.mock_stats m
    WHERE m.subject_slug = v_slug;
END;
$$;

-- 4. Solution error reports
CREATE TABLE IF NOT EXISTS public.solution_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    solution_key TEXT NOT NULL CHECK (length(trim(solution_key)) BETWEEN 3 AND 120),
    question_ref TEXT NOT NULL DEFAULT 'General' CHECK (length(trim(question_ref)) BETWEEN 1 AND 80),
    reason TEXT NOT NULL CHECK (reason IN ('wrong_answer', 'math_error', 'ocr_typo', 'missing_diagram', 'wrong_marks', 'other')),
    details TEXT NOT NULL CHECK (length(trim(details)) BETWEEN 5 AND 1000),
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'resolved')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.solution_reports ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE schemaname = 'public' AND tablename = 'solution_reports'
          AND policyname = 'Service role manage solution_reports'
    ) THEN
        CREATE POLICY "Service role manage solution_reports"
            ON public.solution_reports FOR ALL
            USING (auth.role() = 'service_role')
            WITH CHECK (auth.role() = 'service_role');
    END IF;
END $$;

CREATE OR REPLACE FUNCTION public.submit_solution_report(
    p_key TEXT,
    p_question_ref TEXT,
    p_reason TEXT,
    p_details TEXT
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_id UUID;
    v_key TEXT := trim(p_key);
    v_qref TEXT := COALESCE(NULLIF(trim(p_question_ref), ''), 'General');
    v_reason TEXT := lower(trim(p_reason));
    v_details TEXT := trim(p_details);
BEGIN
    IF v_key IS NULL OR length(v_key) < 3 OR length(v_key) > 120 THEN
        RAISE EXCEPTION 'Invalid solution key';
    END IF;
    IF v_reason NOT IN ('wrong_answer', 'math_error', 'ocr_typo', 'missing_diagram', 'wrong_marks', 'other') THEN
        v_reason := 'other';
    END IF;
    IF v_details IS NULL OR length(v_details) < 5 OR length(v_details) > 1000 THEN
        RAISE EXCEPTION 'Please provide between 5 and 1000 characters of details';
    END IF;

    INSERT INTO public.solution_reports (solution_key, question_ref, reason, details)
    VALUES (v_key, left(v_qref, 80), v_reason, v_details)
    RETURNING id INTO v_id;

    RETURN v_id;
END;
$$;

GRANT SELECT ON public.solution_stats TO anon, authenticated;
GRANT SELECT ON public.mock_stats TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_solution_view(TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.vote_solution(TEXT, TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.record_mock_activity(TEXT, TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.submit_solution_report(TEXT, TEXT, TEXT, TEXT) TO anon, authenticated, service_role;
