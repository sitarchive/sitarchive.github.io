/**
 * SIT Archive Theme Management
 * Handles dark/light theme toggle with localStorage persistence
 */

const THEME_KEY = 'sit-archive-theme';

// Run synchronously before the body loads to prevent FOUC
(function() {
    const saved = localStorage.getItem(THEME_KEY);
    const isDark = saved ? saved === 'dark' : false;
    document.documentElement.classList.toggle('dark', isDark);
})();

// Initialize theme on page load (for UI elements)
function initTheme() {
    const isDark = document.documentElement.classList.contains('dark');
    updateToggleIcon(isDark);
}

// Toggle between dark and light theme
function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    updateToggleIcon(isDark);
}

// Update the theme toggle button icon (desktop & mobile)
function updateToggleIcon(isDark) {
    const iconName = isDark ? 'light_mode' : 'dark_mode';
    const icon = document.getElementById('theme-icon');
    const iconMobile = document.getElementById('theme-icon-mobile');
    if (icon) icon.textContent = iconName;
    if (iconMobile) iconMobile.textContent = iconName;
}

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_KEY)) {
        document.documentElement.classList.toggle('dark', e.matches);
        updateToggleIcon(e.matches);
    }
});

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', initTheme);

// Also run immediately in case DOM is already loaded
if (document.readyState !== 'loading') {
    initTheme();
}


// ===== SUPABASE CONFIG =====
const VISITOR_SUPABASE_URL = 'https://etlkpjbsculcnrymhflw.supabase.co';
const VISITOR_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0bGtwamJzY3VsY25yeW1oZmx3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkyMTk4NjgsImV4cCI6MjEwNDc5NTg2OH0.PNdvzEujn7F5AJu-GK-5GyVshkZIF9jQAOOof8AiG84';

// ===== VISITOR COUNTER =====
const VISITOR_COOLDOWN_MS = 24 * 60 * 60 * 1000;

/**
 * Returns a canonical lowercase filename key for the current page (e.g. 'index.html', 'browse.html').
 */
function getCurrentPageKey() {
    const cleanPath = (window.location.pathname || '/').replace(/\/+$/, '');
    let page = cleanPath.split('/').pop() || 'index.html';
    if (!page.includes('.')) {
        page = page + '.html';
    }
    return page.toLowerCase();
}

/**
 * Checks whether more than 24 hours have elapsed since the last recorded visit for storageKey.
 */
function shouldCountVisit(storageKey, now) {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return true;
    try {
        const parsed = JSON.parse(raw);
        return !parsed || typeof parsed.timestamp !== 'number' || (now - parsed.timestamp > VISITOR_COOLDOWN_MS);
    } catch (e) {
        return true;
    }
}

/**
 * Calls a Supabase visitor counter RPC and updates the target element.
 */
function fetchVisitorRpc(rpcName, payload, el) {
    fetch(`${VISITOR_SUPABASE_URL}/rest/v1/rpc/${rpcName}`, {
        method: 'POST',
        headers: {
            'apikey': VISITOR_SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${VISITOR_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload || {})
    })
    .then(r => {
        if (!r.ok) throw new Error('Visitor RPC failed');
        return r.json();
    })
    .then(count => {
        if (count != null && el) el.textContent = Number(count).toLocaleString();
    })
    .catch(() => {
        if (el) el.textContent = '—';
    });
}

/**
 * Initializes both site-wide and per-page 24-hour unique visitor counters.
 */
function initVisitorCounter() {
    const now = Date.now();

    const siteEl = document.getElementById('visitor-count');
    if (siteEl) {
        if (shouldCountVisit('sit_visited', now)) {
            localStorage.setItem('sit_visited', JSON.stringify({ timestamp: now }));
            fetchVisitorRpc('increment_visitors', {}, siteEl);
        } else {
            fetchVisitorRpc('get_visitors', {}, siteEl);
        }
    }

    const pageEl = document.getElementById('page-visitor-count');
    if (pageEl) {
        const pageKey = getCurrentPageKey();
        const pageStorageKey = `sit_visited_page_${pageKey}`;
        if (shouldCountVisit(pageStorageKey, now)) {
            localStorage.setItem(pageStorageKey, JSON.stringify({ timestamp: now }));
            fetchVisitorRpc('increment_page_visitors', { p_page: pageKey }, pageEl);
        } else {
            fetchVisitorRpc('get_page_visitors', { p_page: pageKey }, pageEl);
        }
    }
}
document.addEventListener('DOMContentLoaded', initVisitorCounter);
if (document.readyState !== 'loading') {
    initVisitorCounter();
}
