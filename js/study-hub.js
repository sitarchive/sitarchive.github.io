/* =====================================================
   SIT ARCHIVE - MOCK PAPERS, PATTERN ANALYTICS & SOLUTIONS ENGINE
   Shared across mocks.html, browse.html, and index.html
   ===================================================== */

(() => {
    const SUPABASE_URL = 'https://etlkpjbsculcnrymhflw.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0bGtwamJzY3VsY25yeW1oZmx3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkyMTk4NjgsImV4cCI6MjEwNDc5NTg2OH0.PNdvzEujn7F5AJu-GK-5GyVshkZIF9jQAOOof8AiG84';

    const _cache = {
        catalog: null,
        catalogPromise: null,
        subjects: new Map(),
        subjectPromises: new Map(),
        solutions: new Map(),
        solutionPromises: new Map(),
        katexPromise: null,
    };

    const VIEW_COOLDOWN_MS = 24 * 60 * 60 * 1000;

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function extractDriveId(urlOrId) {
        if (!urlOrId) return null;
        const raw = String(urlOrId).trim();
        const pathMatch = raw.match(/\/d\/([^/?#]+)/);
        if (pathMatch) return pathMatch[1];
        const queryMatch = raw.match(/[?&]id=([^&#]+)/);
        return queryMatch ? queryMatch[1] : raw;
    }

    // ── Lazy KaTeX Loader (only injected when rendering solutions/mocks) ────
    function ensureKatex() {
        if (window.katex) return Promise.resolve(window.katex);
        if (_cache.katexPromise) return _cache.katexPromise;

        _cache.katexPromise = new Promise((resolve) => {
            if (!document.getElementById('katex-css')) {
                const link = document.createElement('link');
                link.id = 'katex-css';
                link.rel = 'stylesheet';
                link.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css';
                document.head.appendChild(link);
            }
            if (!document.getElementById('study-hub-mobile-css')) {
                const style = document.createElement('style');
                style.id = 'study-hub-mobile-css';
                style.textContent = `
                    .katex-display { overflow-x: auto; overflow-y: hidden; max-width: 100%; padding-bottom: 4px; -webkit-overflow-scrolling: touch; }
                    #sol-modal-body pre, #sol-modal-body table { max-width: 100%; }
                `;
                document.head.appendChild(style);
            }
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js';
            script.onload = () => resolve(window.katex || null);
            script.onerror = () => resolve(null);
            document.head.appendChild(script);
        });
        return _cache.katexPromise;
    }

    // ── Safe Markdown + KaTeX + Code + Table Renderer ───────────────────────
    function renderMathHtml(tex, displayMode) {
        if (window.katex) {
            try {
                return window.katex.renderToString(tex.trim(), {
                    displayMode,
                    throwOnError: false,
                    strict: false,
                });
            } catch (e) {
                // fallback below
            }
        }
        return displayMode
            ? `<div class="my-2 px-3 py-2 rounded-lg bg-bg-light-tertiary dark:bg-bg-dark-tertiary font-mono text-xs overflow-x-auto">${escapeHtml(tex)}</div>`
            : `<code class="px-1 py-0.5 rounded bg-bg-light-tertiary dark:bg-bg-dark-tertiary font-mono text-[0.9em]">${escapeHtml(tex)}</code>`;
    }

    function formatInlineText(text) {
        const placeholders = [];
        const pushToken = (html) => {
            const idx = placeholders.length;
            placeholders.push(html);
            return `@@TOKEN_${idx}@@`;
        };

        // 1. Protect inline code
        let work = String(text || '').replace(/`([^`\n]+)`/g, (_, code) =>
            pushToken(`<code class="px-1.5 py-0.5 rounded bg-bg-light-tertiary dark:bg-bg-dark-tertiary text-primary font-mono text-[0.85em]">${escapeHtml(code)}</code>`)
        );

        // 2. Protect display math $$...$$ and \[...\]
        work = work.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => pushToken(`<div class="my-2.5 overflow-x-auto py-1">${renderMathHtml(tex, true)}</div>`));
        work = work.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => pushToken(`<div class="my-2.5 overflow-x-auto py-1">${renderMathHtml(tex, true)}</div>`));

        // 3. Protect inline math $...$ and \(...\)
        work = work.replace(/\$([^\n$]+?)\$/g, (_, tex) => pushToken(renderMathHtml(tex, false)));
        work = work.replace(/\\\((.+?)\\\)/g, (_, tex) => pushToken(renderMathHtml(tex, false)));

        // 4. Escape plain HTML and format bold / italic / line breaks
        work = escapeHtml(work);
        work = work.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-text-light dark:text-text-dark">$1</strong>');
        work = work.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>');

        // 5. Restore tokens
        work = work.replace(/@@TOKEN_(\d+)@@/g, (_, i) => placeholders[Number(i)] || '');
        return work;
    }

    function renderMarkdownTable(lines) {
        const rows = lines
            .map((l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()))
            .filter((cells) => cells.length > 0);
        if (rows.length < 2) return `<p class="text-sm leading-relaxed">${formatInlineText(lines.join(' '))}</p>`;
        const header = rows[0];
        const isSep = rows[1].every((c) => /^:?-{2,}:?$/.test(c));
        const bodyRows = isSep ? rows.slice(2) : rows.slice(1);
        return `
        <div class="my-3 overflow-x-auto rounded-xl border border-border-light dark:border-border-dark">
            <table class="min-w-full text-xs sm:text-sm text-left border-collapse">
                <thead class="bg-bg-light-tertiary dark:bg-bg-dark-tertiary">
                    <tr>${header.map((h) => `<th class="px-3 py-2 font-bold border-b border-border-light dark:border-border-dark whitespace-nowrap">${formatInlineText(h)}</th>`).join('')}</tr>
                </thead>
                <tbody class="divide-y divide-border-light dark:divide-border-dark">
                    ${bodyRows.map((r) => `<tr>${r.map((c) => `<td class="px-3 py-2 align-top">${formatInlineText(c)}</td>`).join('')}</tr>`).join('')}
                </tbody>
            </table>
        </div>`;
    }

    function renderStudyMarkdown(md) {
        if (!md) return '';
        const src = String(md).replace(/\r\n/g, '\n');

        // Extract fenced code blocks & multi-line display $$...$$ blocks first
        const blockTokens = [];
        const stashBlock = (html) => {
            const idx = blockTokens.length;
            blockTokens.push(html);
            return `\n@@BLOCK_${idx}@@\n`;
        };

        let preprocessed = src.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
            const label = lang ? `<div class="flex items-center justify-between px-3 py-1.5 border-b border-white/10 text-[10px] font-bold uppercase tracking-wider text-zinc-400"><span>${escapeHtml(lang)}</span></div>` : '';
            return stashBlock(`<div class="my-3 rounded-xl bg-[#111318] text-zinc-100 border border-border-dark overflow-hidden">${label}<pre class="p-3.5 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed"><code>${escapeHtml(code.replace(/\n$/, ''))}</code></pre></div>`);
        });

        preprocessed = preprocessed.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) =>
            stashBlock(`<div class="my-2.5 overflow-x-auto py-1 text-center">${renderMathHtml(tex, true)}</div>`)
        );

        const lines = preprocessed.split('\n');
        const out = [];
        let i = 0;

        while (i < lines.length) {
            const line = lines[i];
            const trimmed = line.trim();

            if (!trimmed) {
                i++;
                continue;
            }

            const blockMatch = trimmed.match(/^@@BLOCK_(\d+)@@$/);
            if (blockMatch) {
                out.push(blockTokens[Number(blockMatch[1])] || '');
                i++;
                continue;
            }

            // Headings
            const hMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
            if (hMatch) {
                const level = hMatch[1].length;
                const cls = level <= 2 ? 'text-base font-bold mt-4 mb-1.5 text-text-light dark:text-text-dark' : 'text-sm font-bold mt-3 mb-1 text-primary';
                out.push(`<h${Math.min(level + 2, 6)} class="${cls}">${formatInlineText(hMatch[2])}</h${Math.min(level + 2, 6)}>`);
                i++;
                continue;
            }

            // Markdown table
            if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().includes('|') && /-{2,}/.test(lines[i + 1])) {
                const tLines = [];
                while (i < lines.length && lines[i].trim().startsWith('|')) {
                    tLines.push(lines[i]);
                    i++;
                }
                out.push(renderMarkdownTable(tLines));
                continue;
            }

            // Unordered list
            if (/^[-*•]\s+/.test(trimmed)) {
                const items = [];
                while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
                    items.push(lines[i].replace(/^\s*[-*•]\s+/, ''));
                    i++;
                }
                out.push(`<ul class="list-disc pl-5 my-2 space-y-1.5 text-sm leading-relaxed">${items.map((it) => `<li>${formatInlineText(it)}</li>`).join('')}</ul>`);
                continue;
            }

            // Ordered list
            if (/^\d+[.)]\s+/.test(trimmed)) {
                const items = [];
                while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
                    items.push(lines[i].replace(/^\s*\d+[.)]\s+/, ''));
                    i++;
                }
                out.push(`<ol class="list-decimal pl-5 my-2 space-y-1.5 text-sm leading-relaxed">${items.map((it) => `<li>${formatInlineText(it)}</li>`).join('')}</ol>`);
                continue;
            }

            // Paragraph (consume until blank line or structural block)
            const pLines = [];
            while (
                i < lines.length &&
                lines[i].trim() &&
                !/^@@BLOCK_\d+@@$/.test(lines[i].trim()) &&
                !/^#{1,4}\s+/.test(lines[i].trim()) &&
                !/^\s*[-*•]\s+/.test(lines[i]) &&
                !/^\s*\d+[.)]\s+/.test(lines[i]) &&
                !(lines[i].trim().startsWith('|') && i + 1 < lines.length && /-{2,}/.test(lines[i + 1]))
            ) {
                pLines.push(lines[i].trim());
                i++;
            }
            const joined = pLines.join(' ');
            const formatted = formatInlineText(joined);
            if (/^\*\*Final Answer/i.test(joined)) {
                out.push(`<div class="mt-3 p-3 rounded-xl border border-green-500/30 bg-green-50 dark:bg-green-900/20 text-sm leading-relaxed">${formatted}</div>`);
            } else {
                out.push(`<p class="my-1.5 text-sm leading-relaxed">${formatted}</p>`);
            }
        }

        // Restore any inline block tokens left inside paragraphs
        return out.join('\n').replace(/@@BLOCK_(\d+)@@/g, (_, idx) => blockTokens[Number(idx)] || '');
    }

    // ── Data Loaders ────────────────────────────────────────────────────────
    async function fetchJsonSafe(url, errorLabel) {
        const attempt = async (targetUrl) => {
            const res = await fetch(targetUrl, { cache: 'no-store' });
            const raw = await res.text();
            if (!res.ok) {
                throw new Error(`${errorLabel} (HTTP ${res.status})`);
            }
            const trimmed = raw.trim();
            if (!trimmed) {
                throw new Error(`${errorLabel} (empty response)`);
            }
            return JSON.parse(trimmed);
        };

        try {
            return await attempt(url);
        } catch (firstErr) {
            const sep = url.includes('?') ? '&' : '?';
            return attempt(`${url}${sep}_cb=${Date.now()}`);
        }
    }

    async function loadCatalog() {
        if (_cache.catalog) return _cache.catalog;
        if (_cache.catalogPromise) return _cache.catalogPromise;

        _cache.catalogPromise = fetchJsonSafe('./data/catalog.json', 'Failed to load study catalog')
            .then((data) => {
                _cache.catalog = data;
                return data;
            })
            .finally(() => {
                _cache.catalogPromise = null;
            });
        return _cache.catalogPromise;
    }

    async function loadSubjectData(slug) {
        if (_cache.subjects.has(slug)) return _cache.subjects.get(slug);
        if (_cache.subjectPromises.has(slug)) return _cache.subjectPromises.get(slug);

        const p = fetchJsonSafe(`./data/subjects/${encodeURIComponent(slug)}.json`, `Subject data not found: ${slug}`)
            .then((data) => {
                _cache.subjects.set(slug, data);
                return data;
            })
            .finally(() => {
                _cache.subjectPromises.delete(slug);
            });
        _cache.subjectPromises.set(slug, p);
        return p;
    }

    async function loadPaperSolution(driveUrlOrId) {
        const id = extractDriveId(driveUrlOrId);
        if (!id) throw new Error('Invalid paper identifier');
        if (_cache.solutions.has(id)) return _cache.solutions.get(id);
        if (_cache.solutionPromises.has(id)) return _cache.solutionPromises.get(id);

        const p = (async () => {
            const catalog = await loadCatalog();
            const entry = catalog.fileToPaper?.[id];
            const targetId = entry?.solutionFileId || id;
            const data = await fetchJsonSafe(
                `./data/solutions/${encodeURIComponent(targetId)}.json`,
                `Solution not yet indexed for ${id}`
            );
            _cache.solutions.set(id, data);
            return data;
        })().finally(() => {
            _cache.solutionPromises.delete(id);
        });

        _cache.solutionPromises.set(id, p);
        return p;
    }

    // ── Supabase Stats & Mistake Reporting ──────────────────────────────────
    async function rpc(fnName, body) {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
            method: 'POST',
            headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body || {}),
        });
        const raw = await res.text();
        if (!res.ok) throw new Error(`RPC ${fnName} failed (${res.status})`);
        return raw.trim() ? JSON.parse(raw) : null;
    }

    async function callTrackInteraction(filePath, action) {
        const res = await fetch(`${SUPABASE_URL}/functions/v1/track-interaction`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apikey: SUPABASE_ANON_KEY,
                Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            },
            body: JSON.stringify({ file_path: filePath, action }),
        });
        const raw = await res.text();
        let data = {};
        try {
            data = raw.trim() ? JSON.parse(raw) : {};
        } catch {
            data = {};
        }
        return { ok: res.ok, status: res.status, data };
    }

    function shouldCountSolutionView(solutionKey, now = Date.now()) {
        const lsKey = `sol_viewed_${solutionKey}`;
        const raw = localStorage.getItem(lsKey);
        if (!raw) return true;
        try {
            const parsed = JSON.parse(raw);
            return !parsed || typeof parsed.timestamp !== 'number' || (now - parsed.timestamp > VIEW_COOLDOWN_MS);
        } catch {
            return true;
        }
    }

    async function fetchSolutionStats(solutionKey) {
        try {
            const res = await fetch(
                `${SUPABASE_URL}/rest/v1/solution_stats?solution_key=eq.${encodeURIComponent(solutionKey)}&select=*`,
                {
                    cache: 'no-store',
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
                    },
                }
            );
            if (!res.ok) return null;
            const raw = await res.text();
            const rows = raw.trim() ? JSON.parse(raw) : [];
            return rows?.[0] || { solution_key: solutionKey, views_count: 0, helpful_count: 0, issue_votes: 0 };
        } catch {
            return null;
        }
    }

    async function fetchAllMockStats() {
        const map = {};
        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/mock_stats?select=*`, {
                cache: 'no-store',
                headers: {
                    apikey: SUPABASE_ANON_KEY,
                    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
                },
            });
            if (res.ok) {
                const raw = await res.text();
                const rows = raw.trim() ? JSON.parse(raw) : [];
                rows.forEach((r) => {
                    map[r.subject_slug] = r;
                });
            }
        } catch {
            // graceful offline fallback
        }
        return map;
    }

    async function recordSolutionView(solutionKey) {
        const now = Date.now();
        if (!shouldCountSolutionView(solutionKey, now)) {
            const existing = await fetchSolutionStats(solutionKey);
            if (!existing || Number(existing.views_count || 0) > 0) {
                return existing;
            }
        }

        try {
            const edge = await callTrackInteraction(solutionKey, 'sol_view');
            if (edge.ok && edge.data?.stats) {
                localStorage.setItem(`sol_viewed_${solutionKey}`, JSON.stringify({ timestamp: now }));
                return edge.data.stats;
            }
            if (edge.status === 429) {
                return fetchSolutionStats(solutionKey);
            }
            // Fall back to direct RPC if older track-interaction deployment returns 400 Invalid parameters
            if (edge.status === 400) {
                const rows = await rpc('record_solution_view', { p_key: solutionKey });
                const row = Array.isArray(rows) ? rows[0] : rows;
                if (row) localStorage.setItem(`sol_viewed_${solutionKey}`, JSON.stringify({ timestamp: now }));
                return row;
            }
        } catch {
            try {
                const rows = await rpc('record_solution_view', { p_key: solutionKey });
                const row = Array.isArray(rows) ? rows[0] : rows;
                if (row) localStorage.setItem(`sol_viewed_${solutionKey}`, JSON.stringify({ timestamp: now }));
                return row;
            } catch {
                // ignore when offline
            }
        }
        return fetchSolutionStats(solutionKey);
    }

    async function toggleSolutionVote(solutionKey, targetVote) {
        const lsKey = `sol_vote_${solutionKey}`;
        let prev = localStorage.getItem(lsKey);
        if (prev === 'true') prev = targetVote;

        // Enforce identical single-vote constraint as PaperStats (must undo before switching)
        if (prev && prev !== targetVote) {
            alert('Please undo your previous vote first by clicking it again.');
            return { blocked: true, activeVote: prev };
        }

        const isUndo = prev === targetVote;
        const edgeAction = isUndo ? `undo_sol_${targetVote}` : `sol_${targetVote}`;
        const rpcAction = isUndo ? `undo_${targetVote}` : targetVote;

        const rollbackLocal = () => {
            if (prev) localStorage.setItem(lsKey, prev);
            else localStorage.removeItem(lsKey);
        };

        if (isUndo) {
            localStorage.removeItem(lsKey);
        } else {
            localStorage.setItem(lsKey, targetVote);
        }

        const nextActiveVote = isUndo ? null : targetVote;

        try {
            const edge = await callTrackInteraction(solutionKey, edgeAction);
            if (edge.ok) {
                return { row: edge.data?.stats || null, activeVote: nextActiveVote };
            }
            if (edge.status === 429) {
                if (!isUndo) rollbackLocal();
                alert(edge.data?.error || 'Please undo your previous vote first by clicking it again.');
                return { blocked: true, row: await fetchSolutionStats(solutionKey), activeVote: localStorage.getItem(lsKey) };
            }
            if (edge.status === 400) {
                const rows = await rpc('vote_solution', { p_key: solutionKey, p_vote: rpcAction });
                return { row: Array.isArray(rows) ? rows[0] : rows, activeVote: nextActiveVote };
            }
            rollbackLocal();
            return { error: edge.data?.error || `HTTP ${edge.status}`, row: await fetchSolutionStats(solutionKey), activeVote: localStorage.getItem(lsKey) };
        } catch {
            try {
                const rows = await rpc('vote_solution', { p_key: solutionKey, p_vote: rpcAction });
                return { row: Array.isArray(rows) ? rows[0] : rows, activeVote: nextActiveVote };
            } catch (e) {
                rollbackLocal();
                return { error: e.message, row: await fetchSolutionStats(solutionKey), activeVote: localStorage.getItem(lsKey) };
            }
        }
    }

    async function recordMockActivity(subjectSlug, action) {
        try {
            const rows = await rpc('record_mock_activity', { p_slug: subjectSlug, p_action: action });
            return Array.isArray(rows) ? rows[0] : rows;
        } catch {
            return null;
        }
    }

    async function submitSolutionReport(solutionKey, questionRef, reason, details) {
        return rpc('submit_solution_report', {
            p_key: solutionKey,
            p_question_ref: questionRef || 'General',
            p_reason: reason || 'other',
            p_details: details,
        });
    }

    // ── Deterministic PRNG for Seeded Mock Shuffling ────────────────────────
    function makeRng(seed) {
        let s = (Number(seed) || 1) % 2147483647;
        if (s <= 0) s += 2147483646;
        return () => {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    // ── Variable-Marks Normalized Pattern Calculator ────────────────────────
    // Combines 30M, 45M, 60M, 100M papers fairly via % mark shares per paper.
    function computeNormalizedTopicWeights(subjectData, { includeBacklogs = true, selectedUnits = null } = {}) {
        const papers = (subjectData.papers || []).filter((p) =>
            includeBacklogs ? true : !String(p.examType || '').toLowerCase().includes('backlog')
        );
        const activePapers = papers.length > 0 ? papers : (subjectData.papers || []);
        const unitAllow = selectedUnits && selectedUnits.length > 0 ? new Set(selectedUnits) : null;

        const unitStats = new Map();
        const topicStats = new Map();
        const paperCount = activePapers.length || 1;

        activePapers.forEach((p, idx) => {
            const totalMarks = Number(p.maximumMarks) || (p.questions || []).reduce((acc, q) => acc + (Number(q.marks) || 0), 0) || 1;
            const paperWeightMultiplier = (p.examType || '').toLowerCase().includes('end') ? 1.15 : 1.0;
            const seenUnitsInPaper = new Set();
            const seenTopicsInPaper = new Set();

            // Adjust raw marks in OR pairs by counting half share per alternative so total share stays ~100%
            const orGroupCounts = {};
            (p.questions || []).forEach((q) => {
                if (q.orGroup) orGroupCounts[q.orGroup] = (orGroupCounts[q.orGroup] || 0) + 1;
            });

            (p.questions || []).forEach((q) => {
                const u = q.unit || 'General Syllabus';
                const t = q.topic || u;
                if (unitAllow && !unitAllow.has(u)) return;

                const effectiveMarks = (Number(q.marks) || 0) / (q.orGroup ? (orGroupCounts[q.orGroup] || 1) : 1);
                const sharePct = (effectiveMarks / totalMarks) * 100;

                if (!unitStats.has(u)) {
                    unitStats.set(u, { unit: u, weightedShareSum: 0, totalWeight: 0, appearances: 0, questionCount: 0, pyqMarks: [] });
                }
                const us = unitStats.get(u);
                us.weightedShareSum += sharePct * paperWeightMultiplier;
                us.questionCount += 1;
                us.pyqMarks.push(Number(q.marks) || 0);
                if (!seenUnitsInPaper.has(u)) {
                    us.appearances += 1;
                    seenUnitsInPaper.add(u);
                }

                const tKey = `${u}:::${t}`;
                if (!topicStats.has(tKey)) {
                    topicStats.set(tKey, { unit: u, topic: t, weightedShareSum: 0, appearances: 0, questionCount: 0, tiers: [] });
                }
                const ts = topicStats.get(tKey);
                ts.weightedShareSum += sharePct * paperWeightMultiplier;
                ts.questionCount += 1;
                if (q.tier) ts.tiers.push(q.tier);
                if (!seenTopicsInPaper.has(tKey)) {
                    ts.appearances += 1;
                    seenTopicsInPaper.add(tKey);
                }
            });
        });

        const totalUnitShare = [...unitStats.values()].reduce((s, u) => s + u.weightedShareSum, 0) || 1;
        const normalizedUnits = [...unitStats.values()]
            .map((u) => ({
                unit: u.unit,
                weightPct: Math.round((u.weightedShareSum / totalUnitShare) * 1000) / 10,
                frequencyPct: Math.round((u.appearances / paperCount) * 100),
                appearances: u.appearances,
                totalPapers: paperCount,
                questionCount: u.questionCount,
            }))
            .sort((a, b) => b.weightPct - a.weightPct);

        const normalizedTopics = [...topicStats.values()]
            .map((t) => ({
                unit: t.unit,
                topic: t.topic,
                weightPct: Math.round((t.weightedShareSum / totalUnitShare) * 1000) / 10,
                frequencyPct: Math.round((t.appearances / paperCount) * 100),
                appearances: t.appearances,
                totalPapers: paperCount,
                questionCount: t.questionCount,
            }))
            .sort((a, b) => b.weightPct - a.weightPct || b.appearances - a.appearances);

        return {
            analyzedCount: activePapers.length,
            observedMarks: [...new Set(activePapers.map((p) => Number(p.maximumMarks)).filter(Boolean))].sort((a, b) => a - b),
            units: normalizedUnits,
            topics: normalizedTopics,
        };
    }

    // ── Blueprint Planner for Arbitrary Target Marks (30M, 45M, 60M, Custom) ─
    function planSectionSlots(targetMarks, customSplit = null) {
        const total = Math.max(10, Math.min(120, Math.round(Number(targetMarks) || 45)));

        if (customSplit && customSplit.shortCount >= 0 && customSplit.longCount >= 1) {
            const sSum = customSplit.shortCount * customSplit.shortMarks;
            const lSum = customSplit.longCount * customSplit.longMarks;
            if (sSum + lSum === total) {
                return buildSlotsFromCounts(customSplit.shortCount, customSplit.shortMarks, customSplit.longCount, customSplit.longMarks);
            }
        }

        // Exact presets matching Symbiosis exam formats cleanly
        const PRESETS = {
            10: { sC: 2, sM: 2, lC: 1, lM: 6 },
            15: { sC: 3, sM: 2, lC: 1, lM: 9 },
            20: { sC: 2, sM: 2, lC: 2, lM: 8 },
            25: { sC: 5, sM: 2, lC: 3, lM: 5 },
            30: { sC: 5, sM: 2, lC: 4, lM: 5 },
            45: { sC: 5, sM: 2, lC: 5, lM: 7 },
            50: { sC: 5, sM: 2, lC: 5, lM: 8 },
            60: { sC: 5, sM: 2, lC: 5, lM: 10 },
            75: { sC: 5, sM: 3, lC: 6, lM: 10 },
            100: { sC: 10, sM: 2, lC: 8, lM: 10 },
        };

        if (PRESETS[total]) {
            const p = PRESETS[total];
            return buildSlotsFromCounts(p.sC, p.sM, p.lC, p.lM);
        }

        // General solver for ANY custom total (guarantees Part A + Part B sum === total)
        const sM = total >= 70 ? 3 : 2;
        const targetLongMarks = Math.round(total * 0.78);
        const lC = Math.max(2, Math.min(8, Math.round(targetLongMarks / (total >= 55 ? 10 : total >= 35 ? 7 : 5))));
        // Find shortCount such that remainder divides cleanly or stays balanced across Part B
        let best = null;
        for (let sc = 2; sc <= 8; sc++) {
            const rem = total - sc * sM;
            if (rem < 8) continue;
            const baseLong = Math.floor(rem / lC);
            const extra = rem % lC;
            if (baseLong >= 4 && baseLong <= 14) {
                best = { sc, sM, baseLong, extra, lC };
                if (extra === 0) break;
            }
        }
        if (!best) {
            return [{ part: 'Part B', marks: total, preferredTier: 'long' }];
        }
        const shortSlots = Array.from({ length: best.sc }, () => ({ part: 'Part A', marks: best.sM, preferredTier: 'short' }));
        const longSlots = Array.from({ length: best.lC }, (_, idx) => {
            const m = best.baseLong + (idx < best.extra ? 1 : 0);
            return { part: 'Part B', marks: m, preferredTier: m >= 7 ? 'long' : 'medium' };
        });
        return [...shortSlots, ...longSlots];
    }

    function buildSlotsFromCounts(sC, sM, lC, lM) {
        const slots = [];
        for (let i = 0; i < sC; i++) slots.push({ part: 'Part A', marks: sM, preferredTier: 'short' });
        for (let i = 0; i < lC; i++) slots.push({ part: 'Part B', marks: lM, preferredTier: lM >= 7 ? 'long' : 'medium' });
        return slots;
    }

    function recommendDurationMinutes(targetMarks) {
        if (targetMarks <= 15) return 45;
        if (targetMarks <= 30) return 60;
        if (targetMarks <= 50) return 90;
        if (targetMarks <= 75) return 150;
        return 180;
    }

    // ── Smart Mock Assembler (Normalizes across 30M/45M/60M & Filters) ───────
    function assembleAdaptiveMock(subjectData, options = {}) {
        const {
            targetMarks = subjectData.defaultTargetMarks || 45,
            durationMinutes = null,
            selectedUnits = null,
            sourceMode = 'hybrid', // 'hybrid' | 'variants-only' | 'pyqs-only'
            difficulty = 'balanced', // 'balanced' | 'high-yield' | 'hard'
            includeBacklogs = true,
            seed = Date.now(),
            setTitle = null,
        } = options;

        const rng = makeRng(seed);
        const norm = computeNormalizedTopicWeights(subjectData, { includeBacklogs, selectedUnits });
        const slots = planSectionSlots(targetMarks);
        const actualMarks = slots.reduce((s, sl) => s + sl.marks, 0);
        const unitAllow = selectedUnits && selectedUnits.length > 0 ? new Set(selectedUnits) : null;

        // Gather question pool with metadata
        const allPyqs = [];
        const rawPapers = subjectData.papers || [];
        const activePoolPapers = includeBacklogs
            ? rawPapers
            : rawPapers.filter((p) => !String(p.examType || '').toLowerCase().includes('backlog'));
        (activePoolPapers.length > 0 ? activePoolPapers : rawPapers).forEach((p) => {
            (p.questions || []).forEach((q, qi) => {
                allPyqs.push({
                    ...q,
                    id: `pyq_${p.clusterId}_${qi}`,
                    sourceType: 'pyq',
                    sourceLabel: `${p.examType} (${p.examDate || p.batch || 'Archive'}, ${p.maximumMarks}M)`,
                    originalMarks: Number(q.marks) || 5,
                    difficulty: q.difficulty || (q.tier === 'long' ? 'Medium' : 'Easy'),
                });
            });
        });

        const allVariants = (subjectData.variantQuestions || []).map((v, vi) => ({
            ...v,
            id: v.id || `var_${vi}`,
            sourceType: 'variant',
            sourceLabel: `Pattern Practice (${v.difficulty || 'Medium'})`,
            originalMarks: Number(v.baseMarks) || (v.tier === 'short' ? 2 : v.tier === 'medium' ? 5 : 8),
        }));

        let pool = [];
        if (sourceMode === 'variants-only') pool = [...allVariants, ...allPyqs];
        else if (sourceMode === 'pyqs-only') pool = [...allPyqs, ...allVariants];
        else pool = [...allVariants, ...allPyqs];

        let unitFiltered = unitAllow ? pool.filter((q) => unitAllow.has(q.unit)) : pool;
        let usedCrossUnitFallback = false;
        if (unitFiltered.length < slots.length && pool.length > unitFiltered.length) {
            unitFiltered = pool;
            usedCrossUnitFallback = true;
        }

        const weightByUnit = new Map(norm.units.map((u) => [u.unit, u.weightPct]));
        const weightByTopic = new Map(norm.topics.map((t) => [`${t.unit}:::${t.topic}`, t.weightPct]));

        const picked = [];
        const usedIds = new Set();
        const usedConceptStems = new Set();
        const unitUsedCounts = new Map();

        slots.forEach((slot, idx) => {
            const candidates = unitFiltered.filter((q) => !usedIds.has(q.id));
            if (candidates.length === 0) return;

            const scored = candidates.map((q) => {
                let score = 10;
                // Tier alignment
                if (q.tier === slot.preferredTier) score += 26;
                else if (slot.preferredTier === 'long' && q.tier === 'medium') score += 12;
                else if (slot.preferredTier === 'medium' && q.tier === 'long') score += 14;
                else if (slot.preferredTier === 'short' && q.tier === 'medium') score += 5;
                else score -= 10;

                // Topic frequency & historical mark percentage
                const uWeight = weightByUnit.get(q.unit) || 10;
                const tWeight = weightByTopic.get(`${q.unit}:::${q.topic}`) || 5;
                score += uWeight * 0.65 + tWeight * 0.9;

                // Balance coverage across units inside the same mock paper
                const uAlready = unitUsedCounts.get(q.unit) || 0;
                score -= uAlready * 14;

                // Source & difficulty preferences
                if (sourceMode === 'hybrid' && q.sourceType === 'variant') score += 6;
                if (sourceMode === 'variants-only' && q.sourceType === 'variant') score += 25;
                if (sourceMode === 'pyqs-only' && q.sourceType === 'pyq') score += 25;

                if (difficulty === 'high-yield') score += tWeight * 0.8;
                if (difficulty === 'hard' && q.difficulty === 'Hard') score += 16;

                // Deduplicate very similar concept questions in one exam
                const stem = (q.topic || q.questionText || '').toLowerCase().slice(0, 32);
                if (usedConceptStems.has(stem)) score -= 35;

                // Small seeded randomness for Set variation
                score += rng() * 14;
                return { q, score };
            });

            scored.sort((a, b) => b.score - a.score);
            const chosen = scored[0].q;

            usedIds.add(chosen.id);
            usedConceptStems.add((chosen.topic || chosen.questionText || '').toLowerCase().slice(0, 32));
            unitUsedCounts.set(chosen.unit, (unitUsedCounts.get(chosen.unit) || 0) + 1);

            const scaleNote = chosen.originalMarks !== slot.marks
                ? `Adapted from ${chosen.originalMarks}M question to fit ${actualMarks}M pattern (${slot.marks}M depth)`
                : null;

            picked.push({
                qNo: idx + 1,
                part: slot.part,
                marks: slot.marks,
                unit: chosen.unit || 'Syllabus Core',
                topic: chosen.topic || 'Core Concept',
                tier: chosen.tier || slot.preferredTier,
                difficulty: chosen.difficulty || 'Medium',
                sourceType: chosen.sourceType,
                sourceLabel: chosen.sourceLabel,
                scaleNote,
                questionText: chosen.questionText,
                solutionMarkdown: chosen.solutionMarkdown,
                commonMistakes: chosen.commonMistakes || null,
            });
        });

        // Sort cleanly: Part A first, then Part B, renumbered Q1..Qn
        picked.sort((a, b) => a.part.localeCompare(b.part) || a.marks - b.marks);
        picked.forEach((q, idx) => {
            q.qNo = idx + 1;
        });

        const partA = picked.filter((q) => q.part === 'Part A');
        const partB = picked.filter((q) => q.part !== 'Part A');

        return {
            title: setTitle || `${subjectData.title} — Practice Mock (${actualMarks} Marks)`,
            subjectSlug: subjectData.slug,
            subjectTitle: subjectData.title,
            codes: subjectData.codes || [],
            maximumMarks: actualMarks,
            durationMinutes: durationMinutes || recommendDurationMinutes(actualMarks),
            analyzedPapers: norm.analyzedCount,
            observedFormats: norm.observedMarks,
            usedCrossUnitFallback,
            sections: [
                ...(partA.length ? [{
                    name: 'Part A — Short Concept Checks',
                    rule: `Answer all ${partA.length} questions (${partA[0].marks} marks each)`,
                    totalMarks: partA.reduce((s, q) => s + q.marks, 0),
                }] : []),
                ...(partB.length ? [{
                    name: 'Part B — Analytical & Long Questions',
                    rule: `Answer all ${partB.length} questions`,
                    totalMarks: partB.reduce((s, q) => s + q.marks, 0),
                }] : []),
            ],
            questions: picked,
        };
    }

    // ── Shared Solution Drawer Modal (works on browse.html & index.html) ────
    let _modalState = { solutionKey: null, meta: null, stats: null, activeVote: null };

    function buildSolutionEmailUrl() {
        const m = _modalState.meta || {};
        const qRef = document.getElementById('sol-report-q')?.value.trim() || 'Not specified';
        const reason = document.getElementById('sol-report-reason')?.value || 'other';
        const details = document.getElementById('sol-report-details')?.value.trim() || '[Please describe the issue here]';
        const paperTitle = m.title || 'Worked Solution';
        const code = m.code || 'N/A';
        const pdfLink = m.driveId ? `https://drive.google.com/file/d/${m.driveId}/view` : 'N/A';

        const subject = encodeURIComponent(`SIT Archive - Solution Issue: ${paperTitle} (${code})`);
        const body = encodeURIComponent(
`Hi SIT Archive Team,

I would like to report an issue with a worked solution:

📄 Paper: ${paperTitle}
📝 Course Code: ${code}
📌 Exam Type: ${m.examType || 'N/A'}${m.maximumMarks ? ` (${m.maximumMarks} Marks)` : ''}
🔗 Original Paper PDF: ${pdfLink}
❓ Question #: ${qRef}
🏷️ Issue Type: ${reason}

🔴 Description:
${details}

Thank you!`
        );
        return `mailto:students.sit.archive@gmail.com?subject=${subject}&body=${body}`;
    }

    function updateSolutionEmailLink() {
        const el = document.getElementById('sol-report-email-link');
        if (el) el.href = buildSolutionEmailUrl();
    }

    function ensureSolutionModalDom() {
        if (document.getElementById('solution-modal')) return;
        const wrap = document.createElement('div');
        wrap.innerHTML = `
        <div id="solution-modal" class="hidden fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-4 bg-black/65 backdrop-blur-sm">
            <div style="max-height: min(92vh, 92dvh);" class="relative w-full max-w-4xl rounded-2xl bg-bg-light dark:bg-bg-dark-secondary border border-border-light dark:border-border-dark overflow-hidden flex flex-col shadow-2xl">
                <div class="shrink-0 flex items-start justify-between gap-2 sm:gap-3 p-3.5 sm:p-4 border-b border-border-light dark:border-border-dark bg-bg-light-secondary dark:bg-bg-dark-tertiary">
                    <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
                            <span id="sol-status-badge" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border border-amber-300/60 dark:border-amber-700/50">
                                <span class="material-symbols-outlined text-[13px]">smart_toy</span>
                                AI-Drafted Study Aid (Beta) — Double-Check Answers
                            </span>
                            <span id="sol-meta-pill" class="text-[11px] sm:text-xs text-text-light-muted dark:text-text-dark-muted"></span>
                        </div>
                        <h3 id="sol-modal-title" class="text-sm sm:text-lg font-bold truncate"></h3>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <a id="sol-practice-link" href="mocks.html" class="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary hover:text-white text-primary text-xs font-bold transition-colors whitespace-nowrap">
                            <span class="material-symbols-outlined text-[15px]">quiz</span>
                            Mock Tests
                        </a>
                        <button type="button" onclick="window.StudyHub.printModal()" class="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark hover:border-primary/50 text-xs font-semibold transition-colors" title="Print / Save as PDF">
                            <span class="material-symbols-outlined text-[15px]">print</span>
                            Print
                        </button>
                        <button type="button" onclick="window.StudyHub.closeSolutionModal()" class="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-bg-light-tertiary dark:hover:bg-bg-dark-secondary transition-colors" aria-label="Close solutions">
                            <span class="material-symbols-outlined text-[20px]">close</span>
                        </button>
                    </div>
                </div>

                <div id="sol-modal-body" class="flex-1 min-h-0 overflow-y-auto p-3.5 sm:p-6 space-y-4"></div>

                <div id="sol-modal-footer" class="shrink-0 border-t border-border-light dark:border-border-dark p-3 sm:px-6 bg-bg-light-secondary dark:bg-bg-dark-tertiary">
                    <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div class="flex flex-wrap items-center gap-1.5 sm:gap-3 text-text-light-muted dark:text-text-dark-muted">
                            <span class="inline-flex items-center gap-1">
                                <span class="material-symbols-outlined text-[15px]">visibility</span>
                                <span id="sol-views-count">0</span> views
                            </span>
                            <button type="button" id="sol-vote-up" onclick="window.StudyHub.handleModalVote('helpful')" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border-light dark:border-border-dark hover:border-green-500/50 transition-colors">
                                <span class="material-symbols-outlined text-[14px]">thumb_up</span>
                                Helpful (<span id="sol-helpful-count">0</span>)
                            </button>
                            <button type="button" id="sol-vote-down" onclick="window.StudyHub.handleModalVote('issue')" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border-light dark:border-border-dark hover:border-red-500/50 transition-colors">
                                <span class="material-symbols-outlined text-[14px]">thumb_down</span>
                                Needs Fix (<span id="sol-issue-count">0</span>)
                            </button>
                        </div>
                        <div class="flex items-center gap-2">
                            <button type="button" onclick="window.StudyHub.toggleReportBox()" class="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 font-semibold transition-colors">
                                <span class="material-symbols-outlined text-[15px]">flag</span>
                                Flag Error in Solution
                            </button>
                            <a id="sol-mobile-mock-link" href="mocks.html" class="sm:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary text-white font-bold">
                                Mocks
                            </a>
                        </div>
                    </div>

                    <form id="sol-report-form" class="hidden mt-3 pt-3 border-t border-border-light dark:border-border-dark space-y-2 max-h-[34vh] overflow-y-auto" onsubmit="event.preventDefault(); window.StudyHub.submitModalReport();">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input id="sol-report-q" type="text" placeholder="Question # (e.g., Q8 or Part B Q3)" oninput="window.StudyHub.updateSolutionEmailLink()" class="px-3 py-2 rounded-lg border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark text-xs" />
                            <select id="sol-report-reason" onchange="window.StudyHub.updateSolutionEmailLink()" class="px-3 py-2 rounded-lg border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark text-xs">
                                <option value="math_error">Math / Calculation Error</option>
                                <option value="wrong_answer">Wrong Final Answer / Concept</option>
                                <option value="missing_diagram">Needs Clearer Diagram</option>
                                <option value="ocr_typo">Question Text / Typo</option>
                                <option value="wrong_marks">Marks Mismatch</option>
                                <option value="other">Other Issue</option>
                            </select>
                        </div>
                        <div class="flex flex-col sm:flex-row gap-2">
                            <input id="sol-report-details" type="text" required minlength="5" maxlength="1000" placeholder="Briefly describe what looks wrong so we can fix it..." oninput="window.StudyHub.updateSolutionEmailLink()" class="flex-1 px-3 py-2 rounded-lg border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark text-xs" />
                            <div class="flex items-center gap-2">
                                <button type="submit" id="sol-report-submit" class="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold whitespace-nowrap">Submit Report</button>
                                <a id="sol-report-email-link" href="mailto:students.sit.archive@gmail.com" class="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark hover:border-primary/50 text-xs font-semibold whitespace-nowrap" title="Send via Email App">
                                    <span class="material-symbols-outlined text-[15px]">mail</span>
                                    <span>Email</span>
                                </a>
                            </div>
                        </div>
                        <p id="sol-report-msg" class="text-xs hidden"></p>
                    </form>
                </div>
            </div>
        </div>`;
        document.body.appendChild(wrap.firstElementChild);

        const modal = document.getElementById('solution-modal');
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeSolutionModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeSolutionModal();
        });
    }

    function updateModalStatsUi() {
        const s = _modalState.stats || { views_count: 0, helpful_count: 0, issue_votes: 0 };
        const vEl = document.getElementById('sol-views-count');
        const hEl = document.getElementById('sol-helpful-count');
        const iEl = document.getElementById('sol-issue-count');
        if (vEl) vEl.textContent = Number(s.views_count || 0).toLocaleString();
        if (hEl) hEl.textContent = Number(s.helpful_count || 0).toLocaleString();
        if (iEl) iEl.textContent = Number(s.issue_votes || 0).toLocaleString();

        const upBtn = document.getElementById('sol-vote-up');
        const dnBtn = document.getElementById('sol-vote-down');
        const active = _modalState.activeVote;
        if (upBtn) {
            upBtn.classList.toggle('border-green-500', active === 'helpful');
            upBtn.classList.toggle('text-green-600', active === 'helpful');
            upBtn.classList.toggle('font-bold', active === 'helpful');
            upBtn.classList.toggle('opacity-50', active === 'issue');
        }
        if (dnBtn) {
            dnBtn.classList.toggle('border-red-500', active === 'issue');
            dnBtn.classList.toggle('text-red-600', active === 'issue');
            dnBtn.classList.toggle('font-bold', active === 'issue');
            dnBtn.classList.toggle('opacity-50', active === 'helpful');
        }
    }

    async function openPaperSolution(driveUrlOrId, meta = {}) {
        ensureSolutionModalDom();
        const driveId = extractDriveId(driveUrlOrId);
        const modal = document.getElementById('solution-modal');
        const body = document.getElementById('sol-modal-body');
        const titleEl = document.getElementById('sol-modal-title');
        const metaEl = document.getElementById('sol-meta-pill');
        const practiceBtn = document.getElementById('sol-practice-link');
        const mobileMockLink = document.getElementById('sol-mobile-mock-link');

        document.getElementById('sol-report-form').classList.add('hidden');
        document.getElementById('sol-report-msg').classList.add('hidden');
        titleEl.textContent = meta.name || 'Loading Solutions...';
        metaEl.textContent = meta.code ? `${meta.code}` : '';
        body.innerHTML = `<div class="flex items-center justify-center py-14 text-sm text-text-light-muted dark:text-text-dark-muted gap-2"><span class="material-symbols-outlined animate-spin">progress_activity</span>Loading step-by-step solutions...</div>`;
        modal.classList.remove('hidden');

        try {
            await ensureKatex();
            const [catalog, sol] = await Promise.all([loadCatalog(), loadPaperSolution(driveId)]);
            const catalogInfo = catalog.fileToPaper?.[driveId] || {};
            const slug = sol.subjectSlug || catalogInfo.subjectSlug;
            const sKey = `paper:${sol.driveId || driveId}`;

            titleEl.textContent = `${sol.courseTitle || meta.name} — Worked Solutions`;
            metaEl.textContent = [
                sol.courseCode || meta.code,
                sol.maximumMarks ? `${sol.maximumMarks} Marks` : null,
                sol.durationMinutes ? `${sol.durationMinutes} min` : null,
                sol.examDate || null,
            ].filter(Boolean).join(' • ');

            if (slug) {
                const href = `mocks.html?subject=${encodeURIComponent(slug)}`;
                practiceBtn.href = href;
                practiceBtn.classList.remove('hidden');
                mobileMockLink.href = href;
            }

            const submitSolutionUrl = `submit.html?subject=${encodeURIComponent(sol.courseTitle || meta.name || '')}&code=${encodeURIComponent(sol.courseCode || meta.code || '')}&examType=${encodeURIComponent(sol.examType || '')}`;

            const sectionsBanner = (sol.sections && sol.sections.length)
                ? `<div class="flex flex-wrap gap-2">${sol.sections.map((sec) => `<span class="px-2.5 py-1 rounded-lg text-xs bg-bg-light-secondary dark:bg-bg-dark border border-border-light dark:border-border-dark"><strong>${escapeHtml(sec.name)}</strong>: ${escapeHtml(sec.rule || '')} (${sec.totalMarks}M)</span>`).join('')}</div>`
                : '';

            const qHtml = (sol.questions || []).map((q, idx) => `
                <div class="rounded-xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark overflow-hidden">
                    <div class="p-4 border-b border-border-light dark:border-border-dark bg-bg-light-secondary/60 dark:bg-bg-dark-tertiary/50">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="px-2 py-0.5 rounded bg-primary text-white text-xs font-bold">Q${escapeHtml(q.qNo ?? (idx + 1))}</span>
                                ${q.part ? `<span class="px-2 py-0.5 rounded bg-bg-light-tertiary dark:bg-bg-dark-secondary text-xs font-medium">${escapeHtml(q.part)}</span>` : ''}
                                ${q.unit ? `<span class="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium">${escapeHtml(q.unit)}</span>` : ''}
                                ${q.topic ? `<span class="px-2 py-0.5 rounded border border-border-light dark:border-border-dark text-xs text-text-light-muted dark:text-text-dark-muted">${escapeHtml(q.topic)}</span>` : ''}
                                ${q.orGroup ? `<span class="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 text-[11px] font-semibold">Choice ${escapeHtml(q.orGroup)}</span>` : ''}
                            </div>
                            <span class="text-xs font-bold text-primary whitespace-nowrap">${q.marks} Marks ${q.coTag ? `• ${escapeHtml(q.coTag)}` : ''}</span>
                        </div>
                        <div class="text-sm sm:text-[15px] font-medium text-text-light dark:text-text-dark">${renderStudyMarkdown(q.questionText)}</div>
                    </div>
                    <div class="p-4 space-y-3">
                        <div>${renderStudyMarkdown(q.solutionMarkdown)}</div>
                        ${q.commonMistakes ? `
                        <div class="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-300/60 dark:border-amber-700/40 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                            <span class="material-symbols-outlined text-[16px] shrink-0 mt-0.5">tips_and_updates</span>
                            <span><strong>Exam Tip:</strong> ${formatInlineText(q.commonMistakes)}</span>
                        </div>` : ''}
                    </div>
                </div>
            `).join('');

            body.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                    ${sectionsBanner || '<span></span>'}
                    <a href="https://drive.google.com/file/d/${encodeURIComponent(driveId)}/view" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-primary hover:underline font-semibold shrink-0">
                        <span class="material-symbols-outlined text-[15px]">open_in_new</span>
                        Open Original Question Paper PDF
                    </a>
                </div>
                ${qHtml}
                <div class="p-4 rounded-xl border border-dashed border-border-light dark:border-border-dark text-xs text-text-light-muted dark:text-text-dark-muted flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span>Have cleaner handwritten / topper notes for this paper? Submit them to upgrade this solution to <strong>Student Verified</strong>.</span>
                    <a href="${submitSolutionUrl}" class="inline-flex items-center gap-1 text-primary font-bold hover:underline shrink-0">
                        <span class="material-symbols-outlined text-[15px]">upload_file</span>
                        Contribute Solution PDF
                    </a>
                </div>
            `;

            _modalState.solutionKey = sKey;
            _modalState.meta = {
                title: sol.courseTitle || meta.name || '',
                code: sol.courseCode || meta.code || '',
                examType: sol.examType || '',
                maximumMarks: sol.maximumMarks || '',
                examDate: sol.examDate || '',
                driveId: sol.driveId || driveId || '',
                slug: slug || '',
            };
            let savedVote = localStorage.getItem(`sol_vote_${sKey}`);
            if (savedVote === 'true') savedVote = 'helpful';
            _modalState.activeVote = savedVote;
            updateSolutionEmailLink();
            _modalState.stats = await recordSolutionView(sKey);
            updateModalStatsUi();
        } catch (err) {
            _modalState.meta = {
                title: meta.name || '',
                code: meta.code || '',
                driveId: driveId || '',
            };
            updateSolutionEmailLink();
            body.innerHTML = `<div class="p-6 text-center text-sm text-text-light-muted dark:text-text-dark-muted">${escapeHtml(err.message)}. <a href="mocks.html" class="text-primary font-bold hover:underline">Open Mock & Solution Hub →</a></div>`;
        }
    }

    function closeSolutionModal() {
        const modal = document.getElementById('solution-modal');
        if (modal) modal.classList.add('hidden');
    }

    async function handleModalVote(type) {
        if (!_modalState.solutionKey) return;
        const prevVote = _modalState.activeVote;
        if (prevVote && prevVote !== type) {
            alert('Please undo your previous vote first by clicking it again.');
            return;
        }

        // Optimistic immediate UI update matching PaperStats behavior
        const s = { ...(_modalState.stats || { views_count: 0, helpful_count: 0, issue_votes: 0 }) };
        const isUndo = prevVote === type;
        if (isUndo) {
            if (type === 'helpful') s.helpful_count = Math.max(0, Number(s.helpful_count || 0) - 1);
            else s.issue_votes = Math.max(0, Number(s.issue_votes || 0) - 1);
            _modalState.activeVote = null;
        } else {
            if (type === 'helpful') s.helpful_count = Number(s.helpful_count || 0) + 1;
            else s.issue_votes = Number(s.issue_votes || 0) + 1;
            _modalState.activeVote = type;
        }
        _modalState.stats = s;
        updateModalStatsUi();

        const res = await toggleSolutionVote(_modalState.solutionKey, type);
        if (res.row) _modalState.stats = res.row;
        _modalState.activeVote = res.activeVote;
        updateModalStatsUi();
    }

    function toggleReportBox() {
        const form = document.getElementById('sol-report-form');
        const body = document.getElementById('sol-modal-body');
        if (!form) return;
        const willOpen = form.classList.contains('hidden');
        form.classList.toggle('hidden');
        if (willOpen) {
            updateSolutionEmailLink();
            requestAnimationFrame(() => {
                if (body) {
                    const offset = Math.min((form.offsetHeight || 110) + 12, 180);
                    body.scrollBy({ top: offset, behavior: 'smooth' });
                }
            });
        }
    }

    async function submitModalReport() {
        if (!_modalState.solutionKey) return;
        const qRef = document.getElementById('sol-report-q').value.trim();
        const reason = document.getElementById('sol-report-reason').value;
        const details = document.getElementById('sol-report-details').value.trim();
        const msgEl = document.getElementById('sol-report-msg');
        const btn = document.getElementById('sol-report-submit');

        btn.disabled = true;
        btn.textContent = 'Submitting...';
        try {
            await submitSolutionReport(_modalState.solutionKey, qRef, reason, details);
            msgEl.textContent = 'Reported! Thank you for helping keep SIT Archive solutions accurate.';
            msgEl.className = 'text-xs text-green-600 dark:text-green-400 font-semibold';
            msgEl.classList.remove('hidden');
            document.getElementById('sol-report-details').value = '';
        } catch (e) {
            msgEl.textContent = `Could not submit report: ${e.message}`;
            msgEl.className = 'text-xs text-red-500 font-semibold';
            msgEl.classList.remove('hidden');
        } finally {
            btn.disabled = false;
            btn.textContent = 'Submit Report';
        }
    }

    function printModal() {
        const bodyHtml = document.getElementById('sol-modal-body')?.innerHTML || '';
        const title = document.getElementById('sol-modal-title')?.textContent || 'SIT Archive Solutions';
        const w = window.open('', '_blank', 'width=900,height=700');
        if (!w) { window.print(); return; }
        w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
            <style>body{font-family:system-ui,-apple-system,sans-serif;max-width:820px;margin:24px auto;padding:0 16px;color:#111;line-height:1.5} pre{background:#f4f4f5;padding:10px;border-radius:6px;overflow-x:auto} table{border-collapse:collapse;width:100%;margin:8px 0} th,td{border:1px solid #d4d4d8;padding:6px 8px;text-align:left} h1{font-size:20px;border-bottom:2px solid #C8102E;padding-bottom:8px}</style>
            </head><body><h1>${escapeHtml(title)}</h1>${bodyHtml}</body></html>`);
        w.document.close();
        setTimeout(() => { w.focus(); w.print(); }, 500);
    }

    // Event delegation for any [data-solution-file] button on browse.html / index.html
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-solution-file]');
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        openPaperSolution(btn.dataset.solutionFile, {
            name: btn.dataset.solutionTitle || '',
            code: btn.dataset.solutionCode || '',
        });
    });

    window.StudyHub = {
        escapeHtml,
        extractDriveId,
        ensureKatex,
        renderStudyMarkdown,
        formatInlineText,
        loadCatalog,
        loadSubjectData,
        loadPaperSolution,
        fetchSolutionStats,
        fetchAllMockStats,
        recordSolutionView,
        toggleSolutionVote,
        recordMockActivity,
        submitSolutionReport,
        computeNormalizedTopicWeights,
        planSectionSlots,
        recommendDurationMinutes,
        assembleAdaptiveMock,
        openPaperSolution,
        closeSolutionModal,
        handleModalVote,
        toggleReportBox,
        submitModalReport,
        updateSolutionEmailLink,
        printModal,
    };
})();
