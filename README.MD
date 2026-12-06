# SIT Archive

SIT Archive is a centralized, student-maintained repository of examination resources for Symbiosis Institute of Technology (SIT) Hyderabad. The platform aggregates End-Semester, Mid-Semester (Unit Test), and Backlog question papers across various disciplines and academic years into a highly accessible, searchable digital library.

Live site: https://sitarchive.github.io

## Screenshots

| Homepage | Paper Explorer (Light Mode) |
| :---: | :---: |
| ![Homepage](screenshots/home.png) | ![Browse Papers](screenshots/browse.png) |

| Dark Mode Explorer | Documentation |
| :---: | :---: |
| ![Dark Mode](screenshots/browse-dark.png) | ![Documentation](screenshots/docs.png) |

| Changelog Timeline | Support & Origin Story (`donate.html`) |
| :---: | :---: |
| ![Changelog](screenshots/changelog.png) | ![Donate Page](screenshots/donate.png) |

## Core Capabilities

- **Hierarchical Browsing:** Navigate seamlessly through a structured hierarchy of Institute > Branch > Academic Year > Semester > Exam Type.
- **Global Search:** Find specific papers instantly via course codes or subject names using a client-side fuzzy search engine.
- **Offline Accessibility (PWA):** The platform operates as a Progressive Web App (PWA). It can be installed natively on mobile and desktop devices, caching resources for offline access and rapid loading.
- **Frictionless Sharing:** Direct integration with WhatsApp and Telegram allows for one-tap sharing of specific paper links to study groups.
- **Batch Downloads:** Download individual papers or fetch entire semesters simultaneously via integrated Google Drive folder links.
- **Mock Papers, Pattern Radar & Worked Solutions (`mocks.html`):** View step-by-step KaTeX/Markdown worked solutions directly from paper cards or the Study Hub, inspect historical unit weightage normalized cleanly across variable mark schemes (`10M`, `30M`, `45M`, `60M`) with cross-branch deduplication, and generate timed/printable mocks for any custom mark total (`10M`–`120M`).
- **Community Contributions:** A streamlined submission pipeline allows students to submit missing papers or verified **Student Solution PDF** walkthroughs, with a dedicated dashboard recognizing top contributors.
- **Real-Time Analytics & Solution Feedback:** Tracks paper downloads, helpfulness votes, site-wide and per-page visitor metrics, and solution/mock activity & issue reports using Supabase tables and RPCs.

## Architecture & Technical Implementation

The platform is designed for high availability, zero hosting costs, and minimal maintenance overhead. It utilizes a static architecture served via GitHub Pages, paired with serverless edge functions for analytics.

```text
sitarchive.github.io/
├── index.html            Homepage & Search Entrypoint
├── browse.html           Hierarchical Paper Navigation (with Solve modals)
├── mocks.html            Pattern Radar, Variable-Marks Mock Generator & Worked Solutions
├── submit.html           Resource & Student Solution submission interface
├── contributors.html     Community recognition dashboard
├── changelog.html        Platform release notes
├── donate.html           Origin story & optional support page
├── collaborate.html      Open-source contribution guide
├── about.html            Project mission & disclaimer
├── faq.html              Frequently asked questions
├── docs.html             Platform documentation
├── feedback.html         User feedback & issue reporting
├── profile.html          Campus sign-in, bookmarks & history
├── privacy.html          Privacy policy
├── terms.html            Terms of service
├── manifest.json         PWA Configuration
├── sw.js                 Service Worker for caching & offline support
├── screenshots/          Site UI/UX screenshots for documentation
├── js/
│   ├── data.js               Primary dataset (JSON-like structure of all papers)
│   ├── auth.js               Supabase OAuth & bookmarks/history sync
│   ├── nav-auth.js           Navbar auth state UI
│   ├── paper-stats.js        Supabase integration for downloads & votes
│   ├── study-hub.js          Worked solution modal, KaTeX/Markdown renderer & adaptive mock engine
│   ├── changelog-data.js     Structured release notes data
│   ├── theme.js              Light/Dark mode & site/page visitor analytics
│   └── animations.js         UI transitions & newsletter handlers
├── data/
│   ├── catalog.json          Subject catalog & Drive file-to-solution index
│   ├── subjects/*.json       Deduplicated per-subject PYQ banks, pattern weights & mock variants
│   └── solutions/*.json      Per-paper worked solutions & exam tips
├── css/
│   └── animations.css        UI transition definitions
├── sql/
│   ├── setup_page_visitors.sql       Supabase schema & RPCs for per-page visitor tracking
│   └── setup_mocks_and_solutions.sql Supabase schema & RPCs for solution votes, reports & mock telemetry
├── supabase/
│   └── migrations/           Versioned Supabase SQL migrations
└── scripts/
    ├── check-duplicates.js   Node script to ensure data integrity
    └── check-links.js        Node script to validate HTTP status of Drive links
```

### Data Schema

All metadata is stored statically in `js/data.js`, allowing for instantaneous querying without database latency. 

The schema follows a strict nested structure:
`Institutes -> Branches -> Batches (Years) -> Semesters -> Exam Types -> Subjects`

### Storage Integration

To avoid bandwidth costs and leverage robust infrastructure, raw PDF files are stored in a meticulously organized Google Drive environment. The frontend interfaces directly with these public Drive URLs, allowing the site to utilize Google's native document preview and ZIP-compression capabilities.

### Automated Infrastructure (CI/CD)

A robust GitHub Actions workflow pipeline is implemented to maintain data integrity over time. Upon any modification to the main branch, the CI pipeline triggers automated testing scripts:

1. **Duplicate Detection:** Scans the entire JSON object to prevent redundant entries.
2. **Link Validation:** Automatically verifies the HTTP resolution of every external Google Drive link to ensure 100% file availability.

The link validation script also executes on a weekly CRON schedule, automatically generating GitHub Issues if any external file is restricted or deleted.

## Development & Contribution

Students and developers are encouraged to contribute to the repository. The project enforces strict adherence to its data schema and requires all new papers to be high-definition, officially scanned documents. 

## Tech Stack Summary

- **Frontend:** HTML5, CSS3 (Tailwind CSS patterns), Vanilla JavaScript (ES6+)
- **Storage:** Google Drive API
- **Database & Auth:** Supabase (PostgreSQL, Edge Functions & Google OAuth for SIT Hyderabad, Pune, and Nagpur)
- **Deployment & Hosting:** GitHub Pages
- **Automation:** GitHub Actions, Node.js Scripts

## Supporting the Project

Every resource on SIT Archive will always remain 100% free with zero paywalls or ads. Optional donations can be made via:

- **Buy Me a Tea (India / UPI):** https://buymeatea.online/sonstellar969
- **GitHub Sponsors (International):** https://github.com/sponsors/sonstellar969

## License

The source code of this project is licensed under the [MIT License](LICENSE).

Examination papers hosted and referenced by this platform remain the intellectual property of Symbiosis Institute of Technology, Hyderabad and their respective academic authorities. They are distributed here solely for educational, non-commercial purposes under fair use principles.
