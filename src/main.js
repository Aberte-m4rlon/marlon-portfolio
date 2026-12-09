import './styles.css';

// Live Light / Dark theme toggle wired to data-theme + themechange event
(function initThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  const sun = document.getElementById('theme-icon-sun');
  const moon = document.getElementById('theme-icon-moon');

  function syncIcons() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (sun) sun.classList.toggle('hidden', !isDark);
    if (moon) moon.classList.toggle('hidden', isDark);
    if (btn) btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('portfolio-theme', next); } catch (_) {}
    syncIcons();
    window.dispatchEvent(new Event('themechange'));
  }

  if (btn) btn.addEventListener('click', toggleTheme);
  syncIcons();
})();

(function () {
      'use strict';

      // =========================================================================
      // DATA: 100% Grounded in Marlon Aberte's Verified GitHub Repositories
      // =========================================================================
      const PROJECTS = [
        {
          id: 'alpasfarm',
          index: '01',
          name: 'ALPASFARM',
          repo: 'Aberte-m4rlon/ALPASFARM',
          tagline: 'Lead Developer · Production Smart Livestock Platform (Jun 2026 – Nov 2026)',
          categories: ['AI & Vision', 'Full-Stack'],
          layers: ['frontend', 'ai', 'data', 'realtime'],
          year: '2026',
          liveUrl: 'https://alpasfarm.online/',
          repoUrl: 'https://github.com/Aberte-m4rlon/ALPASFARM',
          previewImg: '/previews/alpasfarm.jpg',
          secondaryPreviewImg: '/previews/alpasfarm-landing.jpg',
          secondaryPreviewLabel: 'Platform Landing',
          iframeAllowed: true,
          metrics: [
            { value: '3.53 / 4.00', label: 'ISO/IEC 25010 Quality' },
            { value: '3.63 / 4.00', label: 'UTAUT Acceptance' },
            { value: '12+ Modules', label: '35+ Blade Views & PWA' },
            { value: '15 Models', label: '10+ Migrations · 13 Ctrls' }
          ],
          summary: 'Production smart livestock platform deployed at alpasfarm.online managing goat and sheep profiles, health records, breeding schedules, vaccinations, inventory, sales, and activity logs across 12+ modules—powered by Roboflow / YOLO computer vision, Tapo RTSP gate counting, QR ear-tag scanning, linear-regression weight forecasting, and Cloudflare + Google OAuth security.',
          problem: 'Small-to-mid livestock farms struggle to unify daily gate headcounts, vaccination schedules, breeding/milk/weight logs, and early visual health checks without manual errors or costly proprietary hardware.',
          solution: 'Engineered and deployed a production Laravel 10 + MySQL platform (10+ migrations, 15 Eloquent models, 13 controllers, 35+ responsive Blade views) alongside React/TypeScript PWA and Python vision services—validated with real end users on ISO/IEC 25010 (3.53/4.00) and UTAUT (3.63/4.00).',
          stack: ['Laravel 10', 'PHP', 'MySQL', 'React', 'TypeScript', 'Python', 'Roboflow', 'YOLO / ONNX', 'Chart.js', 'Cloudflare', 'Google OAuth', 'Supabase', 'Docker'],
          highlights: [
            'Engineered 12+ operational modules across 10+ migrations, 15 Eloquent models, 13 controllers, and 35+ responsive Blade views plus React/TypeScript companion deployment (alpasfarm.vercel.app)',
            'Integrated Roboflow & YOLO/ONNX computer vision AI Health & Re-ID Scanner, guided 8-view camera screening (Gemini → Groq fallback), Tapo RTSP Gate Camera counting, and QR ear-tag scanning',
            'Implemented Cloudflare and Google OAuth authentication, automated health alerts, linear-regression weight-growth forecasting, and interactive Chart.js profitability dashboards',
            'Validated software quality and usability with real end users: 3.53 / 4.00 overall mean on ISO/IEC 25010 quality metrics and 3.63 / 4.00 on UTAUT user acceptance standards'
          ],
          architecture: [
            { layer: 'Production Web & PWA', detail: 'Laravel 10 + 35+ Blade Views (alpasfarm.online) & React/TypeScript PWA + Chart.js Profitability Dashboards' },
            { layer: 'Computer Vision & Gate', detail: 'Roboflow AI Health & Re-ID Scanner, Custom YOLO/ONNX Detectors, Tapo RTSP Gate Counter, QR Ear-Tag Scanning' },
            { layer: 'Security & Intelligence', detail: 'Cloudflare + Google OAuth, Automated Health Alerts, Linear-Regression Weight Forecasting, Gemini → Groq AI' },
            { layer: 'Relational & Cloud Data', detail: 'MySQL (10+ Migrations, 15 Eloquent Models, 13 Controllers) + Supabase PostgreSQL & Firebase Companion Storage' }
          ],
          sandboxTab: 'alpasfarm'
        },
        {
          id: 'pamtrack',
          index: '02',
          name: 'Pamasahe Tracker (PamTrack)',
          repo: 'Aberte-m4rlon/PamTrack',
          tagline: 'Tamang Pamasahe. Ligtas na Biyahe. — Oriental Mindoro Commuter Platform',
          categories: ['Civic Tech', 'Full-Stack'],
          layers: ['frontend', 'civic', 'realtime', 'data'],
          year: '2026',
          liveUrl: 'https://pamtrack-rouge.vercel.app',
          repoUrl: 'https://github.com/Aberte-m4rlon/PamTrack',
          previewImg: '/previews/pamtrack.jpg',
          iframeAllowed: false,
          summary: 'Provincial commuter fare monitoring and live trip-safety web app serving Calapan City and all 14 municipalities of Oriental Mindoro—with OpenStreetMap/OSRM routing, strict official-vs-community fare separation, live trip sharing, and offline emergency alert audio.',
          problem: 'Commuters across provincial corridors lack a trustworthy, mobile-first reference for verified fares versus informal estimates, as well as reliable live trip sharing on intermittent mobile networks.',
          solution: 'Engineered a Tagalog-localized React/Supabase platform with PostgreSQL check constraints enforcing zero fabricated official fares, OSRM road-distance calculations, and real-time trip sharing with speed, heading, trail, and ETA.',
          stack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'OSRM', 'Supabase', 'TanStack Query', 'Framer Motion', 'Zod'],
          highlights: [
            'Covers all 15 LGUs of Oriental Mindoro from Puerto Galera and Calapan City down to Bongabong, Roxas, and Bulalacao',
            'Strict fare integrity enforced in both Zod schemas and PostgreSQL constraints—never fabricates official tariffs',
            'Real-time live trip sharing with speed, heading, breadcrumb trail, ETA monitor, and lock-screen offline siren alert',
            'Mobile-tuned translucent UI with natural everyday Tagalog localization and searchable/exportable fare matrix'
          ],
          architecture: [
            { layer: 'Commuter Web App', detail: 'React 18 + TypeScript + Framer Motion + Tagalog Localization + Safety Center' },
            { layer: 'Geospatial Engine', detail: 'OpenStreetMap Tiles + React Leaflet + OSRM Route & Distance Calculation' },
            { layer: 'Integrity & Validation', detail: 'React Hook Form + Zod Schemas + TanStack Query Cache Synchronization' },
            { layer: 'Backend & Realtime', detail: 'Supabase PostgreSQL (RLS, Official Source Check Constraints, Private Evidence Storage, Realtime)' }
          ],
          sandboxTab: 'pamtrack'
        },
        {
          id: 'bplo',
          index: '03',
          name: 'BPLO Permit & Review Portal',
          repo: 'Aberte-m4rlon/BPLO0',
          tagline: 'Standalone Business Permits & Licensing Office Staff Review System',
          categories: ['Civic Tech', 'Full-Stack'],
          layers: ['civic', 'data'],
          year: '2026',
          liveUrl: '',
          repoUrl: 'https://github.com/Aberte-m4rlon/BPLO0',
          summary: 'Dedicated Laravel staff portal for Business Permits and Licensing Office (BPLO) personnel to review applications, audit requirements and payment receipts, and release verified business permits across a multi-portal LGU ecosystem.',
          problem: 'Municipal permit processing often fragments across paper folders, separate cashier slips, and disconnected field inspection logs.',
          solution: 'Architected a decoupled Laravel + Blade review portal connected via shared relational schema and private document storage to both the Applicant portal and Field Inspector system.',
          stack: ['Laravel', 'PHP 8.3', 'Blade', 'Tailwind CSS', 'Vite', 'MySQL / SQLite'],
          highlights: [
            'End-to-end staff workflow covering requirement checklist auditing, payment receipt verification, and permit issuance',
            'Shared database and private upload architecture linking Applicant submissions directly to BPLO reviewers and Inspectors',
            'LAN-ready local deployment tooling (serve-lan.bat) for resilient municipal office operations'
          ],
          architecture: [
            { layer: 'Staff Interface', detail: 'Laravel Blade Templates + Tailwind CSS v4 + Vite Asset Pipeline' },
            { layer: 'Domain Workflow', detail: 'PHP 8.3 Controllers for Application Review, Requirement Verification & Permit Release' },
            { layer: 'Cross-Portal Bridge', detail: 'Shared Relational Schema & Private Upload Disk synced with Applicant & Inspector Apps' }
          ]
        },
        {
          id: 'barangay',
          index: '04',
          name: 'Barangay Operations System (BORS)',
          repo: 'Aberte-m4rlon/barangay',
          tagline: 'Digital Barangay Governance, Certificates & Realtime Operations Platform',
          categories: ['Civic Tech', 'Full-Stack'],
          layers: ['civic', 'realtime', 'data'],
          year: '2026',
          liveUrl: 'https://barangay-sage.vercel.app',
          repoUrl: 'https://github.com/Aberte-m4rlon/barangay',
          summary: 'Comprehensive barangay management web application featuring role-based leadership controls, configurable certificate generation, real-time Socket.IO events, WebRTC communication modules, and installable PWA support.',
          problem: 'Local barangay offices handle high-volume resident clearances, certificates, and coordination manually, creating queues and inconsistent records.',
          solution: 'Built an Express + Sequelize platform supporting MySQL, PostgreSQL, and SQLite with automated database setup scripts, dynamic certificate templates, email notifications, and live communication.',
          stack: ['Node.js', 'Express', 'Handlebars', 'Socket.IO', 'WebRTC', 'Sequelize', 'MySQL / Postgres', 'Tailwind CSS'],
          highlights: [
            'Role-governed barangay captain and staff workflows with secure bcryptjs authentication and persistent sessions',
            'Configurable certificate issuance settings, Nodemailer alerts, and PWA icon/manifest pipeline',
            'Real-time updates via Socket.IO plus integrated WebRTC communication scaffolding'
          ],
          architecture: [
            { layer: 'Web & PWA Layer', detail: 'Handlebars Views + Tailwind CSS + PWA Manifest & Icons' },
            { layer: 'Realtime & Comms', detail: 'Socket.IO Live Channels + WebRTC Signaling + Nodemailer' },
            { layer: 'Server & ORM', detail: 'Node.js + Express + Sequelize Multi-Engine Support (MySQL / PostgreSQL / SQLite)' }
          ]
        },
        {
          id: 'trackiffy',
          index: '05',
          name: 'Trackiffy',
          repo: 'Aberte-m4rlon/Trackiffy',
          tagline: 'Multi-Role Public Budget, Project & Disbursement Transparency Tracker',
          categories: ['Civic Tech', 'Full-Stack'],
          layers: ['civic', 'data'],
          year: '2025',
          liveUrl: '',
          repoUrl: 'https://github.com/Aberte-m4rlon/Trackiffy',
          summary: 'Civic accountability web application tracking community budgets, infrastructure projects, and disbursements across five dedicated role views—Captain, Treasurer, Auditor, Project Officer, and Citizen.',
          problem: 'Tracking how local public funds move from budget allocation to project disbursement requires strict separation of duties and readable citizen-facing reports.',
          solution: 'Implemented five tailored dashboards over a MySQL/Sequelize ledger with Chart.js visual breakdowns, PDFKit audit document generation, and one-click CSV data exports.',
          stack: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'Chart.js', 'PDFKit', 'Tailwind CSS'],
          highlights: [
            'Five dedicated role dashboards: Citizen, Barangay Captain, Treasurer, Project Officer, and Auditor',
            'Disbursement creation, budget tracking, and immutable audit trail screens',
            'Automated PDFKit financial reports and JSON-to-CSV export pipelines'
          ],
          architecture: [
            { layer: 'Role Views', detail: '5 Tailored Dashboards (Citizen, Captain, Treasurer, Project Officer, Auditor) + Chart.js' },
            { layer: 'Export & Reporting', detail: 'Server-Side PDFKit Report Builder + json2csv Data Exporter' },
            { layer: 'Ledger Database', detail: 'Express + Sequelize ORM + MySQL Seeded Project/Disbursement Schema' }
          ]
        },
        {
          id: 'quickstay',
          index: '06',
          name: 'QuickStay',
          repo: 'Aberte-m4rlon/quickstay',
          tagline: 'Three-Sided Property Rental, Inquiry & Direct Messaging Platform',
          categories: ['Full-Stack'],
          layers: ['frontend', 'data'],
          year: '2025',
          liveUrl: '',
          repoUrl: 'https://github.com/Aberte-m4rlon/quickstay',
          summary: 'Laravel accommodation marketplace connecting property owners, renters, and platform administrators with searchable property listings, direct owner-renter messaging, booking inquiries, and stay reviews.',
          problem: 'Local boarding houses and short-stay rentals often rely on scattered social media posts with no structured search, inquiry tracking, or verified renter feedback.',
          solution: 'Developed a three-role Laravel + Alpine.js + Flowbite web app unifying property publishing, search filtering, inquiry management, messaging threads, and review moderation.',
          stack: ['Laravel', 'PHP', 'Blade', 'Alpine.js', 'Flowbite', 'Tailwind CSS', 'Vite'],
          highlights: [
            'Dedicated Owner, Renter, and Admin portals with isolated controllers and profile management',
            'Integrated owner-to-renter messaging, structured stay inquiries, and post-stay review system',
            'Responsive Flowbite + Alpine.js interactive UI components bundled via Laravel Vite'
          ],
          architecture: [
            { layer: 'Interactive UI', detail: 'Blade + Alpine.js + Flowbite + Tailwind CSS' },
            { layer: 'Marketplace Roles', detail: 'Admin Oversight, Owner Property & Message Controllers, Renter Search & Review Flows' },
            { layer: 'Persistence', detail: 'Laravel Eloquent ORM + Migrations + Session Authentication' }
          ]
        },
        {
          id: 'games',
          index: '07',
          name: 'Lumi & Friends — Learn & Play',
          repo: 'Aberte-m4rlon/games',
          tagline: 'Interactive 9-Module Early-Childhood Educational Web Arcade',
          categories: ['Interactive'],
          layers: ['frontend', 'data'],
          year: '2026',
          liveUrl: '',
          repoUrl: 'https://github.com/Aberte-m4rlon/games',
          summary: 'Playful TypeScript/React learning arcade featuring nine interactive mini-games—Alphabet, Numbers, Colors, Shapes, Animals, Tracing, Matching, Memory, and Puzzles—paired with Supabase persistence.',
          problem: 'Early learners benefit from distraction-free, touch-friendly visual exercises that run immediately in any browser without heavy app-store installs.',
          solution: 'Crafted nine modular React + TypeScript game engines with clear visual cues, tracing canvases, and cloud-backed progress storage via Supabase.',
          stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Lucide'],
          highlights: [
            '9 self-contained interactive games: Alphabet, Animal, Color, Matching, Memory, Number, Puzzle, Shape, and Tracing',
            'Clean modular src/games/ architecture making new learning activities fast to author and test',
            'Supabase integration for persistent learner sessions and progress tracking'
          ],
          architecture: [
            { layer: 'Game Modules', detail: '9 Modular TypeScript Game Engines (Tracing, Memory, Puzzle, Matching, Literacy & Numeracy)' },
            { layer: 'UI & State', detail: 'React + TypeScript + Tailwind CSS Touch-First Interface' },
            { layer: 'Cloud Sync', detail: 'Supabase JS Client for Progress & Activity Persistence' }
          ]
        },
        {
          id: 'car',
          index: '08',
          name: 'Auto Showcase & Order PWA',
          repo: 'Aberte-m4rlon/Car',
          tagline: 'Installable Progressive Web App for Vehicle Discovery & Ordering',
          categories: ['Interactive'],
          layers: ['frontend'],
          year: '2025',
          liveUrl: 'https://car-brown-delta.vercel.app',
          repoUrl: 'https://github.com/Aberte-m4rlon/Car',
          previewImg: '/previews/car.jpg',
          iframeAllowed: true,
          summary: 'Motion-driven Progressive Web App automotive storefront (AutoSphere) built with React, Framer Motion, and Vite PWA—guiding buyers seamlessly from editorial landing page to vehicle catalog and order confirmation.',
          problem: 'Showroom catalogs often feel sluggish on mobile devices and break down between browsing specs and placing an order.',
          solution: 'Engineered an installable React PWA with hardware-accelerated Framer Motion transitions, responsive car listing views, and a dedicated order workflow.',
          stack: ['React', 'JavaScript', 'Vite PWA', 'Framer Motion', 'Tailwind CSS', 'React Router', 'Axios'],
          highlights: [
            'Configured with vite-plugin-pwa for fast repeat visits and home-screen installability',
            'Dedicated Landing, Car Listing catalog, and Order Page flows with smooth Framer Motion transitions',
            'Deployed live on Vercel for instant global access'
          ],
          architecture: [
            { layer: 'Experience Layer', detail: 'React + React Router + Framer Motion Page & Card Choreography' },
            { layer: 'PWA & Delivery', detail: 'Vite + vite-plugin-pwa Service Worker Caching + Vercel Edge Hosting' },
            { layer: 'API Client', detail: 'Axios Data Layer powering Catalog & Order Workflows' }
          ]
        }
      ];

      const CAPABILITIES = [
        {
          id: 'frontend',
          label: 'Frontend & Responsive UI/UX',
          short: 'Frontend',
          headline: 'Responsive, high-clarity interfaces engineered for mobile & desktop.',
          description: 'I build production web UIs with Laravel Blade, Tailwind CSS, React/TypeScript, Chart.js, and Alpine.js—prioritizing intuitive information hierarchy, responsive breakpoints, and smooth interaction flows.',
          skills: ['Tailwind CSS', 'Blade', 'React 18', 'TypeScript', 'JavaScript', 'Chart.js', 'Framer Motion', 'Leaflet', 'Alpine.js'],
          projectIds: ['alpasfarm', 'pamtrack', 'quickstay', 'games', 'car']
        },
        {
          id: 'backend',
          label: 'Backend, Databases & Civic Systems',
          short: 'Backend & Civic',
          headline: 'Multi-role relational backends built for data integrity and daily operations.',
          description: 'Experienced designing relational MySQL and PostgreSQL schemas, REST APIs, Eloquent/Sequelize models, secure OAuth/Cloudflare authentication, and multi-role municipal portals.',
          skills: ['Laravel 10', 'PHP', 'MySQL', 'PostgreSQL', 'Node.js', 'Express', 'Sequelize', 'Supabase', 'PDFKit'],
          projectIds: ['alpasfarm', 'bplo', 'barangay', 'trackiffy', 'quickstay', 'pamtrack']
        },
        {
          id: 'ai',
          label: 'Applied AI & Computer Vision',
          short: 'AI & Vision',
          headline: 'Pragmatic computer vision and predictive modeling wired into production UX.',
          description: 'From Roboflow AI Health & Re-ID scanners and custom YOLO/ONNX pipelines to RTSP gate cameras, Gemini/Groq failover endpoints, and linear-regression weight forecasting.',
          skills: ['Python', 'Roboflow', 'YOLO / ONNX', 'Gemini', 'Groq', 'RTSP', 'Docker'],
          projectIds: ['alpasfarm']
        },
        {
          id: 'realtime',
          label: 'Security, Realtime & Deployment',
          short: 'Security & Ops',
          headline: 'Secure authentication, live geospatial telemetry, and resilient cloud/LAN shipping.',
          description: 'Shipping software that runs reliably in the field—combining Cloudflare, Google OAuth, Supabase Realtime, Socket.IO, WebRTC, OSRM routing, and Vercel/Docker deployments.',
          skills: ['Cloudflare', 'Google OAuth', 'OSRM', 'Socket.IO', 'WebRTC', 'Supabase', 'Vercel'],
          projectIds: ['alpasfarm', 'pamtrack', 'barangay', 'car']
        }
      ];

      const CREDENTIALS = [
        // 3 External Resume Credentials (verified on Resume PDF)
        { id: 'cisco-ctm', title: 'Cyber Threat Management', issuer: 'Cisco Networking Academy · Digital Credential', date: 'Oct 2026', category: 'Security', featured: true, image: '' },
        { id: 'mimaropa-8th', title: '8th MIMAROPA Regional IT Congress', issuer: 'Divine Word College of Calapan, Inc.', date: 'Nov 2026', category: 'UI & Leadership', featured: true, image: '' },
        { id: 'sdlc-clarendon', title: 'Code to Success: Mastering SDLC', issuer: 'Clarendon College / JPCS & PSITE MIMAROPA', date: 'Aug 2026', category: 'AI & Dev', featured: true, image: '' },
        // 18 Signed IT Seminar Series Certificates with Real Rendered Previews from Google Drive
        { id: 'ep01', title: 'Ep. 1 · Minds Meet Interface: Effective UI Design', issuer: 'Mindoro State University · JPCS & PSITE (Signed)', date: 'Oct 2026', category: 'UI & Leadership', featured: true, image: '/certs/ep01.jpg' },
        { id: 'ep05', title: 'Ep. 5 · Cyber Security 101: Legal Rights & Protective Measures', issuer: 'Mindoro State University · JPCS (Signed Appreciation)', date: 'Oct 2026', category: 'Security', featured: true, image: '/certs/ep05.jpg' },
        { id: 'ep18', title: 'Ep. 18 · AI Revolution: How AI is Changing the IT Industry', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'AI & Dev', featured: false, image: '/certs/ep18.jpg' },
        { id: 'ep14', title: 'Ep. 14 · Prompt To Programs: Leveraging Generative AI in Dev', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'AI & Dev', featured: false, image: '/certs/ep14.jpg' },
        { id: 'ep08', title: 'Ep. 8 · Getting Started with Git and GitHub', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'AI & Dev', featured: false, image: '/certs/ep08.jpg' },
        { id: 'ep10', title: 'Ep. 10 · IoT Unlocked: How Everyday Devices Talk to Each Other', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'AI & Dev', featured: false, image: '/certs/ep10.jpg' },
        { id: 'ep17', title: 'Ep. 17 · Building Beyond Code: IT Startup Entrepreneurship', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'UI & Leadership', featured: false, image: '/certs/ep17.jpg' },
        { id: 'ep16', title: 'Ep. 16 · Confidentiality in the Digital World: Safeguarding Data', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'Security', featured: false, image: '/certs/ep16.jpg' },
        { id: 'ep15', title: 'Ep. 15 · Tech To Profit: Turning Digital Skills Into Side Hustles', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'UI & Leadership', featured: false, image: '/certs/ep15.jpg' },
        { id: 'ep13', title: 'Ep. 13 · Understanding Artificial Intelligence in IT', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'AI & Dev', featured: false, image: '/certs/ep13.jpg' },
        { id: 'ep12', title: 'Ep. 12 · Marketing in the AI Era: Tools, Trends & Media Literacy', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'UI & Leadership', featured: false, image: '/certs/ep12.jpg' },
        { id: 'ep11', title: 'Ep. 11 · Think Before You Click: Surviving Scams & AI', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'Security', featured: false, image: '/certs/ep11.jpg' },
        { id: 'ep09', title: 'Ep. 9 · Will AI Take Your Job? Skills for an AI-Powered World', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'AI & Dev', featured: false, image: '/certs/ep09.jpg' },
        { id: 'ep07', title: 'Ep. 7 · CREATE. INNOVATE. PROTECT.: IP Rights in IT', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'Security', featured: false, image: '/certs/ep07.jpg' },
        { id: 'ep06', title: 'Ep. 6 · Deepfakes & Misinformation: Navigating Digital Truth', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'Security', featured: false, image: '/certs/ep06.jpg' },
        { id: 'ep04', title: 'Ep. 4 · TechSpark: Turning Ideas Into Digital Responsibilities', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'UI & Leadership', featured: false, image: '/certs/ep04.jpg' },
        { id: 'ep03', title: 'Ep. 3 · Digital Integrity: Upholding Ethics in IT Operations', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'Security', featured: false, image: '/certs/ep03.jpg' },
        { id: 'ep02', title: 'Ep. 2 · Introduction to Cybersecurity: Threats & Protection', issuer: 'Mindoro State University · JPCS (Signed)', date: 'Oct 2026', category: 'Security', featured: false, image: '/certs/ep02.jpg' }
      ];

      // =========================================================================
      // STATE
      // =========================================================================
      const state = {
        category: 'all',
        search: '',
        tagFilter: '',
        layerFilter: '',
        viewMode: 'grid', // 'grid' | 'list'
        activeModalIndex: -1,
        activeCertIndex: -1,
        activeCapability: 'frontend',
        certFilter: 'gallery',
        activeScope: 'Junior Developer Role',
        pamOrigin: 'Bongabong',
        pamDest: 'Pinamalayan',
        pamDiscount: false,
        goatCount: 14,
        sheepCount: 6,
        selectedAnimalId: 'GOAT-014',
        sweepRunning: false
      };

      // =========================================================================
      // UTILITIES
      // =========================================================================
      let toastTimer = null;
      function showToast(msg) {
        const el = document.getElementById('toast-banner');
        el.textContent = msg;
        el.classList.remove('opacity-0', 'translate-y-2');
        el.classList.add('opacity-100', 'translate-y-0');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          el.classList.add('opacity-0', 'translate-y-2');
          el.classList.remove('opacity-100', 'translate-y-0');
        }, 2400);
      }

      async function copyText(text, label) {
        try {
          await navigator.clipboard.writeText(text);
          showToast(label || 'Copied to clipboard');
        } catch (_) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showToast(label || 'Copied to clipboard');
        }
      }

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function getFilteredProjects() {
        return PROJECTS.filter((p) => {
          if (state.category !== 'all' && !p.categories.includes(state.category)) return false;
          if (state.layerFilter && !p.layers.includes(state.layerFilter)) return false;
          if (state.tagFilter) {
            const needle = state.tagFilter.toLowerCase();
            const searchable = [
              ...p.stack,
              ...p.categories,
              p.summary,
              p.solution,
              ...p.highlights,
              ...p.architecture.map((a) => a.detail),
              p.liveUrl ? 'vercel' : ''
            ].join(' ').toLowerCase();
            if (!searchable.includes(needle)) return false;
          }
          if (state.search.trim()) {
            const q = state.search.trim().toLowerCase();
            const haystack = [p.name, p.tagline, p.summary, p.repo, ...p.stack, ...p.categories].join(' ').toLowerCase();
            if (!haystack.includes(q)) return false;
          }
          return true;
        });
      }

      // =========================================================================
      // 1. INTERACTIVE SYSTEMS TOPOLOGY CANVAS (Theme-Synced!)
      // =========================================================================
      const TOPOLOGY_NODES = [
        { id: 'frontend', label: 'Frontend / PWA', sub: 'React · TS · Motion', x: 0.23, y: 0.24, chartToken: '--chart-1' },
        { id: 'ai', label: 'AI & Vision', sub: 'YOLO · ONNX · Gemini', x: 0.77, y: 0.24, chartToken: '--chart-2' },
        { id: 'realtime', label: 'Realtime & Maps', sub: 'OSRM · Socket · RTSP', x: 0.50, y: 0.52, chartToken: '--chart-3' },
        { id: 'civic', label: 'Civic & LGU', sub: 'Laravel · Express', x: 0.23, y: 0.80, chartToken: '--chart-4' },
        { id: 'data', label: 'Data & Auth', sub: 'Supabase · Postgres', x: 0.77, y: 0.80, chartToken: '--primary' }
      ];

      const TOPOLOGY_EDGES = [
        ['frontend', 'realtime'],
        ['ai', 'realtime'],
        ['frontend', 'data'],
        ['ai', 'data'],
        ['civic', 'data'],
        ['civic', 'realtime'],
        ['realtime', 'data']
      ];

      const canvas = document.getElementById('topology-canvas');
      const ctx = canvas.getContext('2d');
      let canvasW = 400;
      let canvasH = 268;
      let hoveredNodeId = null;
      let pulsePhase = 0;

      function readCssVar(name, fallback) {
        const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
        return val || fallback;
      }

      function resizeTopologyCanvas() {
        const wrap = document.getElementById('topology-canvas-wrap');
        const rect = wrap.getBoundingClientRect();
        canvasW = Math.max(280, Math.floor(rect.width));
        canvasH = Math.max(220, Math.floor(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = canvasW * dpr;
        canvas.height = canvasH * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawTopology();
      }

      function getNodeCoords(node) {
        const padX = Math.min(72, canvasW * 0.18);
        const padY = 44;
        return {
          x: padX + (node.x - 0.18) / 0.64 * (canvasW - padX * 2),
          y: padY + (node.y - 0.22) / 0.60 * (canvasH - padY * 2)
        };
      }

      function drawRoundedRect(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.arcTo(x + w, y, x + w, y + h, r);
        c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r);
        c.arcTo(x, y, x + w, y, r);
        c.closePath();
      }

      function drawTopology() {
        const bg = readCssVar('--content', '#18181b');
        const card = readCssVar('--card', '#27272a');
        const border = readCssVar('--border', '#3f3f46');
        const fg = readCssVar('--foreground', '#fafafa');
        const muted = readCssVar('--muted-foreground', '#a1a1aa');
        const primary = readCssVar('--primary', '#3b82f6');

        ctx.clearRect(0, 0, canvasW, canvasH);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvasW, canvasH);

        const activeId = state.layerFilter || hoveredNodeId;
        const posMap = {};
        TOPOLOGY_NODES.forEach((n) => { posMap[n.id] = getNodeCoords(n); });

        // Edges
        TOPOLOGY_EDGES.forEach(([aId, bId], idx) => {
          const a = posMap[aId];
          const b = posMap[bId];
          const isLit = !activeId || aId === activeId || bId === activeId;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = isLit ? primary : border;
          ctx.globalAlpha = isLit ? (activeId ? 0.7 : 0.32) : 0.14;
          ctx.lineWidth = isLit && activeId ? 1.8 : 1.2;
          ctx.stroke();

          // Signal pulse dot along active edges
          if (isLit) {
            const t = (pulsePhase + idx * 0.17) % 1;
            const px = a.x + (b.x - a.x) * t;
            const py = a.y + (b.y - a.y) * t;
            ctx.beginPath();
            ctx.arc(px, py, activeId ? 2.8 : 2.1, 0, Math.PI * 2);
            ctx.fillStyle = primary;
            ctx.globalAlpha = activeId ? 0.95 : 0.55;
            ctx.fill();
          }
          ctx.restore();
        });

        // Nodes
        const boxW = Math.min(134, Math.max(106, canvasW * 0.29));
        const boxH = 44;

        TOPOLOGY_NODES.forEach((node) => {
          const { x, y } = posMap[node.id];
          const isSelected = state.layerFilter === node.id;
          const isHovered = hoveredNodeId === node.id;
          const dimmed = activeId && activeId !== node.id &&
            !TOPOLOGY_EDGES.some(([a, b]) => (a === activeId && b === node.id) || (b === activeId && a === node.id));
          const accentColor = readCssVar(node.chartToken, primary);

          ctx.save();
          ctx.globalAlpha = dimmed ? 0.42 : 1;

          drawRoundedRect(ctx, x - boxW / 2, y - boxH / 2, boxW, boxH, 10);
          ctx.fillStyle = card;
          ctx.fill();

          ctx.lineWidth = isSelected || isHovered ? 1.8 : 1;
          ctx.strokeStyle = isSelected || isHovered ? accentColor : border;
          ctx.stroke();

          // Small indicator dot inside node
          ctx.beginPath();
          ctx.arc(x - boxW / 2 + 12, y - 5, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = accentColor;
          ctx.fill();

          // Title (>= 12px for crisp readability)
          ctx.fillStyle = fg;
          ctx.font = '600 12px system-ui, -apple-system, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(node.label, x - boxW / 2 + 20, y - 6, boxW - 26);

          // Count / stack subtitle (12px min)
          const matchCount = PROJECTS.filter((p) => p.layers.includes(node.id)).length;
          ctx.fillStyle = muted;
          ctx.font = '500 12px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(matchCount + (matchCount === 1 ? ' project' : ' projects'), x - boxW / 2 + 20, y + 11, boxW - 26);

          ctx.restore();
        });
      }

      function hitTestNode(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const mx = clientX - rect.left;
        const my = clientY - rect.top;
        const boxW = Math.min(134, Math.max(106, canvasW * 0.29));
        const boxH = 44;
        for (const node of TOPOLOGY_NODES) {
          const { x, y } = getNodeCoords(node);
          if (mx >= x - boxW / 2 && mx <= x + boxW / 2 && my >= y - boxH / 2 && my <= y + boxH / 2) {
            return node;
          }
        }
        return null;
      }

      function updateTopologyReadout() {
        const caption = document.getElementById('topology-caption');
        const resetBtn = document.getElementById('topology-reset-btn');
        const jumpBtn = document.getElementById('topology-jump-btn');

        const activeNode = TOPOLOGY_NODES.find((n) => n.id === state.layerFilter);
        if (activeNode) {
          const count = PROJECTS.filter((p) => p.layers.includes(activeNode.id)).length;
          caption.textContent = `${activeNode.label}: ${activeNode.sub} (${count} matching)`;
          resetBtn.classList.remove('hidden');
          jumpBtn.classList.remove('hidden');
        } else {
          caption.textContent = 'Select a node (Frontend, AI/CV, Civic/Gov, Realtime, Data)';
          resetBtn.classList.add('hidden');
          jumpBtn.classList.add('hidden');
        }
      }

      canvas.addEventListener('mousemove', (e) => {
        const hit = hitTestNode(e.clientX, e.clientY);
        const nextId = hit ? hit.id : null;
        if (nextId !== hoveredNodeId) {
          hoveredNodeId = nextId;
          canvas.style.cursor = hit ? 'pointer' : 'default';
          drawTopology();
        }
      });

      canvas.addEventListener('mouseleave', () => {
        if (hoveredNodeId) {
          hoveredNodeId = null;
          drawTopology();
        }
      });

      canvas.addEventListener('click', (e) => {
        const hit = hitTestNode(e.clientX, e.clientY);
        if (!hit) return;
        state.layerFilter = state.layerFilter === hit.id ? '' : hit.id;
        updateTopologyReadout();
        renderProjects();
        drawTopology();
      });

      document.getElementById('topology-reset-btn').addEventListener('click', () => {
        state.layerFilter = '';
        updateTopologyReadout();
        renderProjects();
        drawTopology();
      });

      document.getElementById('topology-jump-btn').addEventListener('click', () => {
        document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
      });

      // Gentle animation loop (low CPU, respects reduced motion)
      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReducedMotion) {
        let lastFrame = 0;
        function tick(ts) {
          if (ts - lastFrame > 33) {
            pulsePhase = (pulsePhase + 0.008) % 1;
            drawTopology();
            lastFrame = ts;
          }
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }

      window.addEventListener('themechange', () => {
        drawTopology();
        renderMindoroMap();
      });

      if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(() => resizeTopologyCanvas()).observe(document.getElementById('topology-canvas-wrap'));
      } else {
        window.addEventListener('resize', resizeTopologyCanvas);
      }

      // =========================================================================
      // 2. PROJECT EXPLORER & CASE STUDY DRAWER
      // =========================================================================
      function renderProjects() {
        const list = getFilteredProjects();
        const container = document.getElementById('projects-container');
        const emptyEl = document.getElementById('projects-empty');
        const countLabel = document.getElementById('project-count-label');
        const banner = document.getElementById('active-filter-banner');
        const bannerText = document.getElementById('active-filter-text');

        countLabel.textContent = `Showing ${list.length} of ${PROJECTS.length}`;

        // Active filter summary
        const parts = [];
        if (state.category !== 'all') parts.push(`Category: ${state.category}`);
        if (state.layerFilter) {
          const n = TOPOLOGY_NODES.find((x) => x.id === state.layerFilter);
          parts.push(`Architecture Layer: ${n ? n.label : state.layerFilter}`);
        }
        if (state.tagFilter) parts.push(`Technology: ${state.tagFilter}`);
        if (state.search.trim()) parts.push(`Query: "${state.search.trim()}"`);

        if (parts.length) {
          banner.classList.remove('hidden');
          bannerText.textContent = 'Active filters — ' + parts.join(' · ');
        } else {
          banner.classList.add('hidden');
        }

        if (list.length === 0) {
          container.innerHTML = '';
          emptyEl.classList.remove('hidden');
          return;
        }
        emptyEl.classList.add('hidden');

        if (state.viewMode === 'list') {
          container.className = 'flex flex-col gap-3';
          container.innerHTML = list.map((p) => `
            <article class="surface-elevated spotlight-card interactive-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="min-w-0 space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-mono text-xs text-[var(--muted-foreground)]">${p.index}</span>
                  <h3 class="text-sm sm:text-base font-bold tracking-tight text-[var(--foreground)]">${escapeHtml(p.name)}</h3>
                  <span class="chip-neutral px-2 py-0.5 rounded-md font-mono text-xs">${escapeHtml(p.categories[0])}</span>
                  ${p.liveUrl ? '<span class="status-live px-2 py-0.5 rounded-md font-mono text-xs">LIVE</span>' : ''}
                </div>
                <p class="text-xs text-[var(--muted-foreground)] line-clamp-1">${escapeHtml(p.tagline)}</p>
              </div>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                ${p.stack.slice(0, 3).map((tech) => `
                  <button type="button" data-tech="${escapeHtml(tech)}"
                          class="tech-filter-btn chip-neutral px-2 py-1 rounded-lg font-mono text-xs cursor-pointer hover:border-[var(--primary)]">
                    ${escapeHtml(tech)}
                  </button>
                `).join('')}
                <button type="button" data-open-project="${p.id}"
                        class="btn-primary px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer focus-ring">
                  Case Study →
                </button>
              </div>
            </article>
          `).join('');
        } else {
          container.className = 'grid grid-cols-1 md:grid-cols-2 gap-6';
          container.innerHTML = list.map((p) => {
            const hostLabel = p.liveUrl ? p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : p.repo;
            const highlightChip = p.id === 'alpasfarm'
              ? 'ISO 3.53 · UTAUT 3.63'
              : p.id === 'pamtrack'
                ? '15 LGUs · OSRM Routing'
                : p.id === 'trackiffy'
                  ? '5 Role Dashboards'
                  : p.id === 'games'
                    ? '9 Mini-Games'
                    : p.year;
            const previewBlock = p.previewImg ? `
              <button type="button" data-open-project="${p.id}"
                      class="relative block w-full overflow-hidden border-b border-[var(--border)] bg-[var(--content)] text-left cursor-pointer focus-ring group/preview"
                      aria-label="Inspect live preview for ${escapeHtml(p.name)}">
                <div class="aspect-[16/10] w-full overflow-hidden">
                  <img src="${p.previewImg}" alt="Real website preview of ${escapeHtml(p.name)}" loading="lazy"
                       class="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/preview:scale-[1.03]" />
                </div>
                <div class="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
                  <span class="px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md text-white font-mono text-xs border border-white/15">
                    ${p.iframeAllowed ? 'Real Capture + Interactive Embed' : 'Real Live Capture'}
                  </span>
                  <span class="px-2.5 py-1 rounded-lg bg-white/95 text-neutral-900 font-semibold text-xs shadow-sm transition-transform duration-200 group-hover/preview:translate-x-0.5">
                    Preview Site →
                  </span>
                </div>
              </button>
            ` : '';
            return `
            <article class="surface-elevated spotlight-card interactive-card rounded-2xl flex flex-col justify-between min-w-0 overflow-hidden group">
              <!-- Architectural Header Ribbon -->
              <div class="project-ribbon px-5 py-3 flex items-center justify-between gap-2 text-xs font-mono">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="font-bold text-[var(--foreground)]">${p.index}</span>
                  <span class="text-[var(--muted-foreground)]">/</span>
                  <span class="text-[var(--muted-foreground)] truncate">${escapeHtml(hostLabel)}</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  ${p.liveUrl ? '<span class="status-live px-2 py-0.5 rounded-md font-mono text-xs font-medium">LIVE</span>' : ''}
                  <span class="text-[var(--muted-foreground)] hidden sm:inline">${escapeHtml(highlightChip)}</span>
                </div>
              </div>

              ${previewBlock}

              <!-- Card Body -->
              <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5 min-w-0">
                <div class="space-y-3 min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="chip-tint px-2.5 py-0.5 rounded-md font-mono text-xs">${escapeHtml(p.categories.join(' · '))}</span>
                    <span class="font-mono text-xs text-[var(--muted-foreground)]">${p.year}</span>
                  </div>

                  <div>
                    <h3 class="text-lg sm:text-xl font-bold tracking-tight text-[var(--foreground)]">${escapeHtml(p.name)}</h3>
                    <p class="text-xs font-medium text-[var(--muted-foreground)] mt-0.5">${escapeHtml(p.tagline)}</p>
                  </div>

                  <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                    ${escapeHtml(p.summary)}
                  </p>

                  <div class="flex flex-wrap gap-1.5 pt-1">
                    ${p.stack.slice(0, 6).map((tech) => `
                      <button type="button" data-tech="${escapeHtml(tech)}"
                              class="tech-filter-btn chip-neutral px-2 py-0.5 rounded-lg font-mono text-xs cursor-pointer hover:border-[var(--primary)] transition-colors">
                        ${escapeHtml(tech)}
                      </button>
                    `).join('')}
                    ${p.stack.length > 6 ? `<span class="px-2 py-0.5 font-mono text-xs text-[var(--muted-foreground)]">+${p.stack.length - 6}</span>` : ''}
                  </div>
                </div>

                <div class="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
                  <button type="button" data-open-project="${p.id}"
                          class="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer focus-ring">
                    <span>Inspect Architecture</span>
                    <span class="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                  </button>

                  <div class="flex items-center gap-3 text-xs font-mono">
                    ${p.sandboxTab ? `<button type="button" data-jump-sandbox="${p.sandboxTab}" class="text-[var(--link)] hover:underline cursor-pointer">Try Demo</button>` : ''}
                    ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">Live ↗</a>` : ''}
                    <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:underline">Code ↗</a>
                  </div>
                </div>
              </div>
            </article>
          `;
          }).join('');
        }
      }

      // Event delegation on projects container
      document.getElementById('projects-container').addEventListener('click', (e) => {
        const openBtn = e.target.closest('[data-open-project]');
        if (openBtn) {
          openProjectModal(openBtn.dataset.openProject);
          return;
        }
        const techBtn = e.target.closest('[data-tech]');
        if (techBtn) {
          const t = techBtn.dataset.tech;
          state.tagFilter = state.tagFilter === t ? '' : t;
          renderProjects();
          return;
        }
        const demoBtn = e.target.closest('[data-jump-sandbox]');
        if (demoBtn) {
          switchSandbox(demoBtn.dataset.jumpSandbox);
          document.getElementById('demos').scrollIntoView({ behavior: 'smooth' });
        }
      });

      // Category tabs
      document.getElementById('category-filters').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-category]');
        if (!btn) return;
        state.category = btn.dataset.category;
        document.querySelectorAll('#category-filters [data-category]').forEach((b) => {
          const active = b.dataset.category === state.category;
          b.setAttribute('aria-selected', String(active));
          if (!active) {
            b.classList.add('text-[var(--muted-foreground)]');
          } else {
            b.classList.remove('text-[var(--muted-foreground)]');
          }
        });
        renderProjects();
      });

      // Search & clear
      const searchInput = document.getElementById('project-search');
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderProjects();
      });

      function resetAllFilters() {
        state.category = 'all';
        state.search = '';
        state.tagFilter = '';
        state.layerFilter = '';
        searchInput.value = '';
        document.querySelectorAll('#category-filters [data-category]').forEach((b) => {
          const active = b.dataset.category === 'all';
          b.setAttribute('aria-selected', String(active));
          b.classList.toggle('text-[var(--muted-foreground)]', !active);
        });
        updateTopologyReadout();
        drawTopology();
        renderProjects();
      }

      document.getElementById('clear-filters-btn').addEventListener('click', resetAllFilters);
      document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

      // Grid vs List toggle
      document.getElementById('view-grid-btn').addEventListener('click', () => {
        state.viewMode = 'grid';
        document.getElementById('view-grid-btn').setAttribute('aria-pressed', 'true');
        document.getElementById('view-list-btn').setAttribute('aria-pressed', 'false');
        renderProjects();
      });
      document.getElementById('view-list-btn').addEventListener('click', () => {
        state.viewMode = 'list';
        document.getElementById('view-grid-btn').setAttribute('aria-pressed', 'false');
        document.getElementById('view-list-btn').setAttribute('aria-pressed', 'true');
        renderProjects();
      });

      // =========================================================================
      // CASE STUDY MODAL
      // =========================================================================
      const projectModal = document.getElementById('project-modal');

      function openProjectModal(projectId) {
        const idx = PROJECTS.findIndex((p) => p.id === projectId);
        if (idx === -1) return;
        state.activeModalIndex = idx;
        renderModalContent(PROJECTS[idx]);
        projectModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        document.getElementById('modal-close-btn').focus();
      }

      function closeProjectModal() {
        projectModal.classList.add('hidden');
        document.body.style.overflow = '';
        state.activeModalIndex = -1;
      }

      function renderModalContent(p) {
        document.getElementById('modal-project-index').textContent = `${p.index} / ${p.year}`;
        document.getElementById('modal-project-category').textContent = p.categories.join(' · ');
        const statusEl = document.getElementById('modal-project-status');
        statusEl.classList.toggle('hidden', !p.liveUrl);
        if (p.liveUrl) {
          statusEl.textContent = p.liveUrl.includes('alpasfarm.online') ? 'LIVE · ALPASFARM.ONLINE' : 'LIVE PRODUCTION';
        }
        document.getElementById('modal-project-title').textContent = p.name;
        document.getElementById('modal-project-tagline').textContent = p.tagline;

        const metricsBlock = p.metrics && p.metrics.length ? `
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            ${p.metrics.map((m) => `
              <div class="surface-subtle rounded-xl p-3">
                <div class="font-mono text-sm sm:text-base font-bold tabular-nums text-[var(--foreground)]">${escapeHtml(m.value)}</div>
                <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${escapeHtml(m.label)}</div>
              </div>
            `).join('')}
          </div>
        ` : '';

        const websitePreviewBlock = p.previewImg ? `
          <div class="rounded-2xl border border-[var(--border)] bg-[var(--content)] overflow-hidden">
            <div class="px-3.5 py-2.5 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-2.5 h-2.5 rounded-full bg-[var(--border)] shrink-0"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-[var(--border)] shrink-0"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-[var(--border)] shrink-0"></span>
                <span class="font-mono text-xs text-[var(--muted-foreground)] truncate ml-1">${escapeHtml(p.liveUrl)}</span>
              </div>
              <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Website preview modes">
                <button type="button" data-preview-mode="snapshot" aria-selected="true"
                        class="tab-pill px-2.5 py-1 rounded-lg border border-[var(--border)] text-xs font-medium cursor-pointer focus-ring">
                  Real Capture
                </button>
                ${p.secondaryPreviewImg ? `
                  <button type="button" data-preview-mode="secondary" aria-selected="false"
                          class="tab-pill px-2.5 py-1 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--muted-foreground)] cursor-pointer focus-ring">
                    ${escapeHtml(p.secondaryPreviewLabel || 'Alt View')}
                  </button>
                ` : ''}
                ${p.iframeAllowed ? `
                  <button type="button" data-preview-mode="live" aria-selected="false"
                          class="tab-pill px-2.5 py-1 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--muted-foreground)] cursor-pointer focus-ring">
                    Live Interactive Site
                  </button>
                ` : ''}
              </div>
            </div>

            <div id="modal-preview-viewport-bar" class="hidden px-3.5 py-2 border-b border-[var(--border)] bg-[var(--card)] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-mono text-[var(--muted-foreground)]">Live embedded preview — interact directly below</span>
              <div class="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] p-0.5 bg-[var(--content)]">
                <button type="button" data-vp="desktop" aria-pressed="true" class="tab-pill px-2.5 py-0.5 rounded-md text-xs font-medium cursor-pointer">Desktop</button>
                <button type="button" data-vp="mobile" aria-pressed="false" class="tab-pill px-2.5 py-0.5 rounded-md text-xs font-medium cursor-pointer">Mobile (390px)</button>
              </div>
            </div>

            <div id="modal-preview-stage" class="bg-[var(--content)] flex justify-center overflow-hidden">
              <img src="${p.previewImg}" alt="Real website preview of ${escapeHtml(p.name)}"
                   class="w-full max-h-[420px] object-cover object-top block" />
            </div>

            ${!p.iframeAllowed ? `
              <div class="px-3.5 py-2 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
                <span>Live site enforces <code class="font-mono text-[var(--foreground)]">X-Frame-Options: DENY</code> for commuter security — showing verified real capture.</span>
                <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="font-mono text-[var(--link)] hover:underline shrink-0">Launch Live ↗</a>
              </div>
            ` : ''}
          </div>
        ` : '';

        document.getElementById('modal-body').innerHTML = `
          ${websitePreviewBlock}

          ${metricsBlock}

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="surface-subtle rounded-xl p-4 space-y-1.5">
              <div class="font-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">The Problem</div>
              <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">${escapeHtml(p.problem)}</p>
            </div>
            <div class="surface-subtle rounded-xl p-4 space-y-1.5">
              <div class="font-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">Engineering Approach</div>
              <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">${escapeHtml(p.solution)}</p>
            </div>
          </div>

          <div class="space-y-2.5">
            <div class="font-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">System Architecture Layers</div>
            <div class="space-y-2">
              ${p.architecture.map((step, i) => `
                <div class="flex items-start gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--content)]">
                  <span class="font-mono text-xs font-bold px-2 py-0.5 rounded shrink-0"
                        style="background-color: color-mix(in srgb, var(--primary) 16%, transparent); color: var(--foreground);">
                    L${i + 1}
                  </span>
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-[var(--foreground)]">${escapeHtml(step.layer)}</div>
                    <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${escapeHtml(step.detail)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="space-y-2">
            <div class="font-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">Key Implemented Capabilities</div>
            <ul class="space-y-2">
              ${p.highlights.map((h) => `
                <li class="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--foreground)]">
                  <span class="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: var(--primary);"></span>
                  <span>${escapeHtml(h)}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="space-y-2">
            <div class="font-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">Verified Technology Stack</div>
            <div class="flex flex-wrap gap-1.5">
              ${p.stack.map((tech) => `<span class="chip-neutral px-2.5 py-1 rounded-md font-mono text-xs">${escapeHtml(tech)}</span>`).join('')}
            </div>
          </div>
        `;

        // Wire browser-chrome preview mode switcher inside modal
        if (p.previewImg) {
          const stage = document.getElementById('modal-preview-stage');
          const vpBar = document.getElementById('modal-preview-viewport-bar');
          let currentVp = 'desktop';

          const setPreviewMode = (mode) => {
            document.querySelectorAll('#modal-body [data-preview-mode]').forEach((b) => {
              const active = b.dataset.previewMode === mode;
              b.setAttribute('aria-selected', String(active));
              b.classList.toggle('text-[var(--muted-foreground)]', !active);
            });
            if (vpBar) vpBar.classList.toggle('hidden', mode !== 'live');

            if (mode === 'snapshot') {
              stage.innerHTML = `<img src="${p.previewImg}" alt="Real website preview of ${escapeHtml(p.name)}" class="w-full max-h-[420px] object-cover object-top block" />`;
            } else if (mode === 'secondary' && p.secondaryPreviewImg) {
              stage.innerHTML = `<img src="${p.secondaryPreviewImg}" alt="${escapeHtml(p.secondaryPreviewLabel || 'Alternate view')}" class="w-full max-h-[420px] object-cover object-top block" />`;
            } else if (mode === 'live' && p.iframeAllowed) {
              const widthClass = currentVp === 'mobile' ? 'w-[390px] max-w-full rounded-xl my-3 border border-[var(--border)] shadow-lg' : 'w-full';
              stage.innerHTML = `<iframe src="${p.liveUrl}" title="Live interactive preview of ${escapeHtml(p.name)}" class="${widthClass} h-[460px] bg-white border-0" loading="eager" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
            }
          };

          document.querySelectorAll('#modal-body [data-preview-mode]').forEach((btn) => {
            btn.addEventListener('click', () => setPreviewMode(btn.dataset.previewMode));
          });

          if (vpBar) {
            vpBar.querySelectorAll('[data-vp]').forEach((vpBtn) => {
              vpBtn.addEventListener('click', () => {
                currentVp = vpBtn.dataset.vp;
                vpBar.querySelectorAll('[data-vp]').forEach((b) => {
                  b.setAttribute('aria-pressed', String(b.dataset.vp === currentVp));
                });
                const iframe = stage.querySelector('iframe');
                if (iframe) {
                  iframe.className = currentVp === 'mobile'
                    ? 'w-[390px] max-w-full rounded-xl my-3 border border-[var(--border)] shadow-lg h-[460px] bg-white'
                    : 'w-full h-[460px] bg-white border-0';
                }
              });
            });
          }
        }

        const links = [];
        if (p.sandboxTab) {
          links.push(`<button type="button" id="modal-try-sandbox" data-tab="${p.sandboxTab}" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer">Try Live Sandbox</button>`);
        }
        if (p.liveUrl) {
          links.push(`<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-medium">Open Live Deployment ↗</a>`);
        }
        links.push(`<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-medium">GitHub Repo ↗</a>`);
        document.getElementById('modal-action-links').innerHTML = links.join('');

        const sandboxBtn = document.getElementById('modal-try-sandbox');
        if (sandboxBtn) {
          sandboxBtn.addEventListener('click', () => {
            const tab = sandboxBtn.dataset.tab;
            closeProjectModal();
            switchSandbox(tab);
            document.getElementById('demos').scrollIntoView({ behavior: 'smooth' });
          });
        }
      }

      document.getElementById('modal-close-btn').addEventListener('click', closeProjectModal);
      document.getElementById('modal-backdrop').addEventListener('click', closeProjectModal);
      document.getElementById('modal-prev-btn').addEventListener('click', () => {
        if (state.activeModalIndex < 0) return;
        const prev = (state.activeModalIndex - 1 + PROJECTS.length) % PROJECTS.length;
        state.activeModalIndex = prev;
        renderModalContent(PROJECTS[prev]);
      });
      document.getElementById('modal-next-btn').addEventListener('click', () => {
        if (state.activeModalIndex < 0) return;
        const next = (state.activeModalIndex + 1) % PROJECTS.length;
        state.activeModalIndex = next;
        renderModalContent(PROJECTS[next]);
      });

      // =========================================================================
      // 3. INTERACTIVE SANDBOXES (PAMTRACK + ALPASFARM)
      // =========================================================================
      function switchSandbox(tabName) {
        const isPam = tabName === 'pamtrack';
        document.getElementById('sandbox-panel-pamtrack').classList.toggle('hidden', !isPam);
        document.getElementById('sandbox-panel-alpasfarm').classList.toggle('hidden', isPam);

        const pamBtn = document.getElementById('sandbox-tab-pamtrack');
        const farmBtn = document.getElementById('sandbox-tab-alpasfarm');
        pamBtn.setAttribute('aria-selected', String(isPam));
        farmBtn.setAttribute('aria-selected', String(!isPam));
        pamBtn.classList.toggle('text-[var(--muted-foreground)]', !isPam);
        farmBtn.classList.toggle('text-[var(--muted-foreground)]', isPam);

        if (isPam) renderMindoroMap();
      }

      document.getElementById('sandbox-tab-pamtrack').addEventListener('click', () => switchSandbox('pamtrack'));
      document.getElementById('sandbox-tab-alpasfarm').addEventListener('click', () => switchSandbox('alpasfarm'));

      // --- PAMTRACK SIMULATOR ---
      // Real Oriental Mindoro corridor municipalities ordered along the highway
      const MINDORO_LGUS = [
        { name: 'Calapan City', km: 0, x: 40, y: 56, lx: 40, ly: 36, anchor: 'start' },
        { name: 'Naujan', km: 24, x: 104, y: 78, lx: 104, ly: 102, anchor: 'middle' },
        { name: 'Victoria', km: 39, x: 168, y: 100, lx: 168, ly: 78, anchor: 'middle' },
        { name: 'Socorro', km: 56, x: 232, y: 124, lx: 232, ly: 148, anchor: 'middle' },
        { name: 'Pinamalayan', km: 72, x: 298, y: 138, lx: 298, ly: 114, anchor: 'middle' },
        { name: 'Gloria', km: 87, x: 364, y: 124, lx: 364, ly: 150, anchor: 'middle' },
        { name: 'Bansud', km: 96, x: 426, y: 110, lx: 426, ly: 86, anchor: 'middle' },
        { name: 'Bongabong', km: 108, x: 486, y: 134, lx: 480, ly: 162, anchor: 'middle' },
        { name: 'Roxas', km: 127, x: 546, y: 166, lx: 562, ly: 152, anchor: 'start' },
        { name: 'Bulalacao', km: 168, x: 596, y: 204, lx: 598, ly: 228, anchor: 'end' }
      ];

      // Real corridor base community estimates matching PamTrack commit history where applicable
      const KNOWN_CORRIDORS = {
        'Bongabong|Pinamalayan': 100,
        'Bongabong|Gloria': 50,
        'Bongabong|Roxas': 50,
        'Bongabong|Bulalacao': 180
      };

      function getCorridorEstimate(aName, bName) {
        const a = MINDORO_LGUS.find((m) => m.name === aName);
        const b = MINDORO_LGUS.find((m) => m.name === bName);
        if (!a || !b || a.name === b.name) {
          return { dist: 0, mins: 0, regularFare: 0, known: false };
        }
        const dist = Math.abs(b.km - a.km);
        const mins = Math.max(12, Math.round(dist * 1.35));
        const key1 = `${a.name}|${b.name}`;
        const key2 = `${b.name}|${a.name}`;
        const knownFare = KNOWN_CORRIDORS[key1] || KNOWN_CORRIDORS[key2];
        const regularFare = knownFare || Math.max(25, Math.round((dist * 2.55) / 5) * 5);
        return { dist, mins, regularFare, known: Boolean(knownFare) };
      }

      function populateMindoroSelects() {
        const originSel = document.getElementById('pam-origin');
        const destSel = document.getElementById('pam-dest');
        const opts = MINDORO_LGUS.map((m) => `<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)}</option>`).join('');
        originSel.innerHTML = opts;
        destSel.innerHTML = opts;
        originSel.value = state.pamOrigin;
        destSel.value = state.pamDest;
      }

      function updatePamtrackUI() {
        const { dist, mins, regularFare, known } = getCorridorEstimate(state.pamOrigin, state.pamDest);
        const fareEl = document.getElementById('pam-fare-display');
        const distEl = document.getElementById('pam-dist-display');
        const badgeEl = document.getElementById('pam-verification-badge');
        const noteEl = document.getElementById('pam-policy-note');
        const labelEl = document.getElementById('pam-corridor-label');

        labelEl.textContent = `${state.pamOrigin} → ${state.pamDest}`;

        if (dist === 0) {
          fareEl.textContent = 'Select 2 LGUs';
          distEl.textContent = '0 km · 0 min';
          badgeEl.textContent = 'SAME MUNICIPALITY';
          noteEl.textContent = 'Pick a different destination to inspect inter-municipal corridor routing.';
        } else {
          const finalFare = state.pamDiscount ? +(regularFare * 0.8).toFixed(2) : regularFare;
          fareEl.textContent = `₱${finalFare.toFixed(2)}`;
          distEl.textContent = `${dist} km · ~${mins} min`;
          badgeEl.textContent = known ? 'CORRIDOR COMMUNITY ESTIMATE' : 'SIMULATED ESTIMATE';
          noteEl.textContent = state.pamDiscount
            ? `20% statutory discount applied (Base: ₱${regularFare.toFixed(2)}) · Never auto-marked Official`
            : 'Requires issuing_authority + official_document_reference for Official status';
        }
        renderMindoroMap();
      }

      function renderMindoroMap() {
        const svg = document.getElementById('mindoro-map-svg');
        const oIdx = MINDORO_LGUS.findIndex((m) => m.name === state.pamOrigin);
        const dIdx = MINDORO_LGUS.findIndex((m) => m.name === state.pamDest);
        const minI = Math.min(oIdx, dIdx);
        const maxI = Math.max(oIdx, dIdx);

        const fullPoints = MINDORO_LGUS.map((m) => `${m.x},${m.y}`).join(' ');
        const activePoints = MINDORO_LGUS.slice(minI, maxI + 1).map((m) => `${m.x},${m.y}`).join(' ');

        let html = `
          <polyline points="${fullPoints}" fill="none" stroke="var(--border)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          ${minI !== maxI ? `<polyline points="${activePoints}" fill="none" stroke="var(--primary)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />` : ''}
        `;

        MINDORO_LGUS.forEach((m, idx) => {
          const isEndpoint = idx === oIdx || idx === dIdx;
          const isOnRoute = idx >= minI && idx <= maxI;

          html += `
            <g class="mindoro-node cursor-pointer" data-lgu="${escapeHtml(m.name)}" role="button" tabindex="0" aria-label="Select ${escapeHtml(m.name)}">
              ${isEndpoint ? `<circle cx="${m.x}" cy="${m.y}" r="8" fill="none" stroke="var(--primary)" stroke-width="2" class="svg-pulse-ring" />` : ''}
              <circle cx="${m.x}" cy="${m.y}" r="${isEndpoint ? 8 : 5.5}"
                      fill="${isEndpoint ? 'var(--primary)' : (isOnRoute ? 'var(--card)' : 'var(--content)')}"
                      stroke="${isOnRoute ? 'var(--primary)' : 'var(--muted-foreground)'}"
                      stroke-width="${isEndpoint ? 2.5 : 2}" />
              <text x="${m.lx}" y="${m.ly}" text-anchor="${m.anchor}"
                    fill="${isEndpoint ? 'var(--foreground)' : 'var(--muted-foreground)'}"
                    font-size="12" font-weight="${isEndpoint ? '700' : '500'}"
                    font-family="Plus Jakarta Sans, system-ui, -apple-system, sans-serif">
                ${escapeHtml(m.name === 'Calapan City' ? 'Calapan' : m.name)}
              </text>
            </g>
          `;
        });

        svg.innerHTML = html;
      }

      document.getElementById('pam-origin').addEventListener('change', (e) => {
        state.pamOrigin = e.target.value;
        updatePamtrackUI();
      });
      document.getElementById('pam-dest').addEventListener('change', (e) => {
        state.pamDest = e.target.value;
        updatePamtrackUI();
      });
      document.getElementById('pam-swap-btn').addEventListener('click', () => {
        const tmp = state.pamOrigin;
        state.pamOrigin = state.pamDest;
        state.pamDest = tmp;
        document.getElementById('pam-origin').value = state.pamOrigin;
        document.getElementById('pam-dest').value = state.pamDest;
        updatePamtrackUI();
      });
      document.getElementById('pam-regular-btn').addEventListener('click', () => {
        state.pamDiscount = false;
        document.getElementById('pam-regular-btn').setAttribute('aria-pressed', 'true');
        document.getElementById('pam-discount-btn').setAttribute('aria-pressed', 'false');
        updatePamtrackUI();
      });
      document.getElementById('pam-discount-btn').addEventListener('click', () => {
        state.pamDiscount = true;
        document.getElementById('pam-regular-btn').setAttribute('aria-pressed', 'false');
        document.getElementById('pam-discount-btn').setAttribute('aria-pressed', 'true');
        updatePamtrackUI();
      });
      document.getElementById('mindoro-map-svg').addEventListener('click', (e) => {
        const node = e.target.closest('[data-lgu]');
        if (!node) return;
        const chosen = node.dataset.lgu;
        if (chosen === state.pamOrigin) return;
        state.pamDest = chosen;
        document.getElementById('pam-dest').value = chosen;
        updatePamtrackUI();
      });
      document.getElementById('mindoro-map-svg').addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const node = e.target.closest('[data-lgu]');
        if (!node) return;
        e.preventDefault();
        const chosen = node.dataset.lgu;
        if (chosen === state.pamOrigin) return;
        state.pamDest = chosen;
        document.getElementById('pam-dest').value = chosen;
        updatePamtrackUI();
      });

      // --- ALPASFARM SIMULATOR ---
      const FARM_ANIMALS = [
        {
          id: 'GOAT-014',
          name: 'Boer Buck',
          meta: 'Weight: 54.2 kg · Last Vaccine: CDT Booster · Pen A-2',
          provider: 'Gemini Vision (Primary · 1.2s)',
          result: 'Visible coat uniformity normal across all 8 angles; alert posture and symmetric gait observed. No visible ocular or nasal discharge flagged. Recommended: continue standard feed & weight log.'
        },
        {
          id: 'GOAT-027',
          name: 'Anglo-Nubian Doe',
          meta: 'Weight: 42.8 kg · Lactating · Pen B-1',
          provider: 'Gemini Vision (Primary · 1.4s)',
          result: 'Mild coat dullness noted on left flank capture (View 4) and slight hoof overgrowth on rear right (View 7). Flagged for farmer physical check and routine hoof trim scheduling.'
        },
        {
          id: 'SHEEP-009',
          name: 'Dorper Ewe',
          meta: 'Weight: 47.5 kg · Dewormed 18d ago · Pen C-3',
          provider: 'Groq Vision (Automatic Fallback · 0.9s)',
          result: 'Primary provider simulated timeout → automatic failover succeeded. Fleece/coat intact, normal stance across dorsal and lateral views; no visible external lesions detected.'
        }
      ];

      const SWEEP_VIEWS = [
        '1. Front Head', '2. Left Profile', '3. Rear Quarters', '4. Right Profile',
        '5. Dorsal Back', '6. Eyes & Nose', '7. Hooves / Stance', '8. Udder / Coat'
      ];

      function renderFarmAnimals() {
        const listEl = document.getElementById('farm-animal-list');
        listEl.innerHTML = FARM_ANIMALS.map((a) => {
          const active = a.id === state.selectedAnimalId;
          return `
            <button type="button" data-animal="${a.id}"
                    class="w-full text-left p-3 rounded-xl border transition-colors cursor-pointer focus-ring ${active ? 'chip-tint' : 'bg-[var(--card)] border-[var(--border)] hover:border-[var(--primary)]'}">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs font-semibold text-[var(--foreground)]">${a.id}</span>
                <span class="text-xs text-[var(--muted-foreground)]">${a.name}</span>
              </div>
            </button>
          `;
        }).join('');

        const cur = FARM_ANIMALS.find((a) => a.id === state.selectedAnimalId);
        document.getElementById('farm-selected-title').textContent = `${cur.id} · ${cur.name}`;
        document.getElementById('farm-selected-meta').textContent = cur.meta;
      }

      function renderSweepViews(completedCount) {
        const grid = document.getElementById('farm-views-grid');
        const bar = document.getElementById('farm-sweep-bar');
        const pct = document.getElementById('farm-sweep-pct');
        if (bar) bar.style.width = `${Math.round((completedCount / 8) * 100)}%`;
        if (pct) pct.textContent = `${completedCount} / 8 views`;
        grid.innerHTML = SWEEP_VIEWS.map((label, idx) => {
          const done = idx < completedCount;
          return `
            <div class="px-2.5 py-2 rounded-lg border text-xs font-mono flex items-center justify-between gap-1 transition-colors ${done ? 'status-live' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}">
              <span class="truncate">${label}</span>
              <span>${done ? '✓' : '·'}</span>
            </div>
          `;
        }).join('');
      }

      document.getElementById('farm-animal-list').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-animal]');
        if (!btn || state.sweepRunning) return;
        state.selectedAnimalId = btn.dataset.animal;
        renderFarmAnimals();
        renderSweepViews(0);
        document.getElementById('farm-provider-pill').textContent = 'Idle · Ready';
        document.getElementById('farm-result-body').textContent = 'Ready to capture 8 guided views for ' + state.selectedAnimalId + '.';
      });

      document.getElementById('farm-add-goat').addEventListener('click', () => {
        state.goatCount += 1;
        document.getElementById('farm-goat-count').textContent = String(state.goatCount);
      });
      document.getElementById('farm-add-sheep').addEventListener('click', () => {
        state.sheepCount += 1;
        document.getElementById('farm-sheep-count').textContent = String(state.sheepCount);
      });
      document.getElementById('farm-reset-gate').addEventListener('click', () => {
        state.goatCount = 0;
        state.sheepCount = 0;
        document.getElementById('farm-goat-count').textContent = '0';
        document.getElementById('farm-sheep-count').textContent = '0';
      });

      document.getElementById('farm-run-sweep').addEventListener('click', () => {
        if (state.sweepRunning) return;
        state.sweepRunning = true;
        const btn = document.getElementById('farm-run-sweep');
        const pill = document.getElementById('farm-provider-pill');
        const body = document.getElementById('farm-result-body');
        const animal = FARM_ANIMALS.find((a) => a.id === state.selectedAnimalId);

        btn.disabled = true;
        btn.style.opacity = '0.6';
        pill.textContent = 'Capturing 8 views...';
        body.textContent = 'Running guided camera sweep in browser memory (zero raw frames persisted to DB)...';

        let step = 0;
        renderSweepViews(0);
        const timer = setInterval(() => {
          step += 1;
          renderSweepViews(step);
          if (step >= 8) {
            clearInterval(timer);
            pill.textContent = 'Dispatching to /api/health/screen...';
            setTimeout(() => {
              pill.textContent = animal.provider;
              body.innerHTML = `<strong class="text-[var(--foreground)]">Screening saved to camera_health_screenings:</strong> ${escapeHtml(animal.result)}`;
              state.sweepRunning = false;
              btn.disabled = false;
              btn.style.opacity = '1';
              showToast(`Screening logged for ${animal.id}`);
            }, 320);
          }
        }, 120);
      });

      // =========================================================================
      // 4. CAPABILITIES MATRIX
      // =========================================================================
      function renderCapabilities() {
        const tabsEl = document.getElementById('capability-tabs');
        const detailEl = document.getElementById('capability-detail');

        tabsEl.innerHTML = CAPABILITIES.map((cap) => {
          const active = cap.id === state.activeCapability;
          return `
            <button type="button" role="tab" aria-selected="${active}" data-cap="${cap.id}"
                    class="tab-pill shrink-0 text-left px-4 py-3 rounded-xl border border-[var(--border)] text-xs font-medium cursor-pointer focus-ring ${active ? '' : 'bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}">
              <div class="font-semibold">${escapeHtml(cap.label)}</div>
              <div class="font-mono text-xs opacity-80 mt-0.5">${cap.projectIds.length} shipped ${cap.projectIds.length === 1 ? 'system' : 'systems'}</div>
            </button>
          `;
        }).join('');

        const cur = CAPABILITIES.find((c) => c.id === state.activeCapability);
        const linkedProjects = PROJECTS.filter((p) => cur.projectIds.includes(p.id));

        detailEl.innerHTML = `
          <div class="space-y-2">
            <h3 class="text-base sm:text-lg font-bold tracking-tight text-[var(--foreground)]">${escapeHtml(cur.headline)}</h3>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">${escapeHtml(cur.description)}</p>
          </div>

          <div class="space-y-2">
            <div class="font-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">Tools &amp; Frameworks (click to filter work)</div>
            <div class="flex flex-wrap gap-2">
              ${cur.skills.map((skill) => `
                <button type="button" data-cap-skill="${escapeHtml(skill)}"
                        class="chip-tint px-3 py-1 rounded-lg font-mono text-xs cursor-pointer hover:opacity-85 transition-opacity focus-ring">
                  ${escapeHtml(skill)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="pt-4 border-t border-[var(--border)] space-y-2.5">
            <div class="font-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">Proven In</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${linkedProjects.map((p) => `
                <button type="button" data-cap-project="${p.id}"
                        class="surface-subtle rounded-xl p-3 text-left hover:border-[var(--primary)] transition-colors cursor-pointer focus-ring">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-semibold text-[var(--foreground)]">${escapeHtml(p.name)}</span>
                    <span class="font-mono text-xs text-[var(--link)]">Inspect →</span>
                  </div>
                  <div class="text-xs text-[var(--muted-foreground)] truncate mt-0.5">${escapeHtml(p.tagline)}</div>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      }

      document.getElementById('capability-tabs').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cap]');
        if (!btn) return;
        state.activeCapability = btn.dataset.cap;
        renderCapabilities();
      });

      document.getElementById('capability-detail').addEventListener('click', (e) => {
        const projBtn = e.target.closest('[data-cap-project]');
        if (projBtn) {
          openProjectModal(projBtn.dataset.capProject);
          return;
        }
        const skillBtn = e.target.closest('[data-cap-skill]');
        if (skillBtn) {
          state.tagFilter = skillBtn.dataset.capSkill;
          state.category = 'all';
          renderProjects();
          document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
        }
      });

      // =========================================================================
      // 4B. VISUAL REAL CERTIFICATE GALLERY & LIGHTBOX
      // =========================================================================
      const VISUAL_CERTS = CREDENTIALS.filter((c) => Boolean(c.image));
      const certModal = document.getElementById('cert-modal');

      function openCertModal(certId) {
        const idx = VISUAL_CERTS.findIndex((c) => c.id === certId);
        if (idx === -1) return;
        state.activeCertIndex = idx;
        renderCertModalContent(VISUAL_CERTS[idx], idx);
        certModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        document.getElementById('cert-modal-close').focus();
      }

      function closeCertModal() {
        certModal.classList.add('hidden');
        document.body.style.overflow = '';
        state.activeCertIndex = -1;
      }

      function renderCertModalContent(c, idx) {
        document.getElementById('cert-modal-counter').textContent = `${idx + 1} / ${VISUAL_CERTS.length}`;
        document.getElementById('cert-modal-category').textContent = c.category;
        document.getElementById('cert-modal-date').textContent = c.date;
        document.getElementById('cert-modal-title').textContent = c.title;
        document.getElementById('cert-modal-issuer').textContent = c.issuer;
        const img = document.getElementById('cert-modal-img');
        img.src = c.image;
        img.alt = c.title;
        document.getElementById('cert-modal-open-full').href = c.image;
      }

      document.getElementById('cert-modal-close').addEventListener('click', closeCertModal);
      document.getElementById('cert-modal-backdrop').addEventListener('click', closeCertModal);
      document.getElementById('cert-modal-prev').addEventListener('click', () => {
        if (state.activeCertIndex < 0) return;
        const prev = (state.activeCertIndex - 1 + VISUAL_CERTS.length) % VISUAL_CERTS.length;
        state.activeCertIndex = prev;
        renderCertModalContent(VISUAL_CERTS[prev], prev);
      });
      document.getElementById('cert-modal-next').addEventListener('click', () => {
        if (state.activeCertIndex < 0) return;
        const next = (state.activeCertIndex + 1) % VISUAL_CERTS.length;
        state.activeCertIndex = next;
        renderCertModalContent(VISUAL_CERTS[next], next);
      });

      function renderCredentials() {
        const listEl = document.getElementById('certs-list');
        const countEl = document.getElementById('certs-count-label');
        const filter = state.certFilter;

        const items = CREDENTIALS.filter((c) => {
          if (filter === 'gallery') return Boolean(c.image);
          if (filter === 'featured') return c.featured;
          return c.category === filter;
        });

        const withPreview = items.filter((c) => Boolean(c.image));
        const resumeOnly = items.filter((c) => !c.image);

        countEl.textContent = filter === 'gallery'
          ? `Showing all ${withPreview.length} real signed certificate previews · Click any card to inspect full-screen`
          : `Showing ${items.length} credentials (${withPreview.length} with real certificate preview)`;

        let html = '';

        if (resumeOnly.length) {
          html += `<div class="space-y-2 ${withPreview.length ? 'mb-4' : ''}">` + resumeOnly.map((c) => `
            <div class="surface-subtle rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-xs sm:text-sm font-semibold text-[var(--foreground)]">${escapeHtml(c.title)}</span>
                  <span class="chip-tint px-2 py-0.5 rounded-md font-mono text-xs">Resume Verified</span>
                </div>
                <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${escapeHtml(c.issuer)}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="chip-neutral px-2 py-0.5 rounded-md font-mono text-xs">${escapeHtml(c.category)}</span>
                <span class="font-mono text-xs text-[var(--muted-foreground)] tabular-nums">${escapeHtml(c.date)}</span>
              </div>
            </div>
          `).join('') + `</div>`;
        }

        if (withPreview.length) {
          html += `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">` + withPreview.map((c) => `
            <button type="button" data-open-cert="${c.id}"
                    class="surface-subtle interactive-card rounded-xl overflow-hidden text-left cursor-pointer focus-ring group flex flex-col">
              <div class="relative aspect-[1.41/1] w-full overflow-hidden bg-white border-b border-[var(--border)]">
                <img src="${c.image}" alt="${escapeHtml(c.title)}" loading="lazy"
                     class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                <span class="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-sm text-white font-mono text-xs opacity-90 group-hover:opacity-100">
                  Inspect ↗
                </span>
              </div>
              <div class="p-3 space-y-1 flex-1 flex flex-col justify-between">
                <div class="text-xs font-semibold text-[var(--foreground)] leading-snug line-clamp-2">${escapeHtml(c.title)}</div>
                <div class="flex items-center justify-between gap-2 pt-1 text-xs font-mono text-[var(--muted-foreground)]">
                  <span class="truncate">${escapeHtml(c.category)}</span>
                  <span class="shrink-0">${escapeHtml(c.date)}</span>
                </div>
              </div>
            </button>
          `).join('') + `</div>`;
        }

        listEl.innerHTML = html;
      }

      document.getElementById('certs-list').addEventListener('click', (e) => {
        const card = e.target.closest('[data-open-cert]');
        if (!card) return;
        openCertModal(card.dataset.openCert);
      });

      document.getElementById('cert-filters').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cert-filter]');
        if (!btn) return;
        state.certFilter = btn.dataset.certFilter;
        document.querySelectorAll('#cert-filters [data-cert-filter]').forEach((b) => {
          const active = b.dataset.certFilter === state.certFilter;
          b.setAttribute('aria-selected', String(active));
          b.classList.toggle('text-[var(--muted-foreground)]', !active);
        });
        renderCredentials();
      });

      // =========================================================================
      // 5. INTERACTIVE DEVELOPER CLI
      // =========================================================================
      const cliOutput = document.getElementById('cli-output');
      const cliInput = document.getElementById('cli-input');

      function appendCliLine(promptCmd, lines) {
        if (promptCmd !== null) {
          const cmdEl = document.createElement('div');
          cmdEl.innerHTML = `<span style="color: var(--primary); font-weight: 600;">$</span> <span class="text-[var(--foreground)]">${escapeHtml(promptCmd)}</span>`;
          cliOutput.appendChild(cmdEl);
        }
        lines.forEach((line) => {
          const el = document.createElement('div');
          el.className = 'text-[var(--muted-foreground)] whitespace-pre-wrap leading-relaxed';
          el.textContent = line;
          cliOutput.appendChild(el);
        });
        cliOutput.scrollTop = cliOutput.scrollHeight;
      }

      function executeCli(raw) {
        const trimmed = raw.trim();
        if (!trimmed) return;
        const lower = trimmed.toLowerCase();

        if (lower === 'clear') {
          cliOutput.innerHTML = '';
          return;
        }
        if (lower === 'help') {
          appendCliLine(trimmed, [
            'Available commands:',
            '  whoami              — Developer profile, location & summary',
            '  education           — Degree, university & academic reference',
            '  certs               — Cisco, MIMAROPA IT Congress & training credentials',
            '  resume              — Concise resume snapshot with ISO/UTAUT scores',
            '  ls projects         — List all 8 featured repositories',
            '  open <project>      — Open interactive case study (e.g. open alpasfarm, open pamtrack)',
            '  demo <pam|farm>     — Jump straight to a live interactive sandbox',
            '  stack               — Primary languages, frameworks & cloud tools',
            '  contact             — Email, mobile, LinkedIn, GitHub & alpasfarm.online',
            '  copy email / phone  — Copy contact details to clipboard',
            '  clear               — Clear terminal output'
          ]);
          return;
        }
        if (lower === 'whoami') {
          appendCliLine(trimmed, [
            'Marlon Jr. Aberte (@Aberte-m4rlon)',
            'Role:      Junior Software Developer · Full-Stack Web Developer',
            'Location:  Bulalacao, Oriental Mindoro, Philippines',
            'Education: BS in Information Technology — Mindoro State University (Bongabong Campus)',
            'Flagship:  ALPASFARM (https://alpasfarm.online/) — ISO/IEC 25010: 3.53/4.00 | UTAUT: 3.63/4.00',
            'Focus:     PHP/Laravel 10, MySQL/PostgreSQL, JavaScript/TypeScript/React, Python CV'
          ]);
          return;
        }
        if (lower === 'education') {
          appendCliLine(trimmed, [
            'Degree:     Bachelor of Science in Information Technology (Aug 2023 – Present)',
            'School:     Mindoro State University – Bongabong Campus (Labasan, Bongabong, Oriental Mindoro)',
            'Coursework: Software Development, Database Design & Management, Web Technologies, Networking, System Analysis, UI/UX Design',
            'Reference:  Glenda C. Binay — Instructor, Information Technology Society (ITS)'
          ]);
          return;
        }
        if (lower === 'certs' || lower === 'certifications') {
          appendCliLine(trimmed, [
            'Featured Certifications & Training (plus 18 Signed Seminar Series PDFs):',
            '  [Oct 2026] Cyber Threat Management — Cisco Networking Academy (Digital Credential)',
            '  [Nov 2026] 8th MIMAROPA Regional IT Congress — Divine Word College of Calapan, Inc.',
            '  [Oct 2026] Minds Meet Interface: Effective UI Design — Certificate of Participation',
            '  [Oct 2026] Cyber Security 101: Legal Rights & Protective Measures — Certificate of Appreciation',
            '  [Aug 2026] Code to Success: Mastering SDLC — Clarendon College / JPCS & PSITE MIMAROPA'
          ]);
          return;
        }
        if (lower === 'resume') {
          appendCliLine(trimmed, [
            '=== MARLON JR. ABERTE — SOFTWARE DEVELOPER RESUME SNAPSHOT ===',
            'Bulalacao, Oriental Mindoro, PH | 09566832892 | abertemarlonjr@gmail.com',
            'Lead Developer — ALPASFARM (Jun 2026 – Nov 2026) | https://alpasfarm.online/',
            '  • 12+ modules, 10+ migrations, 15 Eloquent models, 13 controllers, 35+ Blade views',
            '  • Roboflow CV AI Health & Re-ID Scanner, Gate Camera counting, QR ear-tag scanning',
            '  • Cloudflare + Google OAuth, linear-regression weight forecasting, Chart.js dashboards',
            '  • End-user validation: 3.53 / 4.00 (ISO/IEC 25010) & 3.63 / 4.00 (UTAUT)',
            'BSIT — Mindoro State University – Bongabong Campus (Aug 2023 – Present)'
          ]);
          return;
        }
        if (lower === 'ls projects' || lower === 'projects' || lower === 'ls') {
          appendCliLine(trimmed, PROJECTS.map((p) =>
            `${p.index}  ${p.id.padEnd(11, ' ')}  ${p.name} ${p.liveUrl ? '[LIVE]' : '[REPO]'}`
          ));
          return;
        }
        if (lower === 'stack') {
          appendCliLine(trimmed, [
            'Languages:  PHP, JavaScript, TypeScript, Python, HTML5, CSS3, SQL',
            'Frameworks: Laravel 10, React 18, Tailwind CSS, Bootstrap, Blade, Chart.js, Express',
            'AI & CV:    Roboflow, YOLO, ONNX Runtime, Gemini Vision, Groq Fallback, RTSP Gateways',
            'Data & Ops: MySQL, PostgreSQL, Supabase, Cloudflare, Google OAuth, Git/GitHub, Docker, Vercel'
          ]);
          return;
        }
        if (lower === 'contact') {
          appendCliLine(trimmed, [
            'Email:    abertemarlonjr@gmail.com',
            'Mobile:   09566832892',
            'LinkedIn: https://www.linkedin.com/in/marlon-jr-aberte-b54305428',
            'GitHub:   https://github.com/Aberte-m4rlon',
            'Web:      https://alpasfarm.online/',
            'Tip:      Type "copy email" or "copy phone" to copy instantly.'
          ]);
          return;
        }
        if (lower === 'copy email') {
          copyText('abertemarlonjr@gmail.com', 'Copied abertemarlonjr@gmail.com');
          appendCliLine(trimmed, ['Copied abertemarlonjr@gmail.com to clipboard.']);
          return;
        }
        if (lower === 'copy phone') {
          copyText('09566832892', 'Copied 09566832892');
          appendCliLine(trimmed, ['Copied 09566832892 to clipboard.']);
          return;
        }
        if (lower.startsWith('open ')) {
          const target = lower.slice(5).trim();
          const match = PROJECTS.find((p) => p.id === target || p.name.toLowerCase().includes(target));
          if (match) {
            appendCliLine(trimmed, [`Opening case study for ${match.name}...`]);
            openProjectModal(match.id);
          } else {
            appendCliLine(trimmed, [`Project "${target}" not found. Run "ls projects" to see valid IDs.`]);
          }
          return;
        }
        if (lower.startsWith('demo')) {
          const arg = lower.slice(4).trim();
          const tab = arg.includes('farm') || arg.includes('alpas') ? 'alpasfarm' : 'pamtrack';
          switchSandbox(tab);
          document.getElementById('demos').scrollIntoView({ behavior: 'smooth' });
          appendCliLine(trimmed, [`Launched ${tab === 'alpasfarm' ? 'ALPASFARM Gate & AI' : 'PamTrack Route'} sandbox.`]);
          return;
        }

        appendCliLine(trimmed, [`Unknown command: "${trimmed}". Type "help" for available commands.`]);
      }

      const cliHistory = [];
      let cliHistoryIdx = -1;

      document.getElementById('cli-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const val = cliInput.value.trim();
        if (val) {
          cliHistory.push(val);
          cliHistoryIdx = cliHistory.length;
        }
        executeCli(val);
        cliInput.value = '';
      });

      cliInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' && cliHistory.length) {
          e.preventDefault();
          cliHistoryIdx = Math.max(0, cliHistoryIdx - 1);
          cliInput.value = cliHistory[cliHistoryIdx] || '';
        } else if (e.key === 'ArrowDown' && cliHistory.length) {
          e.preventDefault();
          cliHistoryIdx = Math.min(cliHistory.length, cliHistoryIdx + 1);
          cliInput.value = cliHistory[cliHistoryIdx] || '';
        }
      });

      document.querySelectorAll('.cli-chip').forEach((btn) => {
        btn.addEventListener('click', () => executeCli(btn.dataset.cli));
      });

      document.getElementById('cli-clear-btn').addEventListener('click', () => executeCli('clear'));

      // Initial welcome lines
      appendCliLine(null, [
        'Welcome to Marlon Jr. Aberte’s interactive portfolio shell (v2.1).',
        'Type "help", "resume", "education", or "certs" — or click any chip above.'
      ]);

      // =========================================================================
      // 6. CONTACT & COLLABORATION BRIEF COMPOSER
      // =========================================================================
      document.getElementById('copy-email-btn').addEventListener('click', () => {
        copyText('abertemarlonjr@gmail.com', 'Email copied: abertemarlonjr@gmail.com');
      });

      document.getElementById('copy-phone-btn').addEventListener('click', () => {
        copyText('09566832892', 'Mobile copied: 09566832892');
      });

      document.getElementById('scope-pills').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-scope]');
        if (!btn) return;
        state.activeScope = btn.dataset.scope;
        document.querySelectorAll('#scope-pills [data-scope]').forEach((b) => {
          const active = b.dataset.scope === state.activeScope;
          b.setAttribute('aria-pressed', String(active));
          b.classList.toggle('text-[var(--muted-foreground)]', !active);
        });
      });

      function buildInquiryBrief() {
        const name = document.getElementById('inquiry-name').value.trim() || 'Prospective Collaborator';
        const org = document.getElementById('inquiry-org').value.trim();
        const msg = document.getElementById('inquiry-message').value.trim();
        const subject = `[${state.activeScope}] Inquiry from ${name}${org ? ' (' + org + ')' : ''}`;
        const body = [
          `Hi Marlon,`,
          ``,
          `Track: ${state.activeScope}`,
          `From: ${name}${org ? ' — ' + org : ''}`,
          ``,
          msg || '(Add project or role details here)',
          ``,
          `Sent via your interactive portfolio.`
        ].join('\n');
        return { subject, body };
      }

      document.getElementById('inquiry-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const { subject, body } = buildInquiryBrief();
        const url = `mailto:abertemarlonjr@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(url, '_blank');
        showToast('Opening your email client with the pre-filled brief');
      });

      document.getElementById('inquiry-copy-btn').addEventListener('click', () => {
        const { subject, body } = buildInquiryBrief();
        copyText(`Subject: ${subject}\n\n${body}`, 'Formatted inquiry brief copied');
      });

      // =========================================================================
      // 7. COMMAND PALETTE (Cmd/Ctrl + K) & MOBILE MENU
      // =========================================================================
      const cmdModal = document.getElementById('cmd-modal');
      const cmdInput = document.getElementById('cmd-input');
      const cmdResults = document.getElementById('cmd-results');

      const CMD_ITEMS = [
        ...PROJECTS.map((p) => ({
          title: `Open ${p.name}`,
          subtitle: p.tagline,
          tag: 'Case Study',
          action: () => openProjectModal(p.id)
        })),
        {
          title: 'View Education, ISO/UTAUT Validation & Certifications',
          subtitle: 'BSIT MinSU Bongabong · Cisco Cyber Threat Mgmt · 23 Credentials',
          tag: 'Background',
          action: () => document.getElementById('background').scrollIntoView({ behavior: 'smooth' })
        },
        {
          title: 'Launch PamTrack Route & Fare Simulator',
          subtitle: 'Interactive Oriental Mindoro corridor & discount calculator',
          tag: 'Sandbox',
          action: () => { switchSandbox('pamtrack'); document.getElementById('demos').scrollIntoView({ behavior: 'smooth' }); }
        },
        {
          title: 'Launch ALPASFARM Gate & AI Screening Demo',
          subtitle: 'Simulated Tapo RTSP counter & 8-view camera sweep',
          tag: 'Sandbox',
          action: () => { switchSandbox('alpasfarm'); document.getElementById('demos').scrollIntoView({ behavior: 'smooth' }); }
        },
        {
          title: 'Jump to Evidence-Backed Skills Matrix',
          subtitle: 'PHP/Laravel, MySQL/Postgres, React/TS, Roboflow/YOLO CV',
          tag: 'Section',
          action: () => document.getElementById('capabilities').scrollIntoView({ behavior: 'smooth' })
        },
        {
          title: 'Focus Interactive CLI Terminal',
          subtitle: 'Run resume, education, certs, whoami, ls projects',
          tag: 'Tool',
          action: () => { document.getElementById('terminal').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => cliInput.focus(), 250); }
        },
        {
          title: 'Copy Email (abertemarlonjr@gmail.com)',
          subtitle: 'Quick clipboard copy',
          tag: 'Action',
          action: () => copyText('abertemarlonjr@gmail.com', 'Email copied: abertemarlonjr@gmail.com')
        },
        {
          title: 'Copy Mobile Number (09566832892)',
          subtitle: 'Quick clipboard copy',
          tag: 'Action',
          action: () => copyText('09566832892', 'Mobile copied: 09566832892')
        },
        {
          title: 'Open LinkedIn Profile',
          subtitle: 'linkedin.com/in/marlon-jr-aberte-b54305428',
          tag: 'External',
          action: () => window.open('https://www.linkedin.com/in/marlon-jr-aberte-b54305428', '_blank', 'noopener,noreferrer')
        },
        {
          title: 'Open ALPASFARM Production (alpasfarm.online)',
          subtitle: 'Live smart livestock management system',
          tag: 'External',
          action: () => window.open('https://alpasfarm.online/', '_blank', 'noopener,noreferrer')
        }
      ];

      function renderCmdResults(query) {
        const q = (query || '').trim().toLowerCase();
        const matches = CMD_ITEMS.filter((item) =>
          !q || item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
        );
        if (!matches.length) {
          cmdResults.innerHTML = '<div class="px-3 py-6 text-center text-xs text-[var(--muted-foreground)]">No matching commands.</div>';
          return;
        }
        cmdResults.innerHTML = matches.map((item, idx) => `
          <button type="button" data-cmd-idx="${idx}"
                  class="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[var(--accent)] transition-colors flex items-center justify-between gap-3 cursor-pointer focus-ring">
            <div class="min-w-0">
              <div class="text-xs font-semibold text-[var(--foreground)] truncate">${escapeHtml(item.title)}</div>
              <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(item.subtitle)}</div>
            </div>
            <span class="chip-neutral px-2 py-0.5 rounded font-mono text-xs shrink-0">${escapeHtml(item.tag)}</span>
          </button>
        `).join('');

        cmdResults.querySelectorAll('[data-cmd-idx]').forEach((btn, i) => {
          btn.addEventListener('click', () => {
            closeCmdPalette();
            matches[i].action();
          });
        });
      }

      function openCmdPalette() {
        cmdModal.classList.remove('hidden');
        cmdInput.value = '';
        renderCmdResults('');
        setTimeout(() => cmdInput.focus(), 20);
      }

      function closeCmdPalette() {
        cmdModal.classList.add('hidden');
      }

      document.getElementById('cmd-palette-trigger').addEventListener('click', openCmdPalette);
      document.getElementById('cmd-backdrop').addEventListener('click', closeCmdPalette);
      cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));

      // Mobile menu
      const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = !mobileDrawer.classList.contains('hidden');
        mobileDrawer.classList.toggle('hidden', isOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
      });
      document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.add('hidden');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
      });

      // Global keyboard shortcuts
      document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          if (cmdModal.classList.contains('hidden')) openCmdPalette();
          else closeCmdPalette();
          return;
        }
        if (e.key === 'Escape') {
          if (!cmdModal.classList.contains('hidden')) closeCmdPalette();
          else if (!certModal.classList.contains('hidden')) closeCertModal();
          else if (!projectModal.classList.contains('hidden')) closeProjectModal();
          return;
        }
        if (!certModal.classList.contains('hidden')) {
          if (e.key === 'ArrowLeft') document.getElementById('cert-modal-prev').click();
          if (e.key === 'ArrowRight') document.getElementById('cert-modal-next').click();
          return;
        }
        if (!projectModal.classList.contains('hidden')) {
          if (e.key === 'ArrowLeft') document.getElementById('modal-prev-btn').click();
          if (e.key === 'ArrowRight') document.getElementById('modal-next-btn').click();
        }
      });

      // =========================================================================
      // 8. AMBIENT MICRO-INTERACTIONS (Spotlight Sheen, Scroll-Spy, Reveals)
      // =========================================================================
      document.addEventListener('pointermove', (e) => {
        const card = e.target.closest('.spotlight-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });

      const scrollBar = document.getElementById('scroll-progress');
      const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
      const trackedSections = navLinks
        .map((el) => ({ el, section: document.getElementById(el.dataset.navSection) }))
        .filter((x) => x.section);

      function updateScrollUI() {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        if (scrollBar) scrollBar.style.width = `${pct.toFixed(1)}%`;

        let currentId = '';
        const offset = 150;
        for (const item of trackedSections) {
          if (item.section.getBoundingClientRect().top <= offset) {
            currentId = item.section.id;
          }
        }
        navLinks.forEach((link) => {
          link.setAttribute('data-active', String(link.dataset.navSection === currentId));
        });
      }

      window.addEventListener('scroll', updateScrollUI, { passive: true });

      const revealEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
        revealEls.forEach((el) => io.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
      }

      // =========================================================================
      // INITIALIZE
      // =========================================================================
      renderProjects();
      renderCapabilities();
      renderCredentials();
      populateMindoroSelects();
      updatePamtrackUI();
      renderFarmAnimals();
      renderSweepViews(0);
      resizeTopologyCanvas();
      updateScrollUI();
    })();
