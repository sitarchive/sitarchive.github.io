-- =====================================================
-- SIT ARCHIVE - FIX AMBIGUOUS RPCs & ALIGN SOLUTION STATS CONSTRAINTS
-- 1. Fix PL/pgSQL 42702 ("column reference is ambiguous") in
--    record_solution_view, vote_solution, and record_mock_activity
-- 2. Permit sol_view / sol_helpful / sol_issue in action_logs & add IP index
-- =====================================================

-- 1. Replace RPCs with #variable_conflict use_column + explicit table qualification
CREATE OR REPLACE FUNCTION public.record_solution_view(p_key TEXT)
RETURNS TABLE(solution_key TEXT, views_count BIGINT, helpful_count BIGINT, issue_votes BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
#variable_conflict use_column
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
#variable_conflict use_column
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
        UPDATE public.solution_stats s
        SET helpful_count = s.helpful_count + 1, updated_at = NOW()
        WHERE s.solution_key = v_key;
    ELSIF v_vote = 'issue' THEN
        UPDATE public.solution_stats s
        SET issue_votes = s.issue_votes + 1, updated_at = NOW()
        WHERE s.solution_key = v_key;
    ELSIF v_vote = 'undo_helpful' THEN
        UPDATE public.solution_stats s
        SET helpful_count = GREATEST(0, s.helpful_count - 1), updated_at = NOW()
        WHERE s.solution_key = v_key;
    ELSIF v_vote = 'undo_issue' THEN
        UPDATE public.solution_stats s
        SET issue_votes = GREATEST(0, s.issue_votes - 1), updated_at = NOW()
        WHERE s.solution_key = v_key;
    END IF;

    RETURN QUERY
    SELECT s.solution_key, s.views_count, s.helpful_count, s.issue_votes
    FROM public.solution_stats s
    WHERE s.solution_key = v_key;
END;
$$;

CREATE OR REPLACE FUNCTION public.record_mock_activity(p_slug TEXT, p_action TEXT)
RETURNS TABLE(subject_slug TEXT, generated_count BIGINT, completed_count BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
#variable_conflict use_column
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

GRANT EXECUTE ON FUNCTION public.record_solution_view(TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.vote_solution(TEXT, TEXT) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.record_mock_activity(TEXT, TEXT) TO anon, authenticated, service_role;

-- 2. Align action_logs check constraints & IP rate-limit index if table exists
DO $$
DECLARE
    c_rec RECORD;
BEGIN
    IF EXISTS (
        SELECT 1
        FROM information_schema.tables
        WHERE table_schema = 'public'
          AND table_name = 'action_logs'
    ) THEN
        FOR c_rec IN
            SELECT conname
            FROM pg_constraint
            WHERE conrelid = 'public.action_logs'::regclass
              AND contype = 'c'
              AND pg_get_constraintdef(oid) ILIKE '%action_type%'
        LOOP
            EXECUTE format('ALTER TABLE public.action_logs DROP CONSTRAINT IF EXISTS %I', c_rec.conname);
        END LOOP;

        ALTER TABLE public.action_logs
            ADD CONSTRAINT action_logs_action_type_check
            CHECK (action_type IN (
                'download', 'upvote', 'downvote',
                'sol_view', 'sol_helpful', 'sol_issue'
            ));

        CREATE INDEX IF NOT EXISTS idx_action_logs_ip_action_file_time
            ON public.action_logs (ip_address, action_type, file_path, created_at DESC);
    END IF;
END $$;
