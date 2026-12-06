import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders });
    }

    try {
        const supabaseClient = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '' // Need service role to bypass RLS for writing stats
        );

        const { file_path, action } = await req.json();

        const PAPER_ACTIONS = ['download', 'upvote', 'downvote', 'undo_upvote', 'undo_downvote'];
        const SOLUTION_ACTIONS = ['sol_view', 'sol_helpful', 'sol_issue', 'undo_sol_helpful', 'undo_sol_issue'];

        if (!file_path || ![...PAPER_ACTIONS, ...SOLUTION_ACTIONS].includes(action)) {
            return new Response(JSON.stringify({ error: 'Invalid parameters' }), {
                status: 400,
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            });
        }

        // Get IP address for rate limiting & deduplication
        const rawIp = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
        const ip = rawIp.split(',')[0].trim() || 'unknown';

        // --- SOLUTION STATS & ANTI-SPAM (mirrors PaperStats & Visitor cooldown rules) ---
        if (SOLUTION_ACTIONS.includes(action)) {
            if (action === 'sol_view') {
                const oneMinuteAgo = new Date(Date.now() - 60000).toISOString();
                const { count: burstCount } = await supabaseClient
                    .from('action_logs')
                    .select('*', { count: 'exact', head: true })
                    .eq('ip_address', ip)
                    .eq('action_type', 'sol_view')
                    .gte('created_at', oneMinuteAgo);

                if (burstCount && burstCount >= 30) {
                    return new Response(JSON.stringify({ error: 'Rate limit exceeded for solution views' }), {
                        status: 429,
                        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                    });
                }

                // Enforce 24-hour unique view cooldown per IP per solution (matches 24h visitor counter)
                const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
                const { data: recentViews } = await supabaseClient
                    .from('action_logs')
                    .select('id')
                    .eq('ip_address', ip)
                    .eq('action_type', 'sol_view')
                    .eq('file_path', file_path)
                    .gte('created_at', twentyFourHoursAgo)
                    .limit(1);

                if (recentViews && recentViews.length > 0) {
                    const { data: existingStats } = await supabaseClient
                        .from('solution_stats')
                        .select('*')
                        .eq('solution_key', file_path)
                        .maybeSingle();

                    return new Response(JSON.stringify({
                        success: true,
                        deduplicated: true,
                        stats: existingStats || { solution_key: file_path, views_count: 0, helpful_count: 0, issue_votes: 0 },
                    }), {
                        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                        status: 200,
                    });
                }

                const { error: viewLogErr } = await supabaseClient.from('action_logs').insert({
                    ip_address: ip,
                    action_type: 'sol_view',
                    file_path: file_path,
                });
                if (viewLogErr) throw viewLogErr;

                const { data: rows, error } = await supabaseClient.rpc('record_solution_view', {
                    p_key: file_path,
                });
                if (error) throw error;

                return new Response(JSON.stringify({
                    success: true,
                    stats: Array.isArray(rows) ? rows[0] : rows,
                }), {
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                    status: 200,
                });
            }

            if (action === 'undo_sol_helpful' || action === 'undo_sol_issue') {
                const targetAction = action === 'undo_sol_helpful' ? 'sol_helpful' : 'sol_issue';
                const { data: deleted, error: deleteError } = await supabaseClient
                    .from('action_logs')
                    .delete()
                    .eq('ip_address', ip)
                    .eq('action_type', targetAction)
                    .eq('file_path', file_path)
                    .select();

                if (deleteError) throw deleteError;

                let statsRow = null;
                if (deleted && deleted.length > 0) {
                    const { data: rows, error } = await supabaseClient.rpc('vote_solution', {
                        p_key: file_path,
                        p_vote: targetAction === 'sol_helpful' ? 'undo_helpful' : 'undo_issue',
                    });
                    if (error) throw error;
                    statsRow = Array.isArray(rows) ? rows[0] : rows;
                } else {
                    const { data: existingStats } = await supabaseClient
                        .from('solution_stats')
                        .select('*')
                        .eq('solution_key', file_path)
                        .maybeSingle();
                    statsRow = existingStats || { solution_key: file_path, views_count: 0, helpful_count: 0, issue_votes: 0 };
                }

                return new Response(JSON.stringify({ success: true, undo: true, stats: statsRow }), {
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                    status: 200,
                });
            }

            // sol_helpful or sol_issue: 1 active vote per IP per solution (must undo before switching)
            const { data: existingVotes } = await supabaseClient
                .from('action_logs')
                .select('id, action_type')
                .eq('ip_address', ip)
                .in('action_type', ['sol_helpful', 'sol_issue'])
                .eq('file_path', file_path)
                .limit(1);

            if (existingVotes && existingVotes.length > 0) {
                return new Response(JSON.stringify({ error: 'Please undo your previous vote first before voting again.' }), {
                    status: 429,
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                });
            }

            const { error: voteLogErr } = await supabaseClient.from('action_logs').insert({
                ip_address: ip,
                action_type: action,
                file_path: file_path,
            });
            if (voteLogErr) throw voteLogErr;

            const { data: rows, error } = await supabaseClient.rpc('vote_solution', {
                p_key: file_path,
                p_vote: action === 'sol_helpful' ? 'helpful' : 'issue',
            });
            if (error) throw error;

            return new Response(JSON.stringify({
                success: true,
                stats: Array.isArray(rows) ? rows[0] : rows,
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200,
            });
        }

        // --- ANTI SPAM LOGIC FOR PAPERS ---
        if (action === 'download') {
            // Check if IP has downloaded more than 20 papers in the last 1 minute
            const oneMinuteAgo = new Date(Date.now() - 60000).toISOString();
            const { count } = await supabaseClient
                .from('action_logs')
                .select('*', { count: 'exact', head: true })
                .eq('ip_address', ip)
                .eq('action_type', 'download')
                .gte('created_at', oneMinuteAgo);

            if (count && count >= 20) {
                return new Response(JSON.stringify({ error: 'Rate limit exceeded for downloads' }), {
                    status: 429,
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                });
            }
        } else if (action === 'undo_upvote' || action === 'undo_downvote') {
            const targetAction = action === 'undo_upvote' ? 'upvote' : 'downvote';
            
            // Delete the previous vote from action_logs
            const { data: deleted, error: deleteError } = await supabaseClient
                .from('action_logs')
                .delete()
                .eq('ip_address', ip)
                .eq('action_type', targetAction)
                .eq('file_path', file_path)
                .select();
                
            if (deleteError) throw deleteError;
            
            if (deleted && deleted.length > 0) {
                // Decrement stat
                const { error } = await supabaseClient.rpc('decrement_paper_stat', {
                    p_file_path: file_path,
                    p_stat_column: targetAction === 'upvote' ? 'upvotes' : 'downvotes'
                });
                if (error) throw error;
            }
            
            return new Response(JSON.stringify({ success: true, undo: true }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200,
            });
            
        } else {
            // Check if IP has already voted on THIS paper
            const { data: existingVotes } = await supabaseClient
                .from('action_logs')
                .select('id')
                .eq('ip_address', ip)
                .in('action_type', ['upvote', 'downvote'])
                .eq('file_path', file_path)
                .limit(1);

            if (existingVotes && existingVotes.length > 0) {
                return new Response(JSON.stringify({ error: 'Already voted on this paper' }), {
                    status: 429,
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                });
            }
        }

        // --- LOG ACTION ---
        await supabaseClient.from('action_logs').insert({
            ip_address: ip,
            action_type: action,
            file_path: file_path
        });

        // --- UPSERT STATS ---
        const { error } = await supabaseClient.rpc('increment_paper_stat', {
            p_file_path: file_path,
            p_stat_column: action === 'download' ? 'downloads' : (action === 'upvote' ? 'upvotes' : 'downvotes')
        });

        if (error) throw error;

        return new Response(JSON.stringify({ success: true }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 200,
        });

    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 400,
        });
    }
});
