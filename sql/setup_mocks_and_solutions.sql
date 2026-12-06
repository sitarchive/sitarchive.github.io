-- =====================================================
-- SIT ARCHIVE - SOLUTION STATS, MOCK STATS & REPORTS
-- Reference copy of 20261205080000_add_mocks_and_solutions_feedback.sql
-- =====================================================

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
