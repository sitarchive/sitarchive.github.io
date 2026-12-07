const CHANGELOG_DATA = [
    {
        "month": "December 2026",
        "subtitle": "Latest updates",
        "entries": [
            {
                "date": "Dec 7, 2026",
                "color": "blue",
                "icon": "verified_user",
                "badgeText": "Auth Update",
                "title": "Added @sit.ac.in Email Sign-In Support",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Expanded Google OAuth campus login support on <a class=\"text-primary hover:underline font-medium\" href=\"profile.html\">Profile</a> (<code>js/auth.js</code>) to allow <code class=\"text-xs bg-bg-light-secondary dark:bg-bg-dark-secondary px-1 py-0.5 rounded\">@sit.ac.in</code> accounts alongside <code class=\"text-xs bg-bg-light-secondary dark:bg-bg-dark-secondary px-1 py-0.5 rounded\">@sithyd.siu.edu.in</code>, <code class=\"text-xs bg-bg-light-secondary dark:bg-bg-dark-secondary px-1 py-0.5 rounded\">@sitpune.siu.edu.in</code>, and <code class=\"text-xs bg-bg-light-secondary dark:bg-bg-dark-secondary px-1 py-0.5 rounded\">@sitnagpur.siu.edu.in</code>, updated the allowed-domain pills, and handled non-branch quick-access links safely.</p>"
            },
            {
                "date": "Dec 6, 2026",
                "color": "emerald",
                "icon": "auto_awesome",
                "badgeText": "Major Feature & UI (Beta)",
                "title": "Mock Question Papers (Beta), Worked Solutions, Card Alignment & Fixes",
                "bodyHtml": "<ul class=\"list-disc list-inside text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li><strong>Mocks &amp; Solutions — Beta (<a class=\"text-primary hover:underline font-medium\" href=\"mocks.html\">Mocks</a>):</strong> Launched a cleaner, mobile-friendly Beta Study Hub covering 50 canonical subjects across 160 deduplicated exam sittings (mapping all 206 Drive PDFs), with 1,266 step-by-step PYQ solutions and 266 mock practice variants. Includes a minimal Mock Builder (30M/45M/60M/custom target marks scaled via normalized percentage unit weights, Study/Timed Exam mode, print views, and collapsible <em>Options</em>) plus Past Papers &amp; Topic Weightage breakdowns.</li><li><strong>Direct Solve Modal, JSON/SW Fix &amp; Aligned Feedback:</strong> Added <em>Solve</em> buttons on <a class=\"text-primary hover:underline font-medium\" href=\"index.html\">Home</a> and <a class=\"text-primary hover:underline font-medium\" href=\"browse.html\">Browse Papers</a>; fixed intermittent <code>JSON.parse</code> empty-response errors via request deduplication, cache-busted retries, and Network-First caching for JSON/JS in <code>sw.js</code> (<code>v10</code>); aligned solution view cooldowns (24h) and single-vote undo-first locks to match paper voting; and added smooth auto-scroll plus an email option when flagging issues inside the solution modal so questions above stay visible.</li><li><strong>Dynamic Email Issue Reporting:</strong> Updated <a class=\"text-primary hover:underline font-medium\" href=\"mocks.html\">Mocks</a> (per mock question, whole mock sheet, and archived past papers) and <a class=\"text-primary hover:underline font-medium\" href=\"index.html\">Home</a> cards to open pre-filled, URL-encoded <code>mailto:</code> reports dynamically with subject, codes, marks, seed/question context, and Drive links.</li><li><strong>Uniform Card Alignment, Mobile Polish &amp; Navbar Cleanup:</strong> Switched paper grids in <a class=\"text-primary hover:underline font-medium\" href=\"browse.html\">Browse</a> to a consistent 3-column desktop layout, placed the folder breadcrumb cleanly in the middle of every card, kept Exam Type badges and <em>Solve</em> / Preview / Download controls aligned on one non-wrapping row across Home, Browse, and <a class=\"text-primary hover:underline font-medium\" href=\"profile.html\">Profile</a> (with compact icon buttons below 768px down to 320px), moved <strong>Contributors</strong> inside <strong>More</strong>, and marked Mocks as <strong>Beta</strong> across all 15 site pages.</li><li><strong>Solution Drawer Layout &amp; Changelog Visual Polish:</strong> Locked the solution modal header and action footer with <code>shrink-0</code> (with dynamic viewport height and <code>min-h-0</code> scrolling body) so views, helpfulness votes, and <em>Flag Error in Solution</em> never clip or lose scrollability, centered the <a class=\"text-primary hover:underline font-medium\" href=\"changelog.html\">Changelog</a> timeline rail and hero glow, and refreshed the README changelog preview screenshot.</li><li><strong>Database Stats &amp; Edge Function Fix:</strong> Resolved PostgreSQL <code>42702</code> ambiguous column conflicts inside <code>record_solution_view</code>, <code>vote_solution</code>, and <code>record_mock_activity</code> RPCs, expanded <code>action_logs</code> constraints/indexing, deployed updated <code>track-interaction</code> live, and verified counters persist reliably across Supabase.</li><li><strong>Mobile KaTeX Math Wrapping &amp; Viewport Hardening:</strong> Scoped clean inline KaTeX text wrapping inside worked solution bullets while preserving horizontal scrollable display equations (<code>1em</code> on mobile) across <a class=\"text-primary hover:underline font-medium\" href=\"mocks.html\">Mocks</a> and solution modals, and bounded the <a class=\"text-primary hover:underline font-medium\" href=\"changelog.html\">Changelog</a> hero glow with <code>overflow-x-clip</code> for strict 360px/320px mobile responsiveness.</li><li><strong>Consistent Total-Visitors-Style Solution Views &amp; Votes:</strong> Matched solution views strictly to the <code>Total Visitors</code> 24-hour <code>localStorage</code> cooldown + atomic RPC flow across devices, reset modal counters immediately on paper switch, and added an in-flight vote mutex so Likes/Dislikes never randomly flicker or bounce by ±1 across networks or rapid taps.</li></ul>"
            },
            {
                "date": "Dec 4, 2026",
                "color": "indigo",
                "icon": "smartphone",
                "badgeText": "UI & Mobile Fixes",
                "title": "Mobile Layout, Scroll-Reveal & Donate Page Polish",
                "bodyHtml": "<ul class=\"list-disc list-inside text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li><strong>Zero Horizontal Overflow Down to 320px:</strong> Tightened mobile navbar logo, padding, and button gaps across all pages and added safe overflow guards on PR code blocks.</li><li><strong>Fixed Hidden Mobile Cards:</strong> Disabled initial scroll-reveal hiding on mobile viewports (<code>max-width: 767px</code>) and updated <code>js/animations.js</code> so highlight cards and sections on <a class=\"text-primary hover:underline font-medium\" href=\"donate.html\">Donate</a> and across the site never remain blank before scrolling.</li><li><strong>Donate Page &amp; Theme Toggle Sync:</strong> Adjusted mobile card spacing and metric badges on Donate, and updated <code>js/theme.js</code> so both desktop and mobile theme icons stay in sync.</li></ul>"
            },
            {
                "date": "Dec 4, 2026",
                "color": "teal",
                "icon": "visibility",
                "badgeText": "New Feature",
                "title": "Per-Page Visitor Counter Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Added per-page visitor tracking alongside the site-wide Total Visitors bar across every page. Powered by Supabase (<code>page_stats</code> table with strict page-path allowlist and non-negative <code>CHECK</code> constraints, plus <code>increment_page_visitors</code> / <code>get_page_visitors</code> RPCs) matching the existing 24-hour unique visit logic used for site totals, with trailing-slash URL normalization and unified legacy scripts under <code>js/theme.js</code>.</p>"
            },
            {
                "date": "Dec 4, 2026",
                "color": "blue",
                "icon": "edit_note",
                "badgeText": "Improvement",
                "title": "Submit Form Opened to All Institutes & Streams",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Converted Institute, Branch, Batch, and Semester on <a class=\"text-primary hover:underline font-medium\" href=\"submit.html\">Submit Papers</a> from fixed SIT-only dropdowns into free-text fields so students from Law, Business, and all Symbiosis institutes can submit papers directly.</p>"
            },
            {
                "date": "Dec 4, 2026",
                "color": "pink",
                "icon": "favorite",
                "badgeText": "New Page",
                "title": "Added Donate Page, Origin Story & Docs Sync",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Added a new <a class=\"text-primary hover:underline font-medium\" href=\"donate.html\">Donate page</a> placed right before More in the navigation bar across all pages, and updated <a class=\"text-primary hover:underline font-medium\" href=\"docs.html\">Docs</a>, <a class=\"text-primary hover:underline font-medium\" href=\"faq.html\">FAQ</a>, <a class=\"text-primary hover:underline font-medium\" href=\"about.html\">About</a>, <a class=\"text-primary hover:underline font-medium\" href=\"collaborate.html\">Collaborate</a>, <a class=\"text-primary hover:underline font-medium\" href=\"contributors.html\">Contributors</a>, and the README (with site screenshots). Documents the full journey since Jan 22, 2026 — starting with resilience after facing faculty rejection when we proposed this idea, months of brainstorming and building, support from the Examination Department, 20–30+ days spent just manually rescanning and uniquely renaming 206+ papers, creating and connecting the database for likes, visitors, bookmarks, sharing, and multi-campus sign-in (HYD/Pune/Nagpur), and expanding to other Symbiosis institutes — with optional support via <a class=\"text-primary hover:underline font-medium\" href=\"https://buymeatea.online/sonstellar969\" target=\"_blank\" rel=\"noopener noreferrer\">Buy Me a Tea</a> (UPI / Indian payments) and <a class=\"text-primary hover:underline font-medium\" href=\"https://github.com/sponsors/sonstellar969\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Sponsors</a> (international payments).</p>"
            }
        ]
    },
    {
        "month": "November 2026",
        "subtitle": "Recent updates",
        "entries": [
            {
                "date": "Nov 23, 2026",
                "color": "green",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "16 Mid-Sem Papers Added for CSE (2024-28 Batch)",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added and updated 16 Mid-Sem (Unit Test) question papers for CSE 2024-28 batch across Semesters 1, 2, and 5 with direct Google Drive links.</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">Semester 1 & 2</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>• Sem 1: Programming & Problem Solving, Mathematics-I, Critical Thinking, Chemistry, Basic Electrical & Electronics Engineering</li><li>• Sem 2: Statistics & Probability, Programming in C, Physics for Computer Engineers, Mathematics-II, Critical Thinking, Communication Skills</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">Semester 5</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>• Sem 5: Theory of Computation, Supervised Machine Learning & Advances, Intro to Image Processing, Design & Analysis of Algorithms, Computer Networks</li></ul></div></div>"
            },
            {
                "date": "Nov 23, 2026",
                "color": "blue",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "44 Mid-Sem Papers Added Across CST, CSE, AIML & CSE-AIML",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added and updated 44 Mid-Sem (Unit Test) question papers across multiple branches and batches with direct Google Drive view/download links.</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">CST (2024-28 Batch)</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>• Sem 1: Programming and Problem Solving, Physics for Computer Engineers, Mathematics-I, Critical Thinking, Communication Skills</li><li>• Sem 2: Statistics and Probability, Programming in C, Mathematics-II, Creative Thinking, Chemistry, Basic Electrical and Electronics Engineering</li><li>• Sem 5: Theory of Computation, Supervised Machine Learning and Advances, Introduction to Image Processing, Design and Analysis of Algorithms</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">CSE & CSE-AIML (2025-29 Batch)</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>• CSE Sem 3: Operating Systems, Discrete Mathematics, Data Structures, Data Base Management Systems</li><li>• CSE-AIML Sem 3: Probability and Random Processes, Design Thinking, Data Structures and Algorithms, Data Base Management Systems, Cyber Security</li></ul></div><div class=\"sm:col-span-2\"><h4 class=\"text-xs font-bold text-primary mb-2\">AIML (2024-28 Batch)</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>• Sem 1: Programming and Problem Solving, Linear Algebra, Introduction to AI and Python Programming, Entrepreneurship Venture, Critical Thinking, Chemistry, Basic Electrical and Electronics Engineering</li><li>• Sem 2: Statistics for Data Science, Programming in C, Physics, Creative Thinking, Communication Skills, Calculus</li><li>• Sem 5: Web Application Development, Natural Language Processing, Introduction to Image Processing, Digital Electronics and Logic Design, Deep Learning, Computer Networks, AI Ethics</li></ul></div></div>"
            }
        ]
    },
    {
        "month": "October 2026",
        "subtitle": "Recent updates",
        "entries": [
            {
                "date": "Oct 9, 2026",
                "color": "amber",
                "icon": "campaign",
                "badgeText": "Announcement",
                "title": "Help Us Rename SIT Archive!",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">We are planning to rename SIT Archive as the platform grows beyond SIT papers. A dismissible banner has been added to the top of all pages linking to a suggestion form. <a href=\"https://forms.gle/xu6izfSjESVAnkVi6\" target=\"_blank\" class=\"text-primary hover:underline\">Share your ideas here</a>.</p>"
            },

            {
                "date": "Oct 03, 2026",
                "color": "orange",
                "icon": "build",
                "badgeText": "Bug Fix",
                "title": "Changelog Page Mobile Nav Fix",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Fixed a structural HTML issue specific to the Changelog page where a duplicate wrapper element caused the mobile navigation icons (theme toggle, profile avatar, and hamburger menu) to be completely hidden on mobile devices.</p>"
            },
            {
                "date": "Oct 03, 2026",
                "color": "indigo",
                "icon": "smartphone",
                "badgeText": "UI/UX Update",
                "title": "Mobile Navigation Enhancements",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">We've completely smoothed out the mobile viewing experience with a polished navigation bar across all pages.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Fixed Layout Wrapping:</strong> Resolved formatting issues that caused the menu and profile icons to wrap to a second line or disappear entirely on mobile devices (including the Changelog page).</li><li><strong>Bigger Touch Targets:</strong> Increased and standardized the size of the hamburger menu and avatar icons so they are much easier to tap and perfectly aligned.</li></ul>"
            },
            {
                "date": "Oct 02, 2026",
                "color": "green",
                "icon": "verified_user",
                "badgeText": "Bug Fix",
                "title": "Auth & Session Stability",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">We've shipped critical patches to improve the stability of user sessions.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Fixed Random Logouts:</strong> Resolved an issue where a brief network timeout or database delay would permanently log you out. Your session is now preserved safely during connectivity drops.</li><li><strong>24-Hour Session Math:</strong> Fixed an invisible calculation bug that prevented the new 24-hour token expiration from being tracked accurately by the browser.</li></ul>"
            },
            {
                "date": "Oct 02, 2026",
                "color": "blue",
                "icon": "speed",
                "badgeText": "Performance & Polish",
                "title": "Codebase Audit & UI Enhancements",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">We completed a full codebase audit and implemented several optimizations to improve the user experience.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Eliminated Theme Flash:</strong> Fixed an issue where the site would briefly flash white before loading the dark theme. Dark mode now applies instantly.</li><li><strong>Smoother Animations:</strong> Enabled rich UI animations (tilt cards, magnetic buttons) across the site while respecting system 'prefers-reduced-motion' settings.</li><li><strong>Memory Optimization:</strong> Fixed a background event listener leak in the navigation menu to improve long-term browser performance.</li><li><strong>Data Consistency:</strong> Corrected subject naming (Computer Organization) for better search accuracy and cleaned up changelog history.</li></ul>"
            },
            {
                "date": "Oct 02, 2026",
                "color": "blue",
                "icon": "bug_report",
                "badgeText": "Bug Fix",
                "title": "Profile Page Loading Fix",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Fixed a race condition where the profile page would briefly flash the sign-in screen before loading your account, even when you were already logged in. The page now waits for session verification to complete before rendering, so you'll see your profile load cleanly every time.</p>"
            },
            {
                "date": "Oct 02, 2026",
                "color": "red",
                "icon": "security",
                "badgeText": "Security",
                "title": "OAuth Token URL Leak Prevention",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Fixed a security issue where the OAuth access token was briefly visible in the browser URL bar after login. The URL is now scrubbed instantly before the page renders, preventing token leakage if the URL is copied or shared.</p>"
            }
        ]
    },
    {
        "month": "September 2026",
        "subtitle": "Previous updates",
        "entries": [
            {
                "date": "Sep 30, 2026",
                "color": "amber",
                "icon": "bookmark",
                "badgeText": "UI Fix",
                "title": "Cloud-Only Bookmarks & History Sync",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-2\">Bookmarks and recently viewed history are now exclusively tied to your SIT account via Supabase. We completely removed local device storage to prevent sync issues across devices.</p><ul class=\"list-disc pl-5 mt-2 space-y-1 text-sm text-text-light-muted dark:text-text-dark-muted\"><li>Guests will now be prompted to sign in when attempting to bookmark papers.</li><li>Fixed a bug where icons wouldn't appear filled on the homepage upon reload.</li><li>Logging out instantly clears the UI to protect your privacy on shared devices.</li></ul>"
            },
            {
                "date": "Sep 30, 2026",
                "color": "blue",
                "icon": "bug_report",
                "badgeText": "Bug Fixes",
                "title": "Bookmarks Path Fix & Campus Login Domains",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Fixed an issue where clicking the folder icon on bookmarks or recently viewed papers would not open the correct folder. Also updated the allowed login domains to specifically require <code class=\"text-xs bg-bg-light-secondary dark:bg-bg-dark-secondary px-1 py-0.5 rounded\">.siu.edu.in</code> for all campuses (Hyderabad, Pune, Nagpur).</p>"
            },
            {
                "date": "Sep 30, 2026",
                "color": "emerald",
                "icon": "menu",
                "badgeText": "Hotfix",
                "title": "Mobile Navigation & Layout Fixes",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Fixed an HTML structure issue that caused the mobile hamburger menu to be hidden on smaller screens, and restored proper grid alignment on the Browse page.</p>"
            },
            {
                "date": "Sep 29, 2026",
                "color": "purple",
                "icon": "person",
                "badgeText": "New Feature",
                "title": "Cloud Sync & Accounts (Optional)",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">You can now sign in to SIT Archive to sync your bookmarks and recently viewed papers across all your devices. Sign-in is completely optional \u2014 the site works exactly as before without an account.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Google Sign-In:</strong> One-tap login with your Google account. No password required.</li><li><strong>Cloud Bookmarks:</strong> Bookmarks are now synced to the cloud for logged-in users and persist across devices.</li><li><strong>Cloud History:</strong> Your Recently Viewed papers are backed up to your account automatically.</li><li><strong>Profile Page:</strong> New dedicated profile page showing your bookmarks, history, and account settings.</li><li><strong>Nav Login Button:</strong> A sign-in button now appears in the navigation bar on all pages. When signed in, your avatar is shown instead.</li></ul>"
            },
            {
                "date": "Sep 29, 2026",
                "color": "green",
                "icon": "route",
                "badgeText": "Bug Fixes",
                "title": "Navigation & Preview Sync",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">We've resolved a few routing and state synchronization issues with the new Bookmarks and Recently Viewed features.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Homepage Previews Sync:</strong> Previewing a Trending or Recently Added paper directly from the homepage now correctly adds it to your Recently Viewed list.</li><li><strong>Navigation Bug Fixed:</strong> Fixed an issue where clicking on a Recently Viewed paper card would redirect to the homepage instead of navigating to the paper's specific folder.</li><li><strong>Robust Internal Routing:</strong> Upgraded the internal search and bookmark tracking to use strict database keys instead of display names, ensuring deeper stability when folder names change.</li></ul>"
            },
            {
                "date": "Sep 28, 2026",
                "color": "blue",
                "icon": "bug_report",
                "badgeText": "Bug Fixes",
                "title": "Mobile Viewport & Layout Fixes",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">We've rolled out a hotfix to address a few layout quirks on mobile devices and smaller screens.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Fixed Horizontal Scroll Bug:</strong> Resolved an issue where long text strings could cause the page to stretch wider than the screen on mobile devices, leading to a blank white gap on the right side.</li><li><strong>Smooth Hover States:</strong> Removed a jarring layout shift (shaking effect) that occasionally occurred when hovering over horizontal scrolling cards.</li><li><strong>Global Container Locks:</strong> Applied strict overflow constraints across the site to guarantee a rigid, app-like feel on iOS and Android browsers.</li></ul>"
            },
            {
                "date": "Sep 28, 2026",
                "color": "red",
                "icon": "bookmark",
                "badgeText": "New Features",
                "title": "Bookmarks & Recently Viewed",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">We've introduced two powerful new ways to keep track of your study materials across sessions without needing an account.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Bookmarks:</strong> Save your most important papers by clicking the bookmark icon on any paper card, including on the homepage. Access your personalized list instantly using the Bookmarks toggle on the browse page.</li><li><strong>Recently Viewed:</strong> Never lose track of what you were studying. The new Recently Viewed section automatically remembers the last 15 papers you've opened.</li><li><strong>Redesigned Cards:</strong> Recently Viewed cards now display the exact folder breadcrumb path and category pill so you always know which version of a paper you are looking at.</li><li><strong>Homepage Integration:</strong> The Trending and Recently Added sections on the homepage now fully support direct bookmarks and sharing.</li><li><strong>UI Refinements:</strong> Card titles and paths now wrap perfectly across the entire site to avoid truncation.</li></ul>"
            },
            {
                "date": "Sep 15, 2026",
                "color": "indigo",
                "icon": "rocket_launch",
                "badgeText": "Features & Fixes",
                "title": "Post-Maintenance Refinements & PWA Support",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Following our recent major maintenance window, we identified a few lingering structural issues. We've rolled out a comprehensive patch to resolve these while simultaneously introducing highly requested features.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Progressive Web App (PWA):</strong> The archive can now be installed directly to your device home screen for offline caching and a native app experience.</li><li><strong>Frictionless Sharing:</strong> Implemented a native Web Share API button on all paper cards, granting one-tap access to share via WhatsApp, Telegram, AirDrop, or your OS native share sheet.</li><li><strong>Empty Category Indicators:</strong> Semesters currently without uploaded papers now cleanly display a \"Coming Soon\" badge instead of leading to empty pages.</li><li><strong>Data Standardisation:</strong> Corrected residual typos in subject codes, standardised naming conventions for Mathematics papers, and repaired missing metadata on Mid-Sem exams.</li><li><strong>SEO Optimisation:</strong> Fixed malformed sitemap configurations to ensure better discoverability on search engines.</li><li><strong>Card Layout Fix:</strong> Resolved uneven paper card alignment across the browse grid, ensuring consistent vertical positioning of action buttons regardless of title length.</li><li><strong>Data Correction:</strong> Removed incorrectly categorised papers from CSE 2025-29 Semester 3 End-Sem pending verified uploads.</li><li><strong>Documentation:</strong> Updated the official developer documentation (docs.html) and README to reflect the new architecture and features.</li></ul>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "blue",
                "icon": "celebration",
                "badgeText": "Maintenance Complete",
                "title": "Major Fall Maintenance Concluded",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Between <strong>September 7th and September 14th</strong>, SIT Archive underwent a massive, scheduled maintenance operation. During this week-long period, we focused on stabilizing the core architecture and overhauling existing content.</p><div class=\"bg-background-light-alt dark:bg-background-dark-alt rounded-lg p-3 border border-border-light dark:border-border-dark\"><h4 class=\"text-xs font-bold text-primary mb-2 uppercase tracking-wider\">Maintenance Highlights</h4><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-2\"><li><strong>Massive Content Drop:</strong> Successfully processed and uploaded over <strong>130+ brand new question papers</strong> across all branches (CSE, AIML, CST) covering both End-Sem and Backlog categories.</li><li><strong>Global Link Audits:</strong> Verified and replaced dozens of stale or low-quality Google Drive links with high-definition, officially scanned versions.</li><li><strong>Structural Scaling:</strong> Completely restructured the database to effortlessly handle the influx of newly created Backlog categories and dual-attempt exam sets.</li><li><strong>Banner Removal:</strong> The persistent site-wide maintenance warning banner has now been formally lifted.</li></ul><p class=\"text-xs text-text-light-muted dark:text-text-dark-muted mt-3 italic\">Thank you for your patience while we fortified the archive for the upcoming academic year!</p></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "amber",
                "icon": "build",
                "badgeText": "Bug Fixes",
                "title": "Minor Nomenclature & Date Corrections",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Corrected several incorrectly labelled exam papers across the archive for better accuracy:</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">edit</span><strong>CSE 2024-28 (Sem 1):</strong> Renamed Mathematics I \"Set 1\" and \"Set 2\" to their proper exam months (Nov 2025 and May 2025 respectively).</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">edit</span><strong>AIML 2024-28 (Sem 1):</strong> Corrected the Linear Algebra backlog paper's exam month from Nov 2026 to June 2026.</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">edit</span><strong>AIML 2024-28 (Sem 3):</strong> Updated the subject name \"Probability for Data Science\" to the officially correct \"Probability and Random Processes\".</li></ul>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "blue",
                "icon": "computer",
                "badgeText": "CST Update",
                "title": "CST 2024-28 End-Sem Upgrades",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added and fully upgraded 17 End-Sem papers for the SIT Hyderabad CST 2024-28 batch across Semesters 1, 2, 3, and 4.</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1 & 2 End-Sem</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Programming and Problem Solving</li><li>\u2022 Physics for Computer Engineers</li><li>\u2022 Mathematics I</li><li>\u2022 Communication Skills</li><li>\u2022 Statistics and Probability</li><li>\u2022 Programming in C</li><li>\u2022 Mathematics II</li><li>\u2022 Chemistry</li><li>\u2022 Basic Electrical Engineering</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 3 & 4 End-Sem</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Sensors and Microcontrollers</li><li>\u2022 Programming Paradigms</li><li>\u2022 Discrete Mathematics</li><li>\u2022 Data Structures</li><li>\u2022 Computer Organisation</li><li>\u2022 Operating Systems</li><li>\u2022 Engineering Mathematics III</li><li>\u2022 Database Management Systems</li></ul></div></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "indigo",
                "icon": "computer",
                "badgeText": "CSE Update",
                "title": "CSE 2024-28 End-Sem Upgrades",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added and fully upgraded 17 End-Sem papers for the SIT Hyderabad CSE 2024-28 batch across Semesters 1, 2, 3, and 4.</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1 & 2 End-Sem</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Programming and Problem Solving</li><li>\u2022 Mathematics I</li><li>\u2022 Chemistry</li><li>\u2022 Basic Electrical Engineering</li><li>\u2022 Statistics and Probability</li><li>\u2022 Programming in C</li><li>\u2022 Physics for Computer Engineers</li><li>\u2022 Mathematics II</li><li>\u2022 Communication Skills</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 3 & 4 End-Sem</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Sensors and Microcontrollers</li><li>\u2022 Programming Paradigms</li><li>\u2022 Discrete Mathematics</li><li>\u2022 Data Structures</li><li>\u2022 Computer Organisation</li><li>\u2022 Operating Systems</li><li>\u2022 Engineering Mathematics III</li><li>\u2022 Database Management Systems</li></ul></div></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "teal",
                "icon": "auto_awesome",
                "badgeText": "End-Sem Update",
                "title": "CSE & CSE-AIML 2025-29 End-Sem Papers",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added and upgraded 18 End-Sem papers across CSE and CSE-AIML (2025-29 batch).</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">CSE Sem 1 & 2</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Fundamentals of Quantum Physics</li><li>\u2022 Digital Electronics and Logic Design</li><li>\u2022 Calculus</li><li>\u2022 Programming Paradigm and Problem Solving</li><li>\u2022 Software Engineering</li><li>\u2022 Python Programming</li><li>\u2022 Microcontrollers and Sensors</li><li>\u2022 Linear Algebra</li><li>\u2022 Computer Architecture and Organisation</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">CSE-AIML Sem 1 & 2</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Programming in C</li><li>\u2022 Linear Algebra</li><li>\u2022 Digital Electronics and Logic Design</li><li>\u2022 Chemistry</li><li>\u2022 Statistics for Data Science</li><li>\u2022 Self Management I</li><li>\u2022 Physics for Computer Engineers</li><li>\u2022 Intro to AI and Python Programming</li><li>\u2022 Calculus</li></ul></div></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "blue",
                "icon": "computer",
                "badgeText": "CST Update",
                "title": "CST 2024-28 Backlog Papers Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added 24 new Backlog question papers across Semesters 1, 2, and 3 for the CST 2024-28 batch.</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Programming and Problem Solving</li><li>\u2022 Physics for Computer Engineers (2x)</li><li>\u2022 Mathematics - I (3x)</li><li>\u2022 Communication Skills (3x)</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 2 & 3</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Statistics and Probability (2x)</li><li>\u2022 Programming in C (2x)</li><li>\u2022 Mathematics - II (2x)</li><li>\u2022 Chemistry (2x)</li><li>\u2022 Basic Electrical (2x)</li><li>\u2022 Sensors and Microcontrollers</li><li>\u2022 Programming Paradigms</li><li>\u2022 Discrete Mathematics</li><li>\u2022 Data Structures</li><li>\u2022 Computer Organisation</li></ul></div></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "pink",
                "icon": "psychology",
                "badgeText": "CSE-AIML Update",
                "title": "CSE-AIML 2025-29 Backlog Papers Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added and upgraded 4 Backlog papers for CSE-AIML 2025-29.</p><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Programming in C</li><li>\u2022 Linear Algebra</li><li>\u2022 Digital Electronics and Logic Design</li><li>\u2022 Chemistry</li></ul></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "indigo",
                "icon": "history",
                "badgeText": "CSE Update",
                "title": "CSE 2025-29 Backlog Papers Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added 1 new paper and upgraded 3 existing Backlog papers for CSE 2025-29.</p><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Programming Paradigm and Problem Solving</li><li>\u2022 Fundamentals of Quantum Physics</li><li>\u2022 Digital Electronics and Logic Design</li><li>\u2022 Calculus</li></ul></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "indigo",
                "icon": "history",
                "badgeText": "CSE Update",
                "title": "CSE 2024-28 Backlog Papers Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added 19 high-quality Backlog question papers for CSE 2024-28.</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Mathematics - I (3x)</li><li>\u2022 Chemistry (2x)</li><li>\u2022 Basic Electrical Engineering (3x)</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 2 & 3</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Statistics and Probability (2x)</li><li>\u2022 Programming in C (2x)</li><li>\u2022 Mathematics - II (3x)</li><li>\u2022 Probability for Data Science</li><li>\u2022 Database Concepts</li><li>\u2022 Data Structures and Algorithms</li><li>\u2022 Principles of Operating Systems</li><li>\u2022 Software Engineering</li></ul></div></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "red",
                "icon": "delete",
                "badgeText": "Content Removed",
                "title": "Removed Invalid Paper",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Completely removed the <strong>Design and Analysis of Algorithms (T7909)</strong> paper from the AIML 2024-28 Sem 4 End-Sem section as requested.</p>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "green",
                "icon": "library_books",
                "badgeText": "Massive Update",
                "title": "AIML 2024-28 End-Sem Papers Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Added 15 new high-quality End-Sem question papers for AIML 2024-28, spanning across Semesters 1, 2, 3, and 4. Several older papers were also upgraded.</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1 & 2</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Linear Algebra</li><li>\u2022 Intro to AI & Python</li><li>\u2022 Chemistry</li><li>\u2022 Basic Electrical Engineering</li><li>\u2022 Programming in C</li><li>\u2022 Statistics for Data Science</li><li>\u2022 Physics</li><li>\u2022 Communication Skills</li><li>\u2022 Calculus</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 3 & 4</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Probability for Data Science</li><li>\u2022 Database Concepts</li><li>\u2022 Data Structures and Algorithms</li><li>\u2022 Unsupervised Learning</li><li>\u2022 Supervised Machine Learning</li><li>\u2022 Discrete Mathematics</li></ul></div></div>"
            },
            {
                "date": "Sep 14, 2026",
                "color": "green",
                "icon": "link",
                "badgeText": "Content Update",
                "title": "Updated Paper Links",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Corrected the file link for the AIML Sem 3 Backlog paper: <strong>Data Structures and Algorithms</strong> to its proper, high-quality version.</p>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "blue",
                "icon": "rule",
                "badgeText": "CI Pipeline",
                "title": "Improved Duplicate Detection Workflow",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Upgraded the GitHub Actions CI script to intelligently handle duplicate papers. It now allows multiple Backlog attempts (e.g., Nov 2025 vs May 2025) while strictly enforcing replacement for exact-name duplicates to maintain repository quality. Duplicate Drive links are now gracefully handled as warnings.</p>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "green",
                "icon": "sync",
                "badgeText": "Bug Fix",
                "title": "Fixed Stale Download Counts on Homepage",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Resolved an issue where the \"Recently Added\" and \"Trending\" sections on the homepage were displaying stale or 0 download counts due to aggressive browser caching, and fixed a subsequent API bug that caused all counts to temporarily disappear. The stats now sync flawlessly with the live database.</p>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "purple",
                "icon": "format_textdirection_l_to_r",
                "badgeText": "UI Update",
                "title": "Improved Text Wrapping on Paper Cards",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Fixed an issue where extremely long paper names (like Introduction to Artificial Intelligence and Python Programming) were getting cut off. The text on all paper and folder cards across the entire site now properly wraps to multiple lines so you can read the full title.</p>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "blue",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "Massive Backlog Upload (AIML)",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Uploaded a huge batch of Backlog exam papers for the AIML 2024-28 batch across Semesters 1, 2, and 3. All attempts have been clearly labelled for easy studying.</p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\"><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1 Backlogs</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Linear Algebra (Nov '25, May '25, Nov '26)</li><li>\u2022 Intro to AI &amp; Python (Nov '25, May '25, June '26)</li><li>\u2022 Chemistry</li><li>\u2022 Basic Electrical Engineering</li></ul></div><div><h4 class=\"text-xs font-bold text-primary mb-2\">Sem 2 &amp; 3 Backlogs</h4><ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\"><li>\u2022 Statistics for Data Science (Nov '25, June '26)</li><li>\u2022 Calculus (Nov '25, June '26)</li><li>\u2022 Physics</li><li>\u2022 Programming in C</li><li>\u2022 Sem 3: Probability, DBMS, DSA</li></ul></div></div>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "amber",
                "icon": "brush",
                "badgeText": "UI Update",
                "title": "Card Layout & Voting Fixes",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Fixed an issue where older browsers aggressively cached the voting script, causing a false \"already voted\" alert when trying to undo a rating. Additionally, we cleaned up the paper cards by removing the faint separator line above the download statistics for a sleeker look.</p>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "amber",
                "icon": "build",
                "badgeText": "Bug Fixes",
                "title": "Visitor Counter & Newsletter Fixes",
                "bodyHtml": "<ul class=\"list-disc list-inside text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li><strong>24-Hour Visitor Expiry:</strong> Fixed an issue where repeat visits were permanently ignored. The site-wide visitor counter now resets its memory every 24 hours, meaning returning students will be correctly counted once per day.</li><li><strong>Newsletter Improvements:</strong> Fixed a bug in the automated newsletter that prevented the full update details from being included in the email body.</li></ul>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "pink",
                "icon": "undo",
                "badgeText": "New Feature",
                "title": "Interactive Rating System with Undo",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">You can now click your upvote or downvote again to <strong>undo</strong> it! This securely removes your vote from the server while still fundamentally blocking any spam or duplicate voting attempts. The UI now also properly highlights your active vote in green or red.</p>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "blue",
                "icon": "security",
                "badgeText": "Security & Analytics",
                "title": "Smart Trending, Visitor Counter, and Legal Updates",
                "bodyHtml": "<ul class=\"list-disc list-inside text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li><strong>Smart Trending Algorithm:</strong> The Trending Papers section now dynamically sorts the top 6 papers site-wide using a combined score of upvotes, downvotes, and downloads.</li><li><strong>Visitor Counter Restored:</strong> Fully migrated the site-wide visitor counter away from a deprecated public API to our secure Supabase backend.</li><li><strong>TOS & Privacy Policy:</strong> Updated legal documents to explicitly outline our fair use policy and explain our secure IP-based rate-limiting data collection.</li></ul>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "purple",
                "icon": "dashboard_customize",
                "badgeText": "UI Update",
                "title": "Homepage UI Overhaul",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">The 'Trending Papers' and 'Recently Added' sections on the homepage now use the rich paper card layout. They feature colored category badges, report flags, responsive mobile-first grid styling, and real-time community statistics.</p>"
            },
            {
                "date": "Sep 13, 2026",
                "color": "green",
                "icon": "analytics",
                "badgeText": "New Feature",
                "title": "Paper Analytics & Anti-Spam",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Added downloads tracking and an upvote/downvote rating system to all papers. To ensure data integrity, strict IP-based rate limiting and one-vote-per-paper restrictions have been implemented via secure Edge Functions.</p>"
            },
            {
                "date": "Sep 12, 2026",
                "color": "indigo",
                "icon": "mark_email_unread",
                "badgeText": "New Feature",
                "title": "Weekly Newsletter Subscription Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">You can now subscribe to get a single weekly email summarizing all new site updates, bug fixes, and uploaded question papers. Subscribe directly from the homepage! Every Sunday, you will receive a digest of everything that changed during the week.</p>"
            },
            {
                "date": "Sep 07, 2026",
                "color": "blue",
                "icon": "delete",
                "badgeText": "Site Update",
                "title": "Missing Page Removed",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">We have completely removed the <strong>What's Missing</strong> page. A huge thanks to the examination department for giving us access to all end-semester papers across all branches and semesters!</p>"
            }
        ]
    },
    {
        "month": "August 2026",
        "subtitle": "Previous updates",
        "entries": [
            {
                "date": "Aug 09, 2026",
                "color": "green",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "6 New Question Papers Uploaded",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">\n                                    Added new End-Sem and Mid-Sem papers for AIML 2024-28.\n                                </p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>\n                                        AIML 2024-28 Sem 1 End-Sem: Linear Algebra, Introduction to AI &amp; Python Programming, Chemistry, Basic Electrical and Electronics Engineering\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>\n                                        AIML 2024-28 Sem 4 End-Sem: Supervised Machine Learning\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">quiz</span>\n                                        AIML 2024-28 Sem 4 Mid-Sem: Design and Analysis of Algorithms\n                                    </li>\n</ul>"
            }
        ]
    },
    {
        "month": "July 2026",
        "subtitle": "Previous updates",
        "entries": [
            {
                "date": "Jul 30, 2026",
                "color": "purple",
                "icon": "badge",
                "badgeText": "Contributors",
                "title": "1 More Contributor Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">24070722005 &middot; AIML &middot; 2024-28 - thank you!</p>"
            },
            {
                "date": "Jul 30, 2026",
                "color": "green",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "11 New Question Papers Uploaded",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">\n                                    Added new Backlog and End-Sem papers across CSE, CST, and AIML branches.\n                                </p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">history</span>\n                                        CST & CSE 2024-28 Sem 3 Backlog: Discrete Mathematics, Programming Paradigms, Data Structures, Sensors and Microcontrollers\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">history</span>\n                                        CST & CSE 2024-28 Sem 2 Backlog: Statistics and Probability\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>\n                                        AIML 2024-28 Sem 4 End-Sem: Design and Analysis of Algorithms, Unsupervised Learning\n                                    </li>\n</ul>"
            },
            {
                "date": "Jul 21, 2026",
                "color": "green",
                "icon": "school",
                "badgeText": "Polish",
                "title": "Favicon Added, Scroll-Reveal Audited Site-Wide",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Small polish pass after yesterday's mobile bug hunt.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">school</span>Added a favicon (browser tab icon) - the site never had one</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">verified</span>Audited every page for the same growing-list scroll-reveal pattern that broke July's changelog section - the three spots that were actually at risk (changelog months, What's Missing branch groups, Contributors cards) were already fixed; everything else is fixed-size content, and the site-wide threshold fix from yesterday now protects all of it regardless</li></ul>"
            },
            {
                "date": "Jul 21, 2026",
                "color": "red",
                "icon": "bug_report",
                "badgeText": "Bug Fix",
                "title": "Actual Fix: July Section Invisible on Real Mobile Chrome",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Confirmed via testing on multiple real Android/Chrome devices (not reproducible in desktop or simulated-mobile testing) that switching to \"Desktop site\" mode fixed it - pointing at a scroll-reveal animation, not a data or network issue.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">bug_report</span>Each month's whole block still faded in via scroll-reveal, gated on 10% of its own height being visible at once. July's block has grown tall enough (many entries) that 10% of it may never be visible in one screenful on a phone, especially since it's the first thing on the page with no scroll to trigger a recalculation - so it could stay stuck invisible. Shorter blocks (June, January) crossed that threshold reliably, which is why only July was ever affected</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">construction</span>Removed the scroll-reveal from month blocks entirely, and lowered the site-wide reveal threshold from 10% to \"any pixel visible\" so this can't recur for any element that grows tall over time (also applied to What's Missing's per-branch groups, which had the same pattern)</li></ul>"
            },
            {
                "date": "Jul 21, 2026",
                "color": "blue",
                "icon": "hourglass_top",
                "badgeText": "Bug Fix",
                "title": "Real Root Cause: Blank Content Was a Slow-Connection Loading Gap, Not a Bug",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Follow-up after the previous fix didn't actually resolve what was being seen on a real phone. Turned out the page itself was fine - on a slow connection, scrolling down before the changelog data (and its supporting CSS/JS) finished downloading meant the timeline briefly showed nothing at all, which looked like missing entries rather than a page still loading.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">progress_activity</span>Changelog, What's Missing, and Contributors now show a spinner with \"Loading...\" instead of a blank area while their data loads, so a slow connection reads as \"still loading\" instead of \"broken\"</li></ul>"
            },
            {
                "date": "Jul 21, 2026",
                "color": "amber",
                "icon": "smartphone",
                "badgeText": "Bug Fix",
                "title": "Fixed Changelog Entries Not Fully Showing on Mobile",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">Every changelog entry had a scroll-reveal fade-in with a staggered delay based on its position in the list. With July alone now at 28 entries, that delay stacked up to several seconds for the entries furthest down - on a quick mobile scroll, later entries could still be mid-fade (or not yet triggered) and looked like they were missing entirely. Removed the per-entry animation so all entries render immediately visible regardless of list length. Applied the same fix to the Contributors page for the same reason - it grows the same way.</p>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "purple",
                "icon": "badge",
                "badgeText": "Contributors",
                "title": "1 More Contributor Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">25070725015 &middot; CSE AIML &middot; 2025-29 - thank you!</p>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "purple",
                "icon": "badge",
                "badgeText": "Contributors",
                "title": "3 More Contributors Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Thanks to three more students for sending in papers. Contributors are listed in the order they were added, oldest first.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">badge</span>24070724005 &middot; CST &middot; 2024-28</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">badge</span>24070724019 &middot; CST &middot; 2024-28</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">badge</span>25070721055 &middot; CSE &middot; 2025-29</li></ul>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "purple",
                "icon": "volunteer_activism",
                "badgeText": "New Page",
                "title": "Contributors Page Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">New <a href=\"contributors.html\" class=\"font-medium text-primary hover:underline\">Contributors</a> page recognizing students who've sent in question papers, listed by roll number plus branch and batch (not full name, to keep things privacy-conscious since papers are usually shared informally rather than through a form that asks permission to publish a name). Linked in the nav on every page. Starts empty and gets filled in manually as contributors are identified.</p>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "blue",
                "icon": "expand_more",
                "badgeText": "UI",
                "title": "Nav Cleaned Up with a \"More\" Menu",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">With Missing and Contributors added, the top nav had grown to 11 items and was getting tight on smaller desktop screens. Collaborate, About Us, FAQ, Docs, and Feedback are now grouped under a \"More\" dropdown, leaving Home, Browse Papers, Submit Papers, Missing, Contributors, and Changelog directly visible. Mobile menu keeps everything visible as a flat list with a \"More\" divider, since a dropdown-inside-a-dropdown isn't worth the extra tap there.</p>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "green",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "2 More Papers Added to CSE AIML 2025-29 Sem 2",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">CSE AIML 2025-29 Sem 2 End-Sem now has 5 papers.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>Self Management I</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>Physics for Computer Engineers</li></ul>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "amber",
                "icon": "smartphone",
                "badgeText": "Bug Fix",
                "title": "Mobile: \"Browse All\" Link and Preview Button on Recently Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Two gaps in the homepage's Recently Added section, reported from mobile testing.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">visibility_off</span>The \"Browse all\" link next to the Recently Added heading was hidden on mobile by mistake - it's now visible on every screen size</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">visibility</span>Recently Added cards were missing the Preview button that Browse Papers cards have - added the same preview modal here too, so you can glance at a paper straight from the homepage</li></ul>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "green",
                "icon": "menu_book",
                "badgeText": "Docs Update",
                "title": "Docs Updated for New Features, Layout Fixes",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Housekeeping pass after today's feature additions.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">menu_book</span>Docs page now covers shareable Browse links, the Preview button, Download Entire Semester, and has a new \"What's Missing\" section; also fixed a stale branch list that was missing AIML</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">space_bar</span>Fixed excessive spacing between the homepage's Recently Added section and How It Works below it</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">smartphone</span>Fixed a mobile layout bug in the PDF preview modal where a long paper title could push the Download/Close buttons off-screen</li></ul>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "blue",
                "icon": "visibility",
                "badgeText": "New Feature",
                "title": "PDF Preview, Recently Added Widget, and Whole-Semester Downloads",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">A round of quality-of-life features for actually finding and using papers.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">visibility</span>Every paper card on Browse now has a Preview button that opens the PDF in an on-page modal, so you can glance at it without leaving the site. Download still works exactly as before</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">folder_zip</span>Semesters whose papers live together in one Drive folder now show a \"Download Entire Semester\" button that opens that folder directly, so Drive's own zip-download can grab everything at once (rolling out per-semester as folders are made public)</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">new_releases</span>Homepage now has a Recently Added section showing the latest papers uploaded, pulled straight from the data</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">rule</span>Added an automated duplicate-entry check (alongside the existing link checker) that catches the same paper or Drive link accidentally listed twice before it ships</li></ul>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "purple",
                "icon": "checklist",
                "badgeText": "Refinement",
                "title": "\"What's Missing\" Curated to Real Gaps, Added to Every Page's Nav",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">Follow-up on the What's Missing page from earlier today, based on actual known gaps rather than a blind scan of empty folders.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">checklist</span>The page previously auto-flagged every empty folder in the data, including future semesters nobody has reached yet and Mid-Sem categories nobody tracks. It's now a hand-curated list of exactly 22 categories that genuinely still need papers \u2014 including a few that are partially filled, not just fully empty</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">menu</span>Added the Missing link to the navigation on every page (not just Browse), desktop and mobile</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">smartphone</span>Verified the mobile menu still opens/closes correctly on every page after the nav change</li></ul>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "green",
                "icon": "travel_explore",
                "badgeText": "New Feature",
                "title": "Shareable Browse Links, \"What's Missing\" Page, and Search Visibility",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">More improvements aimed directly at making it easier to find papers and know what still needs uploading.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">link</span>Browse Papers now syncs your current folder to the URL, so links can be shared or bookmarked directly to a specific institute/branch/batch/semester/category, and refreshing the page no longer resets you to the top</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">travel_explore</span>New What's Missing page lists every subject/semester/category that still has zero papers, with a one-click button to submit the one you have</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">manage_search</span>Added a sitemap, robots.txt, canonical URLs, and social preview (Open Graph/Twitter) tags across every page so the archive is easier to find via search and looks right when shared as a link</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">rule</span>Removed \"Internals\" and \"Supplementary\" from the Submit page's exam type options \u2014 they weren't real categories anywhere on the site, so picking them had nowhere to go; \"Backlog\" covers the same case</li></ul>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "blue",
                "icon": "auto_fix_high",
                "badgeText": "Enhancement",
                "title": "Empty Categories Now Prompt Uploads, Submit Form Fixed, Link Monitoring Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">A round of site improvements focused on closing gaps in the browse and submit flow, plus new automation to keep links healthy.</p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\"><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">upload_file</span>Empty semester/category folders on Browse now show a \"Submit a Paper\" button that deep-links to the submit form with institute, branch, batch, semester, and type pre-filled</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">bug_report</span>Fixed the Submit page: added the missing \"Backlog\" exam type and \"AIML\" branch options, which existed in the archive but couldn't be selected when submitting a new paper</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">link</span>Added an automated weekly check (plus on every papers update) that verifies every paper's Google Drive link is still live, opening an issue if any break</li><li class=\"flex items-center gap-2\"><span class=\"material-symbols-outlined text-[14px] text-primary\">data_object</span>This changelog is now generated from a single data file instead of hand-written HTML, so future entries are far less error-prone</li></ul>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "amber",
                "icon": "update",
                "badgeText": "Announcement",
                "title": "Hero Badge Updated: 2026 Papers Are Here",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    The status badge on the homepage and About page now reads\n                                    <span class=\"font-medium text-text-light dark:text-text-dark\">\"Now with 2026\n                                        papers\"</span>, replacing the earlier \"Updating with 2026 papers soon\"\n                                    message, since 2026 papers have started being uploaded.\n                                </p>"
            },
            {
                "date": "Jul 20, 2026",
                "color": "green",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "19 New Question Papers Uploaded",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">\n                                    Added new End-Sem and Backlog papers across CSE, CSE AIML, and CST branches,\n                                    spanning multiple semesters and batches.\n                                </p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">history</span>\n                                        CSE 2025-29 Sem 1 Backlog: Fundamentals of Quantum Physics, Digital\n                                        Electronics and Logic Design, Calculus\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>\n                                        CSE 2025-29 Sem 2 End-Sem: CAO, Linear Algebra, Microcontrollers and Sensors,\n                                        Python Programming, Software Engineering\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>\n                                        CSE 2024-28 Sem 4 End-Sem: Operating Systems, Engineering Mathematics-III,\n                                        Database Management Systems\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>\n                                        CST 2024-28 Sem 4 End-Sem: Operating Systems, Engineering Mathematics-III,\n                                        Database Management Systems\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>\n                                        CSE AIML 2025-29 Sem 2 End-Sem: Statistics for Data Science, Introduction to\n                                        AI and Python Programming, Calculus\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">history</span>\n                                        CSE AIML 2025-29 Sem 1 Backlog: Digital Electronics and Logic Design,\n                                        Chemistry\n                                    </li>\n</ul>"
            },
            {
                "date": "Jul 11, 2026",
                "color": "purple",
                "icon": "account_tree",
                "badgeText": "Structure Update",
                "title": "Full 8-Semester Structure & Backlog Category Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">\n                                    Every existing batch across CSE, CSE AIML, AIML, and CST now has all 8 semesters\n                                    scaffolded, and every semester includes an <span class=\"font-medium text-text-light dark:text-text-dark\">End-Sem</span>, <span class=\"font-medium text-text-light dark:text-text-dark\">Mid-Sem (Unit\n                                        Tests)</span>, and new <span class=\"font-medium text-text-light dark:text-text-dark\">Backlog</span>\n                                    category. Empty categories are ready and will be filled in as more papers are\n                                    uploaded.\n                                </p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">folder</span>\n                                        CSE (2024-28, 2025-29), CSE AIML (2025-29), AIML (2024-28), CST (2024-28) \u2192\n                                        Sem 1-8\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">history</span>\n                                        Backlog category added alongside End-Sem and Mid-Sem in every semester\n                                    </li>\n</ul>"
            }
        ]
    },
    {
        "month": "June 2026",
        "subtitle": "Latest updates",
        "entries": [
            {
                "date": "Jun 7, 2026",
                "color": "orange",
                "icon": "space_bar",
                "badgeText": "Bug Fix",
                "title": "Nav Spacing Fixed \u2014 Theme Toggle Gap Corrected",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Fixed excessive gap between the last nav link (\"Feedback\") and the theme toggle\n                                    button. Restored the original <code class=\"text-xs bg-bg-light-tertiary dark:bg-bg-dark-tertiary px-1 rounded\">justify-between</code>\n                                    layout on the outer nav container and reverted the desktop nav to <code class=\"text-xs bg-bg-light-tertiary dark:bg-bg-dark-tertiary px-1 rounded\">gap-8</code>\n                                    spacing, matching the original design. Also fixed correct nav link order across all 11 pages.\n                                </p>"
            },
            {
                "date": "Jun 7, 2026",
                "color": "blue",
                "icon": "phone_iphone",
                "badgeText": "Bug Fix",
                "title": "Mobile Layout & Performance Fixes",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Fixed two <a class=\"text-primary hover:underline font-medium\" href=\"docs.html\">Docs\n                                        page</a> mobile issues: (1) Nav was missing\n                                    <code class=\"text-xs bg-bg-light-tertiary dark:bg-bg-dark-tertiary px-1 rounded\">hidden md:flex</code>\n                                    so all desktop links showed on mobile causing horizontal overflow \u2014 rebuilt the nav\n                                    with proper responsive structure and logo. (2) The\n                                    <code class=\"text-xs bg-bg-light-tertiary dark:bg-bg-dark-tertiary px-1 rounded\">pre</code>\n                                    folder-tree code block was pushing the flex layout wider than the viewport \u2014 fixed\n                                    by adding\n                                    <code class=\"text-xs bg-bg-light-tertiary dark:bg-bg-dark-tertiary px-1 rounded\">min-w-0</code>\n                                    to the main flex item so code blocks scroll horizontally instead of expanding the\n                                    page. Also disabled heavy GPU animations (blur orbs, dot grid) on mobile to fix\n                                    homepage scroll lag.\n                                </p>"
            },
            {
                "date": "Jun 7, 2026",
                "color": "purple",
                "icon": "animation",
                "badgeText": "Enhancement",
                "title": "Rich Animations Added Site-Wide",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Added a full suite of animations inspired by Linear, Vercel, and Stripe \u2014 ambient\n                                    cursor glow, animated scroll progress bar, card spotlight (mouse-tracking inner glow),\n                                    smooth page transitions, staggered folder card reveals on Browse, floating gradient\n                                    orbs in the hero, button shimmer streaks, an animated live-status dot in the footer,\n                                    and auto scroll-reveal on sections across all 11 pages.\n                                </p>"
            },
            {
                "date": "Jun 7, 2026",
                "color": "green",
                "icon": "group_add",
                "badgeText": "New Feature",
                "title": "Collaborate Page Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Added a new <a class=\"text-primary hover:underline font-medium\" href=\"collaborate.html\">Collaborate page</a> for\n                                    students and developers who want to contribute to SIT Archive on GitHub. Includes a\n                                    full step-by-step guide (fork, clone, branch, edit, commit, PR, review), code\n                                    blocks, tips for smooth contributions, and a direct link to the repository. Added to\n                                    the nav and footer across all pages.\n                                </p>"
            },
            {
                "date": "Jun 7, 2026",
                "color": "green",
                "icon": "rate_review",
                "badgeText": "New Feature",
                "title": "Feedback Page Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Students can now submit feedback, report bugs, request missing papers, or share\n                                    suggestions directly via the new <a class=\"text-primary hover:underline font-medium\" href=\"feedback.html\">Feedback page</a>. The form\n                                    opens your email client with everything pre-filled \u2014 just hit send. Added to the nav\n                                    and footer across all pages.\n                                </p>"
            },
            {
                "date": "Jun 6, 2026",
                "color": "green",
                "icon": "people",
                "badgeText": "New Feature",
                "title": "Visitor Counter Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Added a live visitor counter bar at the top of all pages. The counter tracks unique\n                                    session-based visits and is displayed site-wide with the matching theme.\n                                </p>"
            },
            {
                "date": "Jun 6, 2026",
                "color": "amber",
                "icon": "update",
                "badgeText": "Announcement",
                "title": "2026 Papers Coming Soon",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Updated the status badge across all pages to reflect that 2026 exam papers are\n                                    currently being collected and will be uploaded soon. The hero badge now reads\n                                    \"Updating with 2026 papers soon\".\n                                </p>"
            }
        ]
    },
    {
        "month": "January 2026",
        "subtitle": "Recent updates",
        "entries": [
            {
                "date": "Jan 26, 2026",
                "color": "blue",
                "icon": "library_add",
                "badgeText": "Mass Update",
                "title": "Comprehensive Paper Addition",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">\n                                    Added 16+ new papers and updated links for CST, CSE, and AIML branches (2024-28\n                                    Batch).\n                                </p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\">\n<div>\n<h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1 (Mid &amp; End)</h4>\n<ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li>\u2022 Mathematics-I (Mid/End)</li>\n<li>\u2022 Programming &amp; Problem Solving</li>\n<li>\u2022 Critical Thinking</li>\n<li>\u2022 Basic Electrical Engineering</li>\n</ul>\n</div>\n<div>\n<h4 class=\"text-xs font-bold text-primary mb-2\">Sem 2 (Mid &amp; End)</h4>\n<ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li>\u2022 Programming in C (End)</li>\n<li>\u2022 Basic Electrical Engineering (Mid)</li>\n</ul>\n</div>\n</div>"
            },
            {
                "date": "Jan 26, 2026",
                "color": "red",
                "icon": "cleaning_services",
                "badgeText": "Cleanup",
                "title": "Removed Placeholder Entries",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Removed 3 CST Sem 1 entries that had no links available yet (Programming &amp; Problem\n                                    Solving End-Sem, Basic Electrical End-Sem &amp; Mid-Sem).\n                                </p>"
            },
            {
                "date": "Jan 26, 2026",
                "color": "green",
                "icon": "add",
                "badgeText": "New Branch",
                "title": "AIML Branch Added",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">\n                                    Added new AIML branch under SIT Hyderabad with 2024-28 batch.\n                                </p><ul class=\"text-sm text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">folder</span>\n                                        AIML \u2192 2024-28 \u2192 Sem 1, 2, 3, 4\n                                    </li>\n<li class=\"flex items-center gap-2\">\n<span class=\"material-symbols-outlined text-[14px] text-primary\">description</span>\n                                        Sem 2 End-Sem: Programming in C\n                                    </li>\n</ul>"
            },
            {
                "date": "Jan 26, 2026",
                "color": "blue",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "CST 2024-28 Sem 1 & 2 Papers",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">\n                                    Added multiple papers for CST branch Semester 1 and 2.\n                                </p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\">\n<div>\n<h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1 End-Sem</h4>\n<ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li>\u2022 Mathematics-I</li>\n<li>\u2022 Programming and Problem Solving</li>\n<li>\u2022 Basic Electrical and Electronics Engineering</li>\n</ul>\n</div>\n<div>\n<h4 class=\"text-xs font-bold text-primary mb-2\">Sem 1 Mid-Sem</h4>\n<ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li>\u2022 Basic Electrical and Electronics Engineering</li>\n<li>\u2022 Critical Thinking</li>\n<li>\u2022 Programming and Problem Solving</li>\n<li>\u2022 Mathematics-I</li>\n</ul>\n</div>\n</div>"
            },
            {
                "date": "Jan 25, 2026",
                "color": "blue",
                "icon": "upload_file",
                "badgeText": "Papers Added",
                "title": "CSE 2024-28 Sem 2 & 3 Papers",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted mb-3\">\n                                    Added papers for CSE branch Semester 2 and 3.\n                                </p><div class=\"grid grid-cols-1 sm:grid-cols-2 gap-4 stagger-children\">\n<div>\n<h4 class=\"text-xs font-bold text-primary mb-2\">Sem 2 End-Sem</h4>\n<ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li>\u2022 Programming in C</li>\n</ul>\n</div>\n<div>\n<h4 class=\"text-xs font-bold text-primary mb-2\">Sem 3 End-Sem</h4>\n<ul class=\"text-xs text-text-light-muted dark:text-text-dark-muted space-y-1\">\n<li>\u2022 Sensors and Microcontrollers</li>\n<li>\u2022 Programming Paradigms</li>\n<li>\u2022 Discrete Mathematics</li>\n<li>\u2022 Data Structures</li>\n<li>\u2022 Computer Organization</li>\n</ul>\n</div>\n</div>"
            },
            {
                "date": "Jan 25, 2026",
                "color": "purple",
                "icon": "edit",
                "badgeText": "Link Updated",
                "title": "Discrete Mathematics Links Fixed",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Updated Google Drive links for \"Discrete Mathematics and Graph Theory\" in CSE and\n                                    CST branches (Sem 3 End-Sem).\n                                </p>"
            },
            {
                "date": "Jan 24, 2026",
                "color": "amber",
                "icon": "palette",
                "badgeText": "UI Update",
                "title": "Default Theme Changed to Light",
                "bodyHtml": "<p class=\"text-sm text-text-light-muted dark:text-text-dark-muted\">\n                                    Changed the default theme from dark to light mode. Dark mode is still available via\n                                    the toggle.\n                                </p>"
            }
        ]
    }
];
