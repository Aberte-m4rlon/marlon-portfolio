import './styles.css';
import {
  ACCENTS,
  PARTICLE_MODES,
  readCssVar,
  spawnFloatingBurst,
  createSfxEngine,
  initAmbientAndFx,
  initTactilePhysics,
  initClockAndCounters,
  createThemeController,
  createExplorerTracker
} from './interactive.js';
import {
  initKineticMarquee,
  renderCapabilityRadar,
  initCodeSprintArcade
} from './arcade.js';

(function () {
  'use strict';

  // =========================================================================
  // BOOT SUPER-INTERACTIVE ENGINES
  // =========================================================================
  const sfx = createSfxEngine();
  const fx = initAmbientAndFx();
  const physics = initTactilePhysics();
  initClockAndCounters();

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast-banner');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('opacity-0', 'translate-y-2');
    el.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('opacity-0', 'translate-y-2');
      el.classList.remove('opacity-100', 'translate-y-0');
    }, 2600);
  }

  const explorer = createExplorerTracker({
    sfx,
    launchConfetti: fx.launchConfetti,
    showToast
  });

  const themeCtrl = createThemeController(sfx, () => {
    explorer.unlock('customize');
  });

  const headerSoundBtn = document.getElementById('sound-toggle-btn');
  if (headerSoundBtn) {
    headerSoundBtn.addEventListener('click', () => {
      const on = sfx.toggle();
      showToast(on ? 'Tactile UI audio FX enabled' : 'Tactile UI audio FX muted');
    });
  }

  // =========================================================================
  // DATA: 100% Grounded in Marlon Aberte's Verified GitHub, Drive & Gmail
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
      liveUrl: 'https://bplo-0.vercel.app',
      repoUrl: 'https://github.com/Aberte-m4rlon/BPLO0',
      previewImg: '/previews/bplo.jpg',
      iframeAllowed: true,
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
      previewImg: '/previews/barangay.jpg',
      iframeAllowed: true,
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
      id: 'quickstay',
      index: '05',
      name: 'QuickStay',
      repo: 'Aberte-m4rlon/quickstay',
      tagline: 'Three-Sided Property Rental, Inquiry & Direct Messaging Platform',
      categories: ['Full-Stack'],
      layers: ['frontend', 'data'],
      year: '2025',
      liveUrl: 'https://quickstay-liart.vercel.app',
      repoUrl: 'https://github.com/Aberte-m4rlon/quickstay',
      previewImg: '/previews/quickstay.jpg',
      iframeAllowed: true,
      summary: 'Laravel accommodation marketplace connecting property owners, renters, and platform administrators with searchable property listings, direct owner-renter messaging, booking inquiries, and stay reviews.',
      problem: 'Local boarding houses and short-stay rentals often rely on scattered social media posts with no structured search, inquiry tracking, or verified renter feedback.',
      solution: 'Developed a three-role Laravel + Alpine.js + Flowbite web app unifying property publishing, search filtering, inquiry management, messaging threads, and review moderation.',
      stack: ['Laravel', 'PHP', 'PostgreSQL', 'Supabase', 'Blade', 'Tailwind CSS', 'Vite'],
      highlights: [
        'Dedicated Owner, Renter, and Admin portals with curated verified listings across BGC, Makati, Katipunan, Ortigas, Taft, and Cebu',
        'Integrated owner-to-renter messaging, structured stay inquiries, and resident ratings/reviews',
        'Overhauled hospitality landing UI backed by Supabase PostgreSQL migrations and seeded listings'
      ],
      architecture: [
        { layer: 'Interactive UI', detail: 'Blade + Alpine.js + Tailwind CSS Hospitality Showcase & Search' },
        { layer: 'Marketplace Roles', detail: 'Admin Oversight, Owner Property & Message Controllers, Renter Search & Review Flows' },
        { layer: 'Persistence', detail: 'Laravel Eloquent ORM + Supabase PostgreSQL / SQLite Fallback + Session Auth' }
      ]
    },
    {
      id: 'games',
      index: '06',
      name: 'Lumi & Friends — Learn & Play',
      repo: 'Aberte-m4rlon/games',
      tagline: 'Interactive 9-Module Early-Childhood Educational Web Arcade',
      categories: ['Interactive'],
      layers: ['frontend', 'data'],
      year: '2026',
      liveUrl: 'https://games-chi-sable.vercel.app',
      repoUrl: 'https://github.com/Aberte-m4rlon/games',
      previewImg: '/previews/games.jpg',
      iframeAllowed: true,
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
      projectIds: ['alpasfarm', 'pamtrack', 'quickstay', 'games']
    },
    {
      id: 'backend',
      label: 'Backend, Databases & Civic Systems',
      short: 'Backend & Civic',
      headline: 'Multi-role relational backends built for data integrity and daily operations.',
      description: 'Experienced designing relational MySQL and PostgreSQL schemas, REST APIs, Eloquent/Sequelize models, secure OAuth/Cloudflare authentication, and multi-role municipal portals.',
      skills: ['Laravel 10', 'PHP', 'MySQL', 'PostgreSQL', 'Node.js', 'Express', 'Sequelize', 'Supabase'],
      projectIds: ['alpasfarm', 'bplo', 'barangay', 'quickstay', 'pamtrack']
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
      projectIds: ['alpasfarm', 'pamtrack', 'barangay']
    }
  ];

  const CREDENTIALS = [
    // 10 Real Named Certificates (retrieved from Marlon's Gmail & linked participant folders)
    { id: 'mimaropa-8th', title: '8th MIMAROPA Regional IT Congress (CODE GREEN 2026)', issuer: 'Divine Word College of Calapan, Inc. · School of IT & JPCS', date: 'Nov 20, 2026', category: 'UI & Leadership', featured: true, image: '/certs/mimaropa-8th.jpg' },
    { id: 'minds-meet-interface', title: 'Minds Meet Interface: How User Behaviour Shapes Effective UI Design', issuer: 'Mindoro State University · JPCS MinSU Bongabong Chapter', date: 'Oct 17, 2026', category: 'UI & Leadership', featured: true, image: '/certs/minds-meet-interface.jpg' },
    { id: 'cyber-security-101', title: 'Cyber Security 101: Legal Rights, Daily Threats & Protective Measures', issuer: 'Mindoro State University · JPCS (Certificate of Appreciation)', date: 'Oct 18, 2026', category: 'Security', featured: true, image: '/certs/cyber-security-101.jpg' },
    { id: 'mastering-sdlc', title: 'Code to Success: Mastering Software Development Life Cycle (SDLC)', issuer: 'Clarendon College · JPCS & PSITE MIMAROPA', date: 'Aug 12, 2026', category: 'AI & Dev', featured: true, image: '/certs/mastering-sdlc.jpg' },
    { id: 'infosectrain-coasp', title: 'Inside COASP: Offensive Security for Modern AI Systems (2 CPE)', issuer: 'InfosecTrain · Certificate of Achievement (ID: ISTE26x784860812)', date: 'Aug 12, 2026', category: 'Security', featured: true, image: '/certs/infosectrain-coasp.jpg' },
    { id: 'cloud-essentials', title: 'Cloud Computing Essentials: AWS, Microsoft Azure & Google Cloud', issuer: 'Clarendon College · JPCS & PSITE MIMAROPA (Certificate of Appreciation)', date: 'Aug 11, 2026', category: 'AI & Dev', featured: true, image: '/certs/cloud-essentials.jpg' },
    { id: 'will-ai-take-your-job', title: 'Will AI Take Your Job? Skills You Need in an AI-Powered World', issuer: 'Mindoro State University · JPCS MinSU Bongabong Chapter', date: 'Oct 23, 2026', category: 'AI & Dev', featured: false, image: '/certs/will-ai-take-your-job.jpg' },
    { id: 'deepfakes-misinfo', title: 'Deepfakes & Misinformation: Navigating Truth in the Digital Age', issuer: 'Mindoro State University · JPCS MinSU Bongabong Chapter', date: 'Oct 18, 2026', category: 'Security', featured: false, image: '/certs/deepfakes-misinfo.jpg' },
    { id: 'techspark', title: 'TECHSPARK: Turning Ideas Into Digital Responsibilities', issuer: 'Mindoro State University · JPCS MinSU Bongabong Chapter', date: 'Oct 17, 2026', category: 'UI & Leadership', featured: false, image: '/certs/techspark.jpg' },
    { id: 'cybersecurity-digital-age', title: 'Cybersecurity in the Digital Age: Threats, Defenses & Best Practices', issuer: 'Clarendon College · JPCS & PSITE MIMAROPA', date: 'Aug 12, 2026', category: 'Security', featured: false, image: '/certs/cybersecurity-digital-age.jpg' },
    // Verified Digital Credential (Cisco NetAcad completion email; PDF hosted behind NetAcad login)
    { id: 'cisco-ctm', title: 'Cyber Threat Management', issuer: 'Cisco Networking Academy · Verified via NetAcad Completion Email', date: 'Oct 27, 2026', category: 'Security', featured: true, badge: 'NetAcad Verified', image: '' }
  ];

  // =========================================================================
  // STATE
  // =========================================================================
  const state = {
    category: 'all',
    search: '',
    tagFilter: '',
    layerFilter: '',
    viewMode: 'grid',
    activeModalIndex: -1,
    activeCertIndex: -1,
    activeCapability: 'frontend',
    certFilter: 'gallery',
    deckIndex: 0,
    activeScope: 'Junior Developer Role',
    pamOrigin: 'Bongabong',
    pamDest: 'Pinamalayan',
    pamDiscount: false,
    pamSimRunning: false,
    pamSimProgress: 0,
    pamSirenActive: false,
    goatCount: 14,
    sheepCount: 6,
    selectedAnimalId: 'GOAT-014',
    sweepRunning: false,
    farmForecastDays: 60,
    farmAutoStream: false,
    compareIds: [],
    devPassFlipped: false,
    resumeMode: 'sheet',
    resumeFocus: 'all'
  };

  // =========================================================================
  // UTILITIES
  // =========================================================================
  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      sfx.play('success');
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
      sfx.play('success');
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

  function scrambleText(el, targetText) {
    if (!el) return;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.textContent = targetText;
      return;
    }
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let frame = 0;
    const totalFrames = 14;
    const timer = setInterval(() => {
      frame += 1;
      const reveal = Math.floor((frame / totalFrames) * targetText.length);
      let out = '';
      for (let i = 0; i < targetText.length; i++) {
        if (i < reveal || targetText[i] === ' ') {
          out += targetText[i];
        } else {
          out += chars[(i * 7 + frame * 3) % chars.length];
        }
      }
      el.textContent = out;
      if (frame >= totalFrames) {
        clearInterval(timer);
        el.textContent = targetText;
      }
    }, 24);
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
  // 0. HERO INTERACTIVE PERSPECTIVE LENS SWITCHER
  // =========================================================================
  const HERO_LENSES = {
    all: {
      phrase: 'real communities',
      layer: '',
      category: 'all',
      note: 'I’m <strong class="text-[var(--foreground)] font-semibold">Marlon Jr. Aberte</strong> — a Junior Software &amp; Full-Stack Web Developer crafting resilient software across <span class="font-mono text-xs text-[var(--foreground)]">PHP/Laravel</span>, <span class="font-mono text-xs text-[var(--foreground)]">MySQL/PostgreSQL</span>, <span class="font-mono text-xs text-[var(--foreground)]">TypeScript/React</span>, and <span class="font-mono text-xs text-[var(--foreground)]">Python</span>. Lead developer of <a href="https://alpasfarm.online/" target="_blank" rel="noopener noreferrer" class="font-mono text-xs text-[var(--link)] underline underline-offset-4 hover:opacity-80">alpasfarm.online</a>, validated with end users against ISO/IEC 25010 and UTAUT standards.'
    },
    fullstack: {
      phrase: 'scalable web apps',
      layer: 'frontend',
      category: 'Full-Stack',
      note: 'Full-stack product engineering from database migrations and REST APIs to responsive Blade, Tailwind, and React/TypeScript PWAs — shipped across <strong class="text-[var(--foreground)] font-semibold">5 production &amp; academic full-stack systems</strong>.'
    },
    civic: {
      phrase: 'Mindoro LGUs',
      layer: 'civic',
      category: 'Civic Tech',
      note: 'Building transparent, dependable municipal software for Oriental Mindoro — including <strong class="text-[var(--foreground)] font-semibold">PamTrack</strong> (15 LGUs), <strong class="text-[var(--foreground)] font-semibold">BPLO Permit Portal</strong>, and <strong class="text-[var(--foreground)] font-semibold">Barangay Operations (BORS)</strong>.'
    },
    ai: {
      phrase: 'smart vision farms',
      layer: 'ai',
      category: 'AI & Vision',
      note: 'Pragmatic applied AI deployed in the field on <a href="https://alpasfarm.online/" target="_blank" rel="noopener noreferrer" class="font-mono text-xs text-[var(--link)] underline underline-offset-4">alpasfarm.online</a> — combining <span class="font-mono text-xs text-[var(--foreground)]">Roboflow + YOLO/ONNX</span>, Tapo RTSP gate counting, Gemini → Groq failover health screening, and linear-regression weight forecasting.'
    }
  };

  document.getElementById('hero-lens-group').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lens]');
    if (!btn) return;
    const key = btn.dataset.lens;
    const lens = HERO_LENSES[key];
    if (!lens) return;
    sfx.play('switch');

    document.querySelectorAll('#hero-lens-group [data-lens]').forEach((b) => {
      const active = b.dataset.lens === key;
      b.setAttribute('aria-selected', String(active));
      b.classList.toggle('text-[var(--muted-foreground)]', !active);
    });

    scrambleText(document.getElementById('hero-dynamic-phrase'), lens.phrase);
    document.getElementById('hero-lens-note').innerHTML = lens.note;

    state.layerFilter = lens.layer;
    state.category = lens.category;
    document.querySelectorAll('#category-filters [data-category]').forEach((b) => {
      const active = b.dataset.category === state.category;
      b.setAttribute('aria-selected', String(active));
      b.classList.toggle('text-[var(--muted-foreground)]', !active);
    });
    updateTopologyReadout();
    renderProjects();
    drawTopology();
  });

  // =========================================================================
  // 1. DRAGGABLE SPRING-PHYSICS SYSTEMS TOPOLOGY CANVAS
  // =========================================================================
  const TOPOLOGY_NODES = [
    { id: 'frontend', label: 'Frontend / PWA', sub: 'React · TS · Motion', x: 0.23, y: 0.24, chartToken: '--chart-1', ox: 0, oy: 0, vx: 0, vy: 0 },
    { id: 'ai', label: 'AI & Vision', sub: 'YOLO · ONNX · Gemini', x: 0.77, y: 0.24, chartToken: '--chart-2', ox: 0, oy: 0, vx: 0, vy: 0 },
    { id: 'realtime', label: 'Realtime & Maps', sub: 'OSRM · Socket · RTSP', x: 0.50, y: 0.52, chartToken: '--chart-3', ox: 0, oy: 0, vx: 0, vy: 0 },
    { id: 'civic', label: 'Civic & LGU', sub: 'Laravel · Express', x: 0.23, y: 0.80, chartToken: '--chart-4', ox: 0, oy: 0, vx: 0, vy: 0 },
    { id: 'data', label: 'Data & Auth', sub: 'Supabase · Postgres', x: 0.77, y: 0.80, chartToken: '--primary', ox: 0, oy: 0, vx: 0, vy: 0 }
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
  let canvasH = 256;
  let hoveredNodeId = null;
  let pulsePhase = 0;

  let draggingNode = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragMoved = false;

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

  function getNodeBaseCoords(node) {
    const padX = Math.min(72, canvasW * 0.18);
    const padY = 44;
    return {
      x: padX + (node.x - 0.18) / 0.64 * (canvasW - padX * 2),
      y: padY + (node.y - 0.22) / 0.60 * (canvasH - padY * 2)
    };
  }

  function getNodeCoords(node) {
    const base = getNodeBaseCoords(node);
    return { x: base.x + node.ox, y: base.y + node.oy };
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

  function stepTopologyPhysics() {
    const k = 0.085;
    const damp = 0.80;

    // Gentle edge coupling when dragging
    if (draggingNode) {
      TOPOLOGY_EDGES.forEach(([aId, bId]) => {
        if (aId === draggingNode.id || bId === draggingNode.id) {
          const other = TOPOLOGY_NODES.find((n) => n.id === (aId === draggingNode.id ? bId : aId));
          if (other) {
            other.vx += (draggingNode.ox * 0.22 - other.ox) * 0.06;
            other.vy += (draggingNode.oy * 0.22 - other.oy) * 0.06;
          }
        }
      });
    }

    TOPOLOGY_NODES.forEach((n) => {
      if (n === draggingNode) return;
      n.vx = (n.vx - n.ox * k) * damp;
      n.vy = (n.vy - n.oy * k) * damp;
      n.ox += n.vx;
      n.oy += n.vy;
      if (Math.abs(n.ox) < 0.05 && Math.abs(n.vx) < 0.05) { n.ox = 0; n.vx = 0; }
      if (Math.abs(n.oy) < 0.05 && Math.abs(n.vy) < 0.05) { n.oy = 0; n.vy = 0; }
    });
  }

  function drawTopology() {
    const bg = readCssVar('--content', '#18181b');
    const card = readCssVar('--card', '#27272a');
    const border = readCssVar('--border', '#3f3f46');
    const fg = readCssVar('--foreground', '#fafafa');
    const muted = readCssVar('--muted-foreground', '#a1a1aa');
    const primary = readCssVar('--primary', '#115e42');

    ctx.clearRect(0, 0, canvasW, canvasH);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Subtle blueprint grid dots
    ctx.save();
    ctx.fillStyle = border;
    ctx.globalAlpha = 0.45;
    for (let gx = 16; gx < canvasW; gx += 24) {
      for (let gy = 16; gy < canvasH; gy += 24) {
        ctx.fillRect(gx, gy, 1.2, 1.2);
      }
    }
    ctx.restore();

    const activeId = (draggingNode && draggingNode.id) || state.layerFilter || hoveredNodeId;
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
      ctx.globalAlpha = isLit ? (activeId ? 0.78 : 0.34) : 0.14;
      ctx.lineWidth = isLit && activeId ? 2 : 1.25;
      ctx.stroke();

      if (isLit) {
        const t = (pulsePhase + idx * 0.17) % 1;
        const px = a.x + (b.x - a.x) * t;
        const py = a.y + (b.y - a.y) * t;
        ctx.beginPath();
        ctx.arc(px, py, activeId ? 3 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = primary;
        ctx.globalAlpha = activeId ? 0.95 : 0.6;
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
      const isHovered = hoveredNodeId === node.id || draggingNode === node;
      const dimmed = activeId && activeId !== node.id &&
        !TOPOLOGY_EDGES.some(([a, b]) => (a === activeId && b === node.id) || (b === activeId && a === node.id));
      const accentColor = readCssVar(node.chartToken, primary);

      ctx.save();
      ctx.globalAlpha = dimmed ? 0.42 : 1;

      if (draggingNode === node) {
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 16;
      }

      drawRoundedRect(ctx, x - boxW / 2, y - boxH / 2, boxW, boxH, 10);
      ctx.fillStyle = card;
      ctx.fill();

      ctx.lineWidth = isSelected || isHovered ? 2 : 1;
      ctx.strokeStyle = isSelected || isHovered ? accentColor : border;
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(x - boxW / 2 + 12, y - 5, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = accentColor;
      ctx.fill();

      ctx.fillStyle = fg;
      ctx.font = '600 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label, x - boxW / 2 + 20, y - 6, boxW - 26);

      const matchCount = PROJECTS.filter((p) => p.layers.includes(node.id)).length;
      ctx.fillStyle = muted;
      ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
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
    for (let i = TOPOLOGY_NODES.length - 1; i >= 0; i--) {
      const node = TOPOLOGY_NODES[i];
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
      caption.textContent = 'Drag nodes or click (Frontend, AI/CV, Civic/Gov, Realtime, Data)';
      resetBtn.classList.add('hidden');
      jumpBtn.classList.add('hidden');
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    const hit = hitTestNode(e.clientX, e.clientY);
    if (!hit) return;
    draggingNode = hit;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragMoved = false;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    sfx.play('click');
  });

  canvas.addEventListener('pointermove', (e) => {
    if (draggingNode) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) > 6) dragMoved = true;
      const base = getNodeBaseCoords(draggingNode);
      const rect = canvas.getBoundingClientRect();
      const targetX = Math.max(64, Math.min(canvasW - 64, e.clientX - rect.left));
      const targetY = Math.max(28, Math.min(canvasH - 28, e.clientY - rect.top));
      draggingNode.ox = targetX - base.x;
      draggingNode.oy = targetY - base.y;
      draggingNode.vx = 0;
      draggingNode.vy = 0;
      drawTopology();
      return;
    }

    const hit = hitTestNode(e.clientX, e.clientY);
    const nextId = hit ? hit.id : null;
    if (nextId !== hoveredNodeId) {
      hoveredNodeId = nextId;
      canvas.style.cursor = hit ? 'grab' : 'default';
      drawTopology();
    }
  });

  function finishDrag(e) {
    if (!draggingNode) return;
    const node = draggingNode;
    draggingNode = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}

    if (dragMoved) {
      explorer.unlock('topology');
      sfx.play('switch');
    } else {
      state.layerFilter = state.layerFilter === node.id ? '' : node.id;
      updateTopologyReadout();
      renderProjects();
      explorer.unlock('topology');
      sfx.play('switch');
    }
    drawTopology();
  }

  canvas.addEventListener('pointerup', finishDrag);
  canvas.addEventListener('pointercancel', finishDrag);
  canvas.addEventListener('pointerleave', () => {
    if (!draggingNode && hoveredNodeId) {
      hoveredNodeId = null;
      drawTopology();
    }
  });

  // --- 3D FLIPPABLE HOLOGRAPHIC DEV PASS ---
  const devPassCard = document.getElementById('dev-pass-card');
  let hiCount = 12;
  try { hiCount = parseInt(localStorage.getItem('marlon-hi-count') || '12', 10) || 12; } catch (_) {}
  const hiCountEl = document.getElementById('dev-pass-hi-count');
  if (hiCountEl) hiCountEl.textContent = String(hiCount);

  function flipDevPass(force) {
    state.devPassFlipped = typeof force === 'boolean' ? force : !state.devPassFlipped;
    if (devPassCard) devPassCard.classList.toggle('is-flipped', state.devPassFlipped);
    sfx.play('flip');
    if (state.devPassFlipped) explorer.unlock('flip');
  }

  document.getElementById('dev-pass-flip-btn').addEventListener('click', (e) => { e.stopPropagation(); flipDevPass(true); });
  document.getElementById('dev-pass-unflip-btn').addEventListener('click', (e) => { e.stopPropagation(); flipDevPass(false); });
  if (devPassCard) {
    devPassCard.querySelector('.flip-face').addEventListener('click', (e) => {
      if (e.target.closest('button, a')) return;
      flipDevPass(true);
    });
  }
  document.getElementById('dev-pass-hi-btn').addEventListener('click', (e) => {
    hiCount += 1;
    try { localStorage.setItem('marlon-hi-count', String(hiCount)); } catch (_) {}
    if (hiCountEl) hiCountEl.textContent = String(hiCount);
    const rect = e.currentTarget.getBoundingClientRect();
    spawnFloatingBurst(rect.left + rect.width / 2, rect.top, '👋 Hi Marlon!', 1);
    spawnFloatingBurst(rect.left + rect.width / 2, rect.top, '✨', 3);
    sfx.play('combo', Math.min(8, hiCount - 10));
    showToast(`Wave #${hiCount} sent to Marlon!`);
  });
  document.getElementById('dev-pass-copy-btn').addEventListener('click', () => {
    copyText('abertemarlonjr@gmail.com', 'Email copied: abertemarlonjr@gmail.com');
  });

  // --- TOPOLOGY PULSE, SHAKE & RESET ---
  let topologyPulseBoost = 0;

  document.getElementById('topology-pulse-btn').addEventListener('click', () => {
    topologyPulseBoost = 1;
    sfx.play('whoosh');
    explorer.unlock('topology');
    showToast('Multi-hop signal burst firing across all architecture edges');
  });

  document.getElementById('topology-shake-btn').addEventListener('click', () => {
    TOPOLOGY_NODES.forEach((n) => {
      const angle = Math.random() * Math.PI * 2;
      const force = 14 + Math.random() * 14;
      n.vx += Math.cos(angle) * force;
      n.vy += Math.sin(angle) * force;
    });
    sfx.play('flip');
    explorer.unlock('topology');
  });

  document.getElementById('topology-reset-btn').addEventListener('click', () => {
    state.layerFilter = '';
    updateTopologyReadout();
    renderProjects();
    drawTopology();
    sfx.play('click');
  });

  document.getElementById('topology-jump-btn').addEventListener('click', () => {
    document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
    sfx.play('click');
  });

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    let lastFrame = 0;
    function tick(ts) {
      if (ts - lastFrame > 24) {
        const speed = 0.007 + topologyPulseBoost * 0.032;
        pulsePhase = (pulsePhase + speed) % 1;
        if (topologyPulseBoost > 0) topologyPulseBoost = Math.max(0, topologyPulseBoost - 0.018);
        stepTopologyPhysics();
        drawTopology();
        lastFrame = ts;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => resizeTopologyCanvas()).observe(document.getElementById('topology-canvas-wrap'));
  } else {
    window.addEventListener('resize', resizeTopologyCanvas);
  }

  // =========================================================================
  // 2. PROJECT EXPLORER (1-ROW AUTONOMOUS STREAM WITH ANIMATION LAG) & MODAL
  // =========================================================================
  const streamState = {
    offset: 0,
    velocity: -0.62,
    impulse: 0,
    auto: true,
    hovered: false,
    dragging: false,
    dragStartX: 0,
    dragLastX: 0,
    dragMoved: false,
    suppressClickUntil: 0,
    loopWidth: 0,
    trackEl: null,
    cards: [],
    cardLagVels: [],
    enterTimer: null
  };

  function buildStreamCardHtml(p, idx, isClone) {
    const hostLabel = p.liveUrl ? p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : p.repo;
    const highlightChip = p.id === 'alpasfarm'
      ? 'ISO 3.53 · UTAUT 3.63'
      : p.id === 'pamtrack'
        ? '15 LGUs · OSRM Routing'
        : p.id === 'games'
          ? '9 Mini-Games'
          : p.year;
    const previewBlock = p.previewImg ? `
      <button type="button" data-open-project="${p.id}" data-cursor="PREVIEW"
              class="relative block w-full overflow-hidden border-b border-[var(--border)] bg-[var(--content)] text-left cursor-pointer focus-ring group/preview"
              aria-label="Inspect live preview for ${escapeHtml(p.name)}">
        <div class="aspect-[16/10] w-full overflow-hidden">
          <img src="${p.previewImg}" alt="Real website preview of ${escapeHtml(p.name)}" loading="eager" draggable="false"
               class="stream-preview-img w-full h-full object-cover object-top" />
        </div>
        <div class="absolute inset-x-0 bottom-0 p-2.5 flex items-center justify-between gap-2 bg-gradient-to-t from-black/75 via-black/30 to-transparent">
          <span class="px-2 py-0.5 rounded-lg bg-black/65 backdrop-blur-md text-white font-mono text-[11px] border border-white/15">
            ${p.iframeAllowed ? 'Live Capture + Embed' : 'Real Live Capture'}
          </span>
          <span class="px-2.5 py-0.5 rounded-lg bg-white/95 text-neutral-900 font-semibold text-[11px] shadow-sm transition-transform duration-200 group-hover/preview:translate-x-0.5">
            Preview →
          </span>
        </div>
      </button>
    ` : '';
    const isCompared = state.compareIds.includes(p.id);
    return `
      <article ${isClone ? 'aria-hidden="true"' : ''}
               style="--stagger:${idx};"
               class="project-stream-card is-entering surface-elevated spotlight-card rounded-2xl flex flex-col justify-between min-w-0 overflow-hidden group">
        <div class="project-ribbon px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-mono">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="font-bold text-[var(--foreground)]">${p.index}</span>
            <span class="text-[var(--muted-foreground)]">/</span>
            <span class="text-[var(--muted-foreground)] truncate">${escapeHtml(hostLabel)}</span>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${p.liveUrl ? '<span class="status-live px-2 py-0.5 rounded-md font-mono text-[11px] font-medium">LIVE</span>' : ''}
            <span class="text-[var(--muted-foreground)] hidden sm:inline text-[11px]">${escapeHtml(highlightChip)}</span>
          </div>
        </div>

        ${previewBlock}

        <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5 min-w-0">
          <div class="space-y-2 min-w-0">
            <div>
              <h3 class="text-base sm:text-lg font-bold tracking-tight text-[var(--foreground)] truncate">${escapeHtml(p.name)}</h3>
              <p class="text-xs font-medium text-[var(--muted-foreground)] mt-0.5 line-clamp-1">${escapeHtml(p.tagline)}</p>
            </div>

            <p class="text-xs text-[var(--muted-foreground)] leading-relaxed line-clamp-2">
              ${escapeHtml(p.summary)}
            </p>

            <div class="flex flex-wrap gap-1 pt-0.5">
              ${p.stack.slice(0, 4).map((tech) => `
                <button type="button" data-tech="${escapeHtml(tech)}"
                        class="tech-filter-btn chip-neutral px-2 py-0.5 rounded-lg font-mono text-[11px] cursor-pointer hover:border-[var(--primary)] transition-colors">
                  ${escapeHtml(tech)}
                </button>
              `).join('')}
              ${p.stack.length > 4 ? `<span class="px-1.5 py-0.5 font-mono text-[11px] text-[var(--muted-foreground)]">+${p.stack.length - 4}</span>` : ''}
            </div>
          </div>

          <div class="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <button type="button" data-open-project="${p.id}" data-cursor="INSPECT"
                      class="btn-primary inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer focus-ring">
                <span>Inspect</span>
                <span class="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </button>
              <button type="button" data-compare-toggle="${p.id}" aria-pressed="${isCompared}"
                      class="tab-pill px-2.5 py-1.5 rounded-xl border border-[var(--border)] font-mono text-[11px] cursor-pointer focus-ring ${isCompared ? '' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}">
                ${isCompared ? '✓ Compare' : '⚖ Compare'}
              </button>
            </div>

            <div class="flex items-center gap-2.5 text-xs font-mono">
              ${p.sandboxTab ? `<button type="button" data-jump-sandbox="${p.sandboxTab}" class="text-[var(--link)] hover:underline cursor-pointer">Demo</button>` : ''}
              ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" data-cursor="OPEN ↗" class="text-[var(--link)] hover:underline">Live ↗</a>` : ''}
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" data-cursor="OPEN ↗" class="text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:underline">Code ↗</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    const list = getFilteredProjects();
    const container = document.getElementById('projects-container');
    const emptyEl = document.getElementById('projects-empty');
    const countLabel = document.getElementById('project-count-label');
    const banner = document.getElementById('active-filter-banner');
    const bannerText = document.getElementById('active-filter-text');
    const streamControls = document.getElementById('work-stream-controls');

    countLabel.textContent = `Showing ${list.length} of ${PROJECTS.length}`;
    if (streamControls) {
      streamControls.classList.toggle('hidden', state.viewMode === 'list');
    }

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
      streamState.trackEl = null;
      streamState.cards = [];
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');

    if (state.viewMode === 'list') {
      streamState.trackEl = null;
      streamState.cards = [];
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
            <button type="button" data-open-project="${p.id}" data-cursor="INSPECT"
                    class="btn-primary px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer focus-ring">
              Case Study →
            </button>
          </div>
        </article>
      `).join('');
    } else {
      container.className = 'project-stream-viewport';
      const loopList = list.length > 1 ? [...list, ...list] : list;
      const trackExtraClass = list.length === 1 ? 'mx-auto justify-center' : '';
      container.innerHTML = `
        <div class="project-stream-track ${trackExtraClass}">
          ${loopList.map((p, idx) => buildStreamCardHtml(p, idx % list.length, idx >= list.length)).join('')}
        </div>
      `;
      streamState.trackEl = container.querySelector('.project-stream-track');
      streamState.cards = Array.from(container.querySelectorAll('.project-stream-card'));
      streamState.cardLagVels = streamState.cards.map(() => 0);
      streamState.offset = 0;
      streamState.loopWidth = list.length > 1 && streamState.trackEl ? streamState.trackEl.scrollWidth / 2 : 0;

      if (streamState.enterTimer) clearTimeout(streamState.enterTimer);
      streamState.enterTimer = setTimeout(() => {
        streamState.cards.forEach((c) => c.classList.remove('is-entering'));
      }, 920);
    }
  }

  function syncCompareButtonsInDom() {
    document.querySelectorAll('#projects-container [data-compare-toggle]').forEach((btn) => {
      const active = state.compareIds.includes(btn.dataset.compareToggle);
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('text-[var(--muted-foreground)]', !active);
      btn.classList.toggle('hover:text-[var(--foreground)]', !active);
      btn.textContent = active ? '✓ Compare' : '⚖ Compare';
    });
  }

  // Autonomous 1-Row Stream + Cascading Spring Animation Lag Loop
  (function initProjectStreamEngine() {
    const viewport = document.getElementById('projects-container');
    if (!viewport) return;

    viewport.addEventListener('mouseenter', () => { streamState.hovered = true; });
    viewport.addEventListener('mouseleave', () => {
      streamState.hovered = false;
      streamState.dragging = false;
      viewport.classList.remove('is-dragging');
    });

    viewport.addEventListener('pointerdown', (e) => {
      if (state.viewMode === 'list' || e.target.closest('button, a, input')) return;
      streamState.dragging = true;
      streamState.dragMoved = false;
      streamState.dragStartX = e.clientX;
      streamState.dragLastX = e.clientX;
      viewport.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!streamState.dragging) return;
      const dx = e.clientX - streamState.dragLastX;
      streamState.dragLastX = e.clientX;
      if (Math.abs(e.clientX - streamState.dragStartX) > 6) {
        streamState.dragMoved = true;
      }
      streamState.offset += dx;
      streamState.impulse = dx * 0.45;
    });

    window.addEventListener('pointerup', () => {
      if (!streamState.dragging) return;
      streamState.dragging = false;
      viewport.classList.remove('is-dragging');
      if (streamState.dragMoved) {
        streamState.suppressClickUntil = performance.now() + 180;
      }
    });

    viewport.addEventListener('wheel', (e) => {
      if (state.viewMode === 'list' || !streamState.loopWidth) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
      if (Math.abs(delta) > 1) {
        e.preventDefault();
        streamState.impulse -= delta * 0.14;
      }
    }, { passive: false });

    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
      const sy = window.scrollY;
      const dy = sy - lastScrollY;
      lastScrollY = sy;
      if (state.viewMode !== 'list' && streamState.loopWidth) {
        streamState.impulse -= Math.max(-18, Math.min(18, dy * 0.08));
      }
    }, { passive: true });

    const autoBtn = document.getElementById('work-stream-toggle');
    const prevBtn = document.getElementById('work-stream-prev');
    const nextBtn = document.getElementById('work-stream-next');

    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        streamState.auto = !streamState.auto;
        autoBtn.setAttribute('aria-pressed', String(streamState.auto));
        autoBtn.textContent = streamState.auto ? '⏸ Auto' : '▶ Auto';
        sfx.play('click');
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        streamState.impulse += 16;
        sfx.play('click');
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        streamState.impulse -= 16;
        sfx.play('click');
      });
    }

    if (prefersReducedMotion) return;

    let lastTs = performance.now();
    function tickProjectStream(ts) {
      const dt = Math.min(2.2, Math.max(0.4, (ts - lastTs) / 16.67));
      lastTs = ts;

      if (state.viewMode !== 'list' && streamState.trackEl && streamState.cards.length) {
        const half = streamState.cards.length > 1 && streamState.cards.length % 2 === 0
          ? streamState.trackEl.scrollWidth / 2
          : 0;
        streamState.loopWidth = half;

        if (half > 0) {
          const target = (streamState.auto && !streamState.hovered && !streamState.dragging) ? -0.68 : 0;
          streamState.velocity += (target - streamState.velocity) * 0.065 * dt;
          streamState.impulse *= Math.pow(0.91, dt);
          if (Math.abs(streamState.impulse) < 0.01) streamState.impulse = 0;

          const totalVel = streamState.velocity + streamState.impulse;
          if (!streamState.dragging) {
            streamState.offset += totalVel * dt;
          }
          while (streamState.offset <= -half) streamState.offset += half;
          while (streamState.offset > 0) streamState.offset -= half;
          streamState.trackEl.style.transform = `translate3d(${streamState.offset.toFixed(2)}px, 0, 0)`;

          // Progressive per-card spring animation lag + subtle wave float + preview parallax
          const count = streamState.cards.length;
          for (let i = 0; i < count; i++) {
            const card = streamState.cards[i];
            if (card.classList.contains('is-entering')) continue;
            const prevLag = streamState.cardLagVels[i] || 0;
            const followRate = Math.max(0.045, 0.16 - (i % 6) * 0.018);
            const lagVel = prevLag + (totalVel - prevLag) * followRate * dt;
            streamState.cardLagVels[i] = lagVel;

            const waveY = Math.sin(ts * 0.0021 - i * 0.65) * 4.5;
            const lagX = Math.max(-14, Math.min(14, (totalVel - lagVel) * 3.2));
            const lagSkew = Math.max(-2.6, Math.min(2.6, lagVel * 0.24));
            const lagRot = Math.max(-1.4, Math.min(1.4, Math.cos(ts * 0.0018 - i * 0.65) * 0.55 + lagVel * 0.08));
            const imgLag = Math.max(-12, Math.min(12, -lagVel * 1.15));

            card.style.setProperty('--lag-x', `${lagX.toFixed(2)}px`);
            card.style.setProperty('--lag-y', `${waveY.toFixed(2)}px`);
            card.style.setProperty('--lag-skew', `${lagSkew.toFixed(2)}deg`);
            card.style.setProperty('--lag-rot', `${lagRot.toFixed(2)}deg`);
            card.style.setProperty('--img-lag', `${imgLag.toFixed(2)}px`);
          }
        }
      }
      requestAnimationFrame(tickProjectStream);
    }
    requestAnimationFrame(tickProjectStream);
  })();

  // --- SIDE-BY-SIDE SYSTEM COMPARATOR ---
  const compareModal = document.getElementById('compare-modal');

  function syncCompareBar() {
    const bar = document.getElementById('compare-bar');
    const slots = document.getElementById('compare-slots');
    const openBtn = document.getElementById('compare-open-btn');
    if (!bar) return;

    if (state.compareIds.length === 0) {
      bar.classList.add('compare-hidden');
      return;
    }
    bar.classList.remove('compare-hidden');
    const names = state.compareIds.map((id) => {
      const p = PROJECTS.find((x) => x.id === id);
      return p ? p.name : id;
    });
    slots.textContent = names.length === 2 ? `${names[0]}  vs  ${names[1]}` : `${names[0]} · pick 1 more`;
    openBtn.disabled = names.length < 2;
  }

  function toggleCompareProject(projectId) {
    const idx = state.compareIds.indexOf(projectId);
    if (idx !== -1) {
      state.compareIds.splice(idx, 1);
      sfx.play('click');
    } else {
      if (state.compareIds.length >= 2) state.compareIds.shift();
      state.compareIds.push(projectId);
      sfx.play('switch');
    }
    syncCompareBar();
    syncCompareButtonsInDom();
  }

  function openCompareModal(idA, idB) {
    const a = PROJECTS.find((p) => p.id === (idA || state.compareIds[0]));
    const b = PROJECTS.find((p) => p.id === (idB || state.compareIds[1]));
    if (!a || !b) return;
    const shared = a.stack.filter((t) => b.stack.some((u) => u.toLowerCase() === t.toLowerCase()));
    document.getElementById('compare-modal-title').textContent = `${a.name}  vs  ${b.name}`;
    document.getElementById('compare-modal-body').innerHTML = `
      <div class="surface-subtle rounded-xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span class="font-mono text-[var(--muted-foreground)]">SHARED STACK OVERLAP (${shared.length}):</span>
        <div class="flex flex-wrap gap-1.5">
          ${shared.length ? shared.map((t) => `<span class="chip-tint px-2 py-0.5 rounded font-mono text-xs">${escapeHtml(t)}</span>`).join('') : '<span class="text-[var(--muted-foreground)]">Distinct specialized stacks</span>'}
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${[a, b].map((p) => `
          <div class="surface-subtle rounded-2xl p-4 sm:p-5 space-y-4">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="chip-tint px-2 py-0.5 rounded font-mono text-xs">${escapeHtml(p.categories.join(' · '))}</span>
                <span class="font-mono text-xs text-[var(--muted-foreground)]">${p.year}</span>
              </div>
              <h4 class="text-base font-bold text-[var(--foreground)] mt-2">${escapeHtml(p.name)}</h4>
              <p class="text-xs text-[var(--muted-foreground)] mt-0.5">${escapeHtml(p.tagline)}</p>
            </div>
            <div class="space-y-1.5">
              <div class="font-mono text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">Architecture Layers</div>
              ${p.architecture.map((l, i) => `
                <div class="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs">
                  <span class="font-mono font-bold text-[var(--primary)]">L${i + 1}</span>
                  <span class="font-semibold text-[var(--foreground)]"> ${escapeHtml(l.layer)}:</span>
                  <span class="text-[var(--muted-foreground)]"> ${escapeHtml(l.detail)}</span>
                </div>
              `).join('')}
            </div>
            <div class="space-y-1.5">
              <div class="font-mono text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">Technology Stack (${p.stack.length})</div>
              <div class="flex flex-wrap gap-1">
                ${p.stack.map((t) => {
                  const isShared = shared.some((s) => s.toLowerCase() === t.toLowerCase());
                  return `<span class="${isShared ? 'chip-tint' : 'chip-neutral'} px-2 py-0.5 rounded font-mono text-[11px]">${escapeHtml(t)}</span>`;
                }).join('')}
              </div>
            </div>
            <div class="flex flex-wrap gap-2 pt-2 border-t border-[var(--border)]">
              ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-semibold">Live ↗</a>` : ''}
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium">GitHub ↗</a>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    compareModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    sfx.play('switch');
    explorer.unlock('preview');
  }

  function closeCompareModal() {
    compareModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.getElementById('compare-open-btn').addEventListener('click', () => openCompareModal());
  document.getElementById('compare-clear-btn').addEventListener('click', () => {
    state.compareIds = [];
    syncCompareBar();
    syncCompareButtonsInDom();
    sfx.play('click');
  });
  document.getElementById('compare-modal-close').addEventListener('click', closeCompareModal);
  document.getElementById('compare-backdrop').addEventListener('click', closeCompareModal);

  document.getElementById('projects-container').addEventListener('click', (e) => {
    if (performance.now() < streamState.suppressClickUntil) {
      e.preventDefault();
      return;
    }
    const cmpBtn = e.target.closest('[data-compare-toggle]');
    if (cmpBtn) {
      toggleCompareProject(cmpBtn.dataset.compareToggle);
      return;
    }
    const openBtn = e.target.closest('[data-open-project]');
    if (openBtn) {
      openProjectModal(openBtn.dataset.openProject);
      return;
    }
    const techBtn = e.target.closest('[data-tech]');
    if (techBtn) {
      const t = techBtn.dataset.tech;
      state.tagFilter = state.tagFilter === t ? '' : t;
      sfx.play('click');
      renderProjects();
      return;
    }
    const demoBtn = e.target.closest('[data-jump-sandbox]');
    if (demoBtn) {
      sfx.play('switch');
      switchSandbox(demoBtn.dataset.jumpSandbox);
      document.getElementById('demos').scrollIntoView({ behavior: 'smooth' });
    }
  });

  document.getElementById('category-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    sfx.play('click');
    document.querySelectorAll('#category-filters [data-category]').forEach((b) => {
      const active = b.dataset.category === state.category;
      b.setAttribute('aria-selected', String(active));
      b.classList.toggle('text-[var(--muted-foreground)]', !active);
    });
    renderProjects();
  });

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
    sfx.play('click');
  }

  document.getElementById('clear-filters-btn').addEventListener('click', resetAllFilters);
  document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

  document.getElementById('view-grid-btn').addEventListener('click', () => {
    state.viewMode = 'grid';
    document.getElementById('view-grid-btn').setAttribute('aria-pressed', 'true');
    document.getElementById('view-list-btn').setAttribute('aria-pressed', 'false');
    sfx.play('click');
    renderProjects();
  });
  document.getElementById('view-list-btn').addEventListener('click', () => {
    state.viewMode = 'list';
    document.getElementById('view-grid-btn').setAttribute('aria-pressed', 'false');
    document.getElementById('view-list-btn').setAttribute('aria-pressed', 'true');
    sfx.play('click');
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
    sfx.play('switch');
    explorer.unlock('preview');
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

    if (p.previewImg) {
      const stage = document.getElementById('modal-preview-stage');
      const vpBar = document.getElementById('modal-preview-viewport-bar');
      let currentVp = 'desktop';

      const setPreviewMode = (mode) => {
        sfx.play('click');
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
            sfx.play('click');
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
    sfx.play('click');
    const prev = (state.activeModalIndex - 1 + PROJECTS.length) % PROJECTS.length;
    state.activeModalIndex = prev;
    renderModalContent(PROJECTS[prev]);
  });
  document.getElementById('modal-next-btn').addEventListener('click', () => {
    if (state.activeModalIndex < 0) return;
    sfx.play('click');
    const next = (state.activeModalIndex + 1) % PROJECTS.length;
    state.activeModalIndex = next;
    renderModalContent(PROJECTS[next]);
  });

  // =========================================================================
  // 3. INTERACTIVE SANDBOXES (PAMTRACK + ALPASFARM + CODE SPRINT + UI LAB)
  // =========================================================================
  const arcade = initCodeSprintArcade({
    sfx,
    launchConfetti: fx.launchConfetti,
    showToast,
    onPlay: () => explorer.unlock('arcade')
  });

  function switchSandbox(tabName) {
    const panels = ['pamtrack', 'alpasfarm', 'arcade', 'lab'];
    const target = panels.includes(tabName) ? tabName : 'pamtrack';
    panels.forEach((name) => {
      const active = name === target;
      const panel = document.getElementById(`sandbox-panel-${name}`);
      const tab = document.getElementById(`sandbox-tab-${name}`);
      if (panel) panel.classList.toggle('hidden', !active);
      if (tab) {
        tab.setAttribute('aria-selected', String(active));
        tab.classList.toggle('text-[var(--muted-foreground)]', !active);
      }
    });

    if (target === 'pamtrack') renderMindoroMap();
    if (target === 'alpasfarm') {
      resizeFarmGateCanvas();
      renderWeightForecastChart();
    }
    if (target === 'arcade') arcade.resize();
  }

  document.getElementById('sandbox-tab-pamtrack').addEventListener('click', () => { sfx.play('switch'); switchSandbox('pamtrack'); });
  document.getElementById('sandbox-tab-alpasfarm').addEventListener('click', () => { sfx.play('switch'); switchSandbox('alpasfarm'); });
  document.getElementById('sandbox-tab-arcade').addEventListener('click', () => { sfx.play('switch'); switchSandbox('arcade'); });
  document.getElementById('sandbox-tab-lab').addEventListener('click', () => { sfx.play('switch'); switchSandbox('lab'); });

  // --- PAMTRACK LIVE COMMUTE & SAFETY SIMULATOR ---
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

  const KNOWN_CORRIDORS = {
    'Bongabong|Pinamalayan': 100,
    'Bongabong|Gloria': 50,
    'Bongabong|Roxas': 50,
    'Bongabong|Bulalacao': 180
  };

  let pamSimRaf = null;
  let pamSirenInterval = null;

  function getCorridorEstimate(aName, bName) {
    const a = MINDORO_LGUS.find((m) => m.name === aName);
    const b = MINDORO_LGUS.find((m) => m.name === bName);
    if (!a || !b || a.name === b.name) {
      return { dist: 0, mins: 0, regularFare: 0, known: false };
    }
    const dist = Math.abs(b.km - a.km);
    const mins = Math.max(12, Math.round(dist * 1.35));
    const knownFare = KNOWN_CORRIDORS[`${a.name}|${b.name}`] || KNOWN_CORRIDORS[`${b.name}|${a.name}`];
    const regularFare = knownFare || Math.max(25, Math.round((dist * 2.55) / 5) * 5);
    return { dist, mins, regularFare, known: Boolean(knownFare) };
  }

  function getCommuterPointOnRoute(progress) {
    const oIdx = MINDORO_LGUS.findIndex((m) => m.name === state.pamOrigin);
    const dIdx = MINDORO_LGUS.findIndex((m) => m.name === state.pamDest);
    if (oIdx === -1 || dIdx === -1 || oIdx === dIdx) return null;
    const step = dIdx > oIdx ? 1 : -1;
    const path = [];
    for (let i = oIdx; step > 0 ? i <= dIdx : i >= dIdx; i += step) {
      path.push(MINDORO_LGUS[i]);
    }
    const segs = [];
    let totalLen = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const len = Math.hypot(path[i + 1].x - path[i].x, path[i + 1].y - path[i].y);
      segs.push({ a: path[i], b: path[i + 1], len });
      totalLen += len;
    }
    const targetDist = totalLen * Math.max(0, Math.min(1, progress));
    let acc = 0;
    for (const s of segs) {
      if (acc + s.len >= targetDist || s === segs[segs.length - 1]) {
        const localT = s.len > 0 ? Math.min(1, Math.max(0, (targetDist - acc) / s.len)) : 0;
        return {
          x: s.a.x + (s.b.x - s.a.x) * localT,
          y: s.a.y + (s.b.y - s.a.y) * localT
        };
      }
      acc += s.len;
    }
    return path[path.length - 1];
  }

  function stopPamSimulation(resetBar = false) {
    state.pamSimRunning = false;
    if (pamSimRaf) cancelAnimationFrame(pamSimRaf);
    pamSimRaf = null;
    const btn = document.getElementById('pam-sim-btn');
    if (btn) btn.textContent = '▶ Simulate Live Commute';
    if (resetBar) {
      state.pamSimProgress = 0;
      const bar = document.getElementById('pam-trip-bar');
      const status = document.getElementById('pam-trip-status');
      const metrics = document.getElementById('pam-trip-metrics');
      if (bar) bar.style.width = '0%';
      if (status) status.textContent = 'Telemetry Standby · Ready for live trip sharing';
      if (metrics) metrics.textContent = '0 km/h · 0% · ETA --';
    }
  }

  function startPamSimulation() {
    const { dist, mins } = getCorridorEstimate(state.pamOrigin, state.pamDest);
    if (dist === 0) {
      showToast('Pick two different Oriental Mindoro municipalities first.');
      return;
    }
    if (state.pamSimRunning) {
      stopPamSimulation(false);
      sfx.play('click');
      return;
    }

    state.pamSimRunning = true;
    state.pamSimProgress = 0;
    document.getElementById('pam-sim-btn').textContent = '⏹ Stop Live Trip';
    sfx.play('switch');
    explorer.unlock('sandbox');

    const startTime = performance.now();
    const duration = 5600;

    function step(now) {
      if (!state.pamSimRunning) return;
      const t = Math.min(1, (now - startTime) / duration);
      state.pamSimProgress = t;
      const covered = (dist * t).toFixed(1);
      const remMins = Math.max(0, Math.round(mins * (1 - t)));
      const speed = Math.round(44 + Math.sin(t * Math.PI * 5) * 9);
      const pct = Math.round(t * 100);

      document.getElementById('pam-trip-bar').style.width = `${pct}%`;
      document.getElementById('pam-trip-status').textContent = t < 1
        ? `Live Trip Sharing Active · ${state.pamOrigin} → ${state.pamDest}`
        : `Arrived safely in ${state.pamDest} · Breadcrumb log archived`;
      document.getElementById('pam-trip-metrics').textContent = t < 1
        ? `${speed} km/h · ${covered}/${dist} km · ETA ${remMins}m`
        : `0 km/h · ${dist}/${dist} km · Arrived ✓`;

      renderMindoroMap();

      if (t < 1) {
        pamSimRaf = requestAnimationFrame(step);
      } else {
        stopPamSimulation(false);
        sfx.play('success');
        showToast(`PamTrack trip complete: arrived in ${state.pamDest}`);
      }
    }
    pamSimRaf = requestAnimationFrame(step);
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
    stopPamSimulation(true);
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

    if (state.pamSimRunning || state.pamSimProgress > 0) {
      const pt = getCommuterPointOnRoute(state.pamSimProgress);
      if (pt) {
        html += `
          <g aria-hidden="true">
            <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="11" fill="var(--chart-3)" opacity="0.25" />
            <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="6" fill="var(--chart-3)" stroke="var(--card)" stroke-width="2.2" />
          </g>
        `;
      }
    }

    svg.innerHTML = html;
  }

  document.getElementById('pam-origin').addEventListener('change', (e) => { state.pamOrigin = e.target.value; sfx.play('click'); updatePamtrackUI(); });
  document.getElementById('pam-dest').addEventListener('change', (e) => { state.pamDest = e.target.value; sfx.play('click'); updatePamtrackUI(); });
  document.getElementById('pam-swap-btn').addEventListener('click', () => {
    const tmp = state.pamOrigin;
    state.pamOrigin = state.pamDest;
    state.pamDest = tmp;
    document.getElementById('pam-origin').value = state.pamOrigin;
    document.getElementById('pam-dest').value = state.pamDest;
    sfx.play('switch');
    updatePamtrackUI();
  });
  document.getElementById('pam-regular-btn').addEventListener('click', () => {
    state.pamDiscount = false;
    document.getElementById('pam-regular-btn').setAttribute('aria-pressed', 'true');
    document.getElementById('pam-discount-btn').setAttribute('aria-pressed', 'false');
    sfx.play('click');
    updatePamtrackUI();
  });
  document.getElementById('pam-discount-btn').addEventListener('click', () => {
    state.pamDiscount = true;
    document.getElementById('pam-regular-btn').setAttribute('aria-pressed', 'false');
    document.getElementById('pam-discount-btn').setAttribute('aria-pressed', 'true');
    sfx.play('click');
    updatePamtrackUI();
  });
  document.getElementById('pam-sim-btn').addEventListener('click', startPamSimulation);
  document.getElementById('pam-siren-btn').addEventListener('click', () => {
    state.pamSirenActive = !state.pamSirenActive;
    const btn = document.getElementById('pam-siren-btn');
    btn.setAttribute('aria-pressed', String(state.pamSirenActive));
    btn.classList.toggle('siren-active', state.pamSirenActive);
    btn.textContent = state.pamSirenActive ? '🚨 Alert Active (Stop)' : '🔔 Safety Alert';
    if (state.pamSirenActive) {
      explorer.unlock('sandbox');
      sfx.play('siren');
      pamSirenInterval = setInterval(() => sfx.play('siren'), 1100);
      showToast('PamTrack Offline Emergency Safety Alert active (visual + optional audio)');
    } else {
      clearInterval(pamSirenInterval);
      showToast('Safety Alert disarmed');
    }
  });
  document.getElementById('mindoro-map-svg').addEventListener('click', (e) => {
    const node = e.target.closest('[data-lgu]');
    if (!node) return;
    const chosen = node.dataset.lgu;
    if (chosen === state.pamOrigin) return;
    state.pamDest = chosen;
    document.getElementById('pam-dest').value = chosen;
    sfx.play('click');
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
    sfx.play('click');
    updatePamtrackUI();
  });

  // --- ALPASFARM SIMULATOR (LIVE GATE CV CANVAS + 8-VIEW AI + LINEAR REGRESSION) ---
  const FARM_ANIMALS = [
    {
      id: 'GOAT-014',
      name: 'Boer Buck',
      weight: 54.2,
      dailyGain: 0.12,
      history: [46.5, 48.8, 50.4, 52.1, 54.2],
      meta: 'Weight: 54.2 kg · Last Vaccine: CDT Booster · Pen A-2',
      provider: 'Gemini Vision (Primary · 1.2s)',
      result: 'Visible coat uniformity normal across all 8 angles; alert posture and symmetric gait observed. No visible ocular or nasal discharge flagged. Recommended: continue standard feed & weight log.'
    },
    {
      id: 'GOAT-027',
      name: 'Anglo-Nubian Doe',
      weight: 42.8,
      dailyGain: 0.085,
      history: [37.4, 38.9, 40.2, 41.3, 42.8],
      meta: 'Weight: 42.8 kg · Lactating · Pen B-1',
      provider: 'Gemini Vision (Primary · 1.4s)',
      result: 'Mild coat dullness noted on left flank capture (View 4) and slight hoof overgrowth on rear right (View 7). Flagged for farmer physical check and routine hoof trim scheduling.'
    },
    {
      id: 'SHEEP-009',
      name: 'Dorper Ewe',
      weight: 47.5,
      dailyGain: 0.105,
      history: [41.2, 42.9, 44.3, 45.8, 47.5],
      meta: 'Weight: 47.5 kg · Dewormed 18d ago · Pen C-3',
      provider: 'Groq Vision (Automatic Fallback · 0.9s)',
      result: 'Primary provider simulated timeout → automatic failover succeeded. Fleece/coat intact, normal stance across dorsal and lateral views; no visible external lesions detected.'
    }
  ];

  const SWEEP_VIEWS = [
    '1. Front Head', '2. Left Profile', '3. Rear Quarters', '4. Right Profile',
    '5. Dorsal Back', '6. Eyes & Nose', '7. Hooves / Stance', '8. Udder / Coat'
  ];

  // Live Simulated RTSP Gate Camera Canvas
  const gateCanvas = document.getElementById('farm-gate-canvas');
  const gctx = gateCanvas ? gateCanvas.getContext('2d') : null;
  let gateW = 360;
  let gateH = 124;
  const gateTrackers = [];
  let tripFlash = 0;

  function resizeFarmGateCanvas() {
    if (!gateCanvas || !gctx) return;
    const rect = gateCanvas.parentElement.getBoundingClientRect();
    gateW = Math.max(240, Math.floor(rect.width));
    gateH = Math.max(100, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    gateCanvas.width = gateW * dpr;
    gateCanvas.height = gateH * dpr;
    gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnGateAnimal(species) {
    gateTrackers.push({
      species,
      conf: species === 'GOAT' ? (93 + Math.floor(Math.random() * 6)) : (91 + Math.floor(Math.random() * 7)),
      x: -44,
      y: 34 + Math.random() * (gateH - 68),
      vx: 1.55 + Math.random() * 0.9,
      w: species === 'GOAT' ? 42 : 46,
      h: species === 'GOAT' ? 28 : 30,
      counted: false
    });
    explorer.unlock('sandbox');
  }

  function renderFarmGateFrame() {
    if (gctx && !document.getElementById('sandbox-panel-alpasfarm').classList.contains('hidden')) {
      gctx.fillStyle = '#09110d';
      gctx.fillRect(0, 0, gateW, gateH);

      // Subtle scanlines
      gctx.fillStyle = 'rgba(255,255,255,0.025)';
      for (let y = 0; y < gateH; y += 4) {
        gctx.fillRect(0, y, gateW, 1);
      }

      // Tripwire line
      const lineX = gateW * 0.56;
      gctx.save();
      gctx.setLineDash([5, 4]);
      gctx.beginPath();
      gctx.moveTo(lineX, 16);
      gctx.lineTo(lineX, gateH - 12);
      gctx.strokeStyle = tripFlash > 0 ? '#34d399' : 'rgba(52, 211, 153, 0.52)';
      gctx.lineWidth = tripFlash > 0 ? 2.6 : 1.5;
      gctx.stroke();
      gctx.restore();
      if (tripFlash > 0) tripFlash -= 0.08;

      // Camera HUD
      gctx.fillStyle = 'rgba(242,246,244,0.82)';
      gctx.font = '600 10px "JetBrains Mono", monospace';
      gctx.fillText('TAPO-RTSP · GATE-01 · YOLO/ONNX', 10, 14);
      gctx.fillStyle = '#34d399';
      gctx.fillText('TRIPWIRE', lineX + 6, 24);

      // Move & draw bounding boxes
      for (let i = gateTrackers.length - 1; i >= 0; i--) {
        const t = gateTrackers[i];
        t.x += t.vx;
        const centerX = t.x + t.w / 2;
        if (!t.counted && centerX >= lineX) {
          t.counted = true;
          tripFlash = 1;
          if (t.species === 'GOAT') {
            state.goatCount += 1;
            document.getElementById('farm-goat-count').textContent = String(state.goatCount);
          } else {
            state.sheepCount += 1;
            document.getElementById('farm-sheep-count').textContent = String(state.sheepCount);
          }
          sfx.play('click');
        }
        if (t.x > gateW + 60) {
          gateTrackers.splice(i, 1);
          continue;
        }

        const boxColor = t.species === 'GOAT' ? '#34d399' : '#38bdf8';
        gctx.save();
        gctx.strokeStyle = boxColor;
        gctx.lineWidth = 1.6;
        gctx.strokeRect(t.x, t.y, t.w, t.h);
        gctx.fillStyle = t.species === 'GOAT' ? 'rgba(52,211,153,0.14)' : 'rgba(56,189,248,0.14)';
        gctx.fillRect(t.x, t.y, t.w, t.h);

        // Label badge
        gctx.fillStyle = boxColor;
        gctx.fillRect(t.x, t.y - 13, 62, 13);
        gctx.fillStyle = '#051911';
        gctx.font = '700 9px "JetBrains Mono", monospace';
        gctx.fillText(`${t.species} ${t.conf}%`, t.x + 3, t.y - 3);
        gctx.restore();
      }
    }
    requestAnimationFrame(renderFarmGateFrame);
  }
  requestAnimationFrame(renderFarmGateFrame);

  setInterval(() => {
    if (state.farmAutoStream && !document.getElementById('sandbox-panel-alpasfarm').classList.contains('hidden')) {
      spawnGateAnimal(Math.random() < 0.65 ? 'GOAT' : 'SHEEP');
    }
  }, 1550);

  function renderWeightForecastChart() {
    const svg = document.getElementById('farm-weight-svg');
    const readout = document.getElementById('farm-forecast-readout');
    const daysVal = document.getElementById('farm-forecast-days-val');
    if (!svg) return;

    const animal = FARM_ANIMALS.find((a) => a.id === state.selectedAnimalId) || FARM_ANIMALS[0];
    const days = state.farmForecastDays;
    const gain = +(days * animal.dailyGain).toFixed(1);
    const projected = +(animal.weight + gain).toFixed(1);

    if (daysVal) daysVal.textContent = `${days}d`;
    if (readout) readout.textContent = `+${days} days → ${projected.toFixed(1)} kg (+${gain.toFixed(1)} kg projected · ${animal.id})`;

    const hist = animal.history;
    const minW = Math.floor(Math.min(...hist) - 3);
    const maxW = Math.ceil(Math.max(projected, animal.weight + 120 * animal.dailyGain) + 3);

    const padL = 42;
    const padR = 26;
    const padT = 16;
    const padB = 24;
    const plotW = 520 - padL - padR;
    const plotH = 120 - padT - padB;
    const splitX = padL + plotW * 0.48;

    const mapY = (kg) => padT + plotH - ((kg - minW) / Math.max(1, maxW - minW)) * plotH;

    const histPts = hist.map((kg, idx) => {
      const x = padL + (idx / (hist.length - 1)) * (splitX - padL);
      return { x, y: mapY(kg), kg };
    });

    const projX = splitX + (days / 120) * (padL + plotW - splitX);
    const projY = mapY(projected);
    const lastHist = histPts[histPts.length - 1];
    const bandTop = mapY(projected + 1.8);
    const bandBot = mapY(projected - 1.8);

    svg.innerHTML = `
      <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="var(--border)" stroke-width="1" />
      <line x1="${splitX.toFixed(1)}" y1="${padT}" x2="${splitX.toFixed(1)}" y2="${padT + plotH}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1" />
      <polygon points="${lastHist.x.toFixed(1)},${lastHist.y.toFixed(1)} ${projX.toFixed(1)},${bandTop.toFixed(1)} ${projX.toFixed(1)},${bandBot.toFixed(1)}"
               fill="var(--primary)" opacity="0.14" />
      <polyline points="${histPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}"
                fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <line x1="${lastHist.x.toFixed(1)}" y1="${lastHist.y.toFixed(1)}" x2="${projX.toFixed(1)}" y2="${projY.toFixed(1)}"
            stroke="var(--primary)" stroke-width="2.2" stroke-dasharray="5 4" />
      ${histPts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.2" fill="var(--card)" stroke="var(--primary)" stroke-width="2" />`).join('')}
      <circle cx="${projX.toFixed(1)}" cy="${projY.toFixed(1)}" r="5" fill="var(--primary)" stroke="var(--card)" stroke-width="2" />
      <text x="${padL - 6}" y="${padT + 4}" text-anchor="end" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--muted-foreground)">${maxW}kg</text>
      <text x="${padL - 6}" y="${padT + plotH}" text-anchor="end" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--muted-foreground)">${minW}kg</text>
      <text x="${splitX.toFixed(1)}" y="${padT + plotH + 16}" text-anchor="middle" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--muted-foreground)">Today (${animal.weight}kg)</text>
      <text x="${Math.min(488, projX).toFixed(1)}" y="${Math.max(12, projY - 9).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--foreground)">${projected.toFixed(1)}kg</text>
    `;
  }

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
    renderWeightForecastChart();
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
    sfx.play('click');
    renderFarmAnimals();
    renderSweepViews(0);
    document.getElementById('farm-provider-pill').textContent = 'Idle · Ready';
    document.getElementById('farm-result-body').textContent = 'Ready to capture 8 guided views for ' + state.selectedAnimalId + '.';
  });

  document.getElementById('farm-add-goat').addEventListener('click', () => spawnGateAnimal('GOAT'));
  document.getElementById('farm-add-sheep').addEventListener('click', () => spawnGateAnimal('SHEEP'));
  document.getElementById('farm-autostream-btn').addEventListener('click', () => {
    state.farmAutoStream = !state.farmAutoStream;
    const btn = document.getElementById('farm-autostream-btn');
    btn.setAttribute('aria-pressed', String(state.farmAutoStream));
    btn.textContent = state.farmAutoStream ? 'Streaming ●' : 'Auto-Stream';
    sfx.play('switch');
    if (state.farmAutoStream) spawnGateAnimal('GOAT');
  });
  document.getElementById('farm-reset-gate').addEventListener('click', () => {
    state.goatCount = 0;
    state.sheepCount = 0;
    gateTrackers.length = 0;
    document.getElementById('farm-goat-count').textContent = '0';
    document.getElementById('farm-sheep-count').textContent = '0';
    sfx.play('click');
  });
  document.getElementById('farm-forecast-days').addEventListener('input', (e) => {
    state.farmForecastDays = parseInt(e.target.value, 10) || 60;
    renderWeightForecastChart();
  });

  document.getElementById('farm-run-sweep').addEventListener('click', () => {
    if (state.sweepRunning) return;
    state.sweepRunning = true;
    explorer.unlock('sandbox');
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
      sfx.play('click');
      if (step >= 8) {
        clearInterval(timer);
        pill.textContent = 'Dispatching to /api/health/screen...';
        setTimeout(() => {
          pill.textContent = animal.provider;
          body.innerHTML = `<strong class="text-[var(--foreground)]">Screening saved to camera_health_screenings:</strong> ${escapeHtml(animal.result)}`;
          state.sweepRunning = false;
          btn.disabled = false;
          btn.style.opacity = '1';
          sfx.play('success');
          showToast(`Screening logged for ${animal.id}`);
        }, 320);
      }
    }, 120);
  });

  // --- UI & ACCENT STUDIO LAB CONTROLS ---
  document.getElementById('accent-swatches').addEventListener('click', (e) => {
    const sw = e.target.closest('[data-accent-pick]');
    if (!sw) return;
    themeCtrl.setAccent(sw.dataset.accentPick, true);
    showToast(`Live accent switched to ${sw.dataset.accentPick}`);
  });
  document.getElementById('lab-theme-light').addEventListener('click', () => themeCtrl.setTheme('light', true));
  document.getElementById('lab-theme-dark').addEventListener('click', () => themeCtrl.setTheme('dark', true));
  document.getElementById('lab-tilt-slider').addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    document.getElementById('lab-tilt-val').textContent = `${val}%`;
    physics.setTiltScale(val / 100);
  });
  document.getElementById('lab-sound-toggle').addEventListener('click', () => {
    const on = sfx.toggle();
    showToast(on ? 'Tactile UI audio FX enabled' : 'Tactile UI audio FX muted');
  });
  document.getElementById('lab-particles-toggle').addEventListener('click', () => {
    fx.setParticlesEnabled(!fx.isParticlesEnabled());
    sfx.play('click');
  });
  document.getElementById('lab-confetti-btn').addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    fx.launchConfetti(rect.left + rect.width / 2, rect.top, 80);
    sfx.play('unlock');
  });
  document.querySelectorAll('[data-particle-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = fx.setParticleMode(btn.dataset.particleMode);
      sfx.play('switch');
      explorer.unlock('customize');
      showToast(`Particle force field: ${m}`);
    });
  });

  document.getElementById('lab-reset-btn').addEventListener('click', () => {
    themeCtrl.setAccent('emerald', true);
    physics.setTiltScale(1);
    document.getElementById('lab-tilt-slider').value = '100';
    document.getElementById('lab-tilt-val').textContent = '100%';
    fx.setParticlesEnabled(true);
    fx.setParticleMode('magnetic');
    showToast('UI & Physics Lab reset to defaults');
  });

  // =========================================================================
  // 4. CAPABILITIES MATRIX + INTERACTIVE ENGINEERING RADAR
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
            <button type="button" data-cap-project="${p.id}" data-cursor="INSPECT"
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

    renderCapabilityRadar(state.activeCapability);
  }

  const radarSvg = document.getElementById('capability-radar-svg');
  if (radarSvg) {
    radarSvg.addEventListener('click', (e) => {
      const node = e.target.closest('[data-radar-cap]');
      if (!node) return;
      state.activeCapability = node.dataset.radarCap;
      sfx.play('switch');
      renderCapabilities();
    });
  }

  document.getElementById('capability-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cap]');
    if (!btn) return;
    state.activeCapability = btn.dataset.cap;
    sfx.play('click');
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
      sfx.play('switch');
      renderProjects();
      document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // =========================================================================
  // 4B. VISUAL REAL CERTIFICATE GALLERY (GRID + 3D STACK) & ZOOM LIGHTBOX
  // =========================================================================
  const VISUAL_CERTS = CREDENTIALS.filter((c) => Boolean(c.image));
  const certModal = document.getElementById('cert-modal');
  const certZoomStage = document.getElementById('cert-zoom-stage');
  const certModalImg = document.getElementById('cert-modal-img');

  let certZoom = 1;
  let certPanX = 0;
  let certPanY = 0;
  let isPanning = false;
  let panStartX = 0;
  let panStartY = 0;
  let panMoved = false;

  function applyCertZoom() {
    if (!certModalImg || !certZoomStage) return;
    if (certZoom <= 1) {
      certPanX = 0;
      certPanY = 0;
    }
    certModalImg.style.transform = `translate3d(${certPanX}px, ${certPanY}px, 0) scale(${certZoom})`;
    certZoomStage.classList.toggle('is-zoomed', certZoom > 1);
    const resetBtn = document.getElementById('cert-zoom-reset');
    if (resetBtn) resetBtn.textContent = `${Math.round(certZoom * 100)}%`;
  }

  function resetCertZoom() {
    certZoom = 1;
    certPanX = 0;
    certPanY = 0;
    applyCertZoom();
  }

  function openCertModal(certId) {
    const idx = VISUAL_CERTS.findIndex((c) => c.id === certId);
    if (idx === -1) return;
    state.activeCertIndex = idx;
    renderCertModalContent(VISUAL_CERTS[idx], idx);
    certModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    document.getElementById('cert-modal-close').focus();
    sfx.play('switch');
    explorer.unlock('cert');
  }

  function closeCertModal() {
    certModal.classList.add('hidden');
    document.body.style.overflow = '';
    state.activeCertIndex = -1;
    resetCertZoom();
  }

  function renderCertModalContent(c, idx) {
    resetCertZoom();
    document.getElementById('cert-modal-counter').textContent = `${idx + 1} / ${VISUAL_CERTS.length}`;
    document.getElementById('cert-modal-category').textContent = c.category;
    document.getElementById('cert-modal-date').textContent = c.date;
    document.getElementById('cert-modal-title').textContent = c.title;
    document.getElementById('cert-modal-issuer').textContent = c.issuer;
    certModalImg.src = c.image;
    certModalImg.alt = c.title;
    document.getElementById('cert-modal-open-full').href = c.image;
  }

  document.getElementById('cert-zoom-in').addEventListener('click', () => {
    certZoom = Math.min(2.5, +(certZoom + 0.5).toFixed(1));
    sfx.play('click');
    applyCertZoom();
  });
  document.getElementById('cert-zoom-out').addEventListener('click', () => {
    certZoom = Math.max(1, +(certZoom - 0.5).toFixed(1));
    sfx.play('click');
    applyCertZoom();
  });
  document.getElementById('cert-zoom-reset').addEventListener('click', () => {
    sfx.play('click');
    resetCertZoom();
  });

  certZoomStage.addEventListener('pointerdown', (e) => {
    if (certZoom <= 1) return;
    isPanning = true;
    panMoved = false;
    panStartX = e.clientX - certPanX;
    panStartY = e.clientY - certPanY;
    certModalImg.classList.add('is-panning');
    try { certZoomStage.setPointerCapture(e.pointerId); } catch (_) {}
  });
  certZoomStage.addEventListener('pointermove', (e) => {
    if (!isPanning) return;
    panMoved = true;
    certPanX = Math.max(-280, Math.min(280, e.clientX - panStartX));
    certPanY = Math.max(-200, Math.min(200, e.clientY - panStartY));
    applyCertZoom();
  });
  certZoomStage.addEventListener('pointerup', (e) => {
    if (isPanning) {
      isPanning = false;
      certModalImg.classList.remove('is-panning');
      try { certZoomStage.releasePointerCapture(e.pointerId); } catch (_) {}
      if (panMoved) return;
    }
    // Single click toggles 1x <-> 1.75x zoom cleanly
    certZoom = certZoom > 1 ? 1 : 1.75;
    sfx.play('click');
    applyCertZoom();
  });

  document.getElementById('cert-modal-close').addEventListener('click', closeCertModal);
  document.getElementById('cert-modal-backdrop').addEventListener('click', closeCertModal);
  document.getElementById('cert-modal-prev').addEventListener('click', () => {
    if (state.activeCertIndex < 0) return;
    sfx.play('click');
    const prev = (state.activeCertIndex - 1 + VISUAL_CERTS.length) % VISUAL_CERTS.length;
    state.activeCertIndex = prev;
    renderCertModalContent(VISUAL_CERTS[prev], prev);
  });
  document.getElementById('cert-modal-next').addEventListener('click', () => {
    if (state.activeCertIndex < 0) return;
    sfx.play('click');
    const next = (state.activeCertIndex + 1) % VISUAL_CERTS.length;
    state.activeCertIndex = next;
    renderCertModalContent(VISUAL_CERTS[next], next);
  });

  // 3D Interactive Certificate Deck Renderer
  let currentDeckCerts = [];

  function renderCertDeck(withPreview) {
    currentDeckCerts = withPreview;
    if (!withPreview.length) return '';
    if (state.deckIndex >= withPreview.length) state.deckIndex = 0;
    const active = withPreview[state.deckIndex];

    const cardsHtml = withPreview.map((c, idx) => {
      let rel = idx - state.deckIndex;
      const half = Math.floor(withPreview.length / 2);
      if (rel > half) rel -= withPreview.length;
      if (rel < -half) rel += withPreview.length;

      const absRel = Math.abs(rel);
      const visible = absRel <= 2;
      const tx = rel * 44;
      const ty = absRel * 10;
      const scale = Math.max(0.76, 1 - absRel * 0.08);
      const rotZ = rel * 4.5;
      const rotY = -rel * 10;
      const zIndex = 20 - absRel;
      const opacity = visible ? Math.max(0.28, 1 - absRel * 0.28) : 0;

      return `
        <div class="cert-deck-card surface-elevated rounded-2xl overflow-hidden cursor-pointer ${rel === 0 ? 'shadow-2xl' : ''}"
             data-deck-idx="${idx}" data-deck-id="${c.id}" data-cursor="${rel === 0 ? 'ZOOM' : 'SELECT'}"
             style="z-index:${zIndex}; opacity:${opacity}; pointer-events:${visible ? 'auto' : 'none'};
                    transform: translate(-50%, -50%) translate3d(${tx}px, ${ty}px, 0) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale});">
          <div class="aspect-[1.41/1] w-full bg-white border-b border-[var(--border)] flex items-center justify-center overflow-hidden">
            <img src="${c.image}" alt="${escapeHtml(c.title)}" draggable="false" class="w-full h-full object-contain" />
          </div>
          <div class="p-3 bg-[var(--card)] flex items-center justify-between gap-2">
            <span class="text-xs font-semibold text-[var(--foreground)] truncate">${escapeHtml(c.title)}</span>
            <span class="font-mono text-xs text-[var(--muted-foreground)] shrink-0">${idx + 1}/${withPreview.length}</span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="space-y-3">
        <div id="cert-deck-stage" class="cert-deck-stage rounded-2xl border border-[var(--border)] bg-[var(--content)]/60 overflow-hidden" data-cursor="SWIPE">
          ${cardsHtml}
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 px-1">
          <div class="min-w-0">
            <div class="text-xs font-bold text-[var(--foreground)] truncate">${escapeHtml(active.title)}</div>
            <div class="text-xs text-[var(--muted-foreground)] truncate">${escapeHtml(active.issuer)} · ${escapeHtml(active.date)}</div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-deck-nav="-1" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer">← Prev</button>
            <button type="button" data-deck-nav="1" class="btn-secondary px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer">Next →</button>
            <button type="button" data-open-cert="${active.id}" class="btn-primary px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer">Inspect Full ↗</button>
          </div>
        </div>
      </div>
    `;
  }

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
    const verifiedOnly = items.filter((c) => !c.image);

    countEl.textContent = filter === 'gallery'
      ? `Showing all ${withPreview.length} named certificates (Marlon Jr. Aberte) · Drag or click stack cards`
      : `Showing ${items.length} credentials (${withPreview.length} named certificate ${withPreview.length === 1 ? 'preview' : 'previews'})`;

    let html = '';

    if (verifiedOnly.length) {
      html += `<div class="space-y-2 ${withPreview.length ? 'mb-4' : ''}">` + verifiedOnly.map((c) => `
        <div class="surface-subtle rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs sm:text-sm font-semibold text-[var(--foreground)]">${escapeHtml(c.title)}</span>
              <span class="chip-tint px-2 py-0.5 rounded-md font-mono text-xs">${escapeHtml(c.badge || 'Verified')}</span>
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
      html += renderCertDeck(withPreview);
    }

    listEl.innerHTML = html;
  }

  // Deck swipe + card clicks
  let deckDragStartX = null;

  document.getElementById('certs-list').addEventListener('pointerdown', (e) => {
    if (e.target.closest('#cert-deck-stage')) {
      deckDragStartX = e.clientX;
    }
  });

  document.getElementById('certs-list').addEventListener('pointerup', (e) => {
    if (deckDragStartX === null) return;
    const dx = e.clientX - deckDragStartX;
    deckDragStartX = null;
    if (Math.abs(dx) > 42 && currentDeckCerts.length > 1) {
      state.deckIndex = (state.deckIndex + (dx < 0 ? 1 : -1) + currentDeckCerts.length) % currentDeckCerts.length;
      sfx.play('click');
      explorer.unlock('cert');
      renderCredentials();
    }
  });

  document.getElementById('certs-list').addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-deck-nav]');
    if (navBtn && currentDeckCerts.length) {
      const delta = parseInt(navBtn.dataset.deckNav, 10);
      state.deckIndex = (state.deckIndex + delta + currentDeckCerts.length) % currentDeckCerts.length;
      sfx.play('click');
      explorer.unlock('cert');
      renderCredentials();
      return;
    }
    const deckCard = e.target.closest('[data-deck-idx]');
    if (deckCard) {
      const idx = parseInt(deckCard.dataset.deckIdx, 10);
      if (idx === state.deckIndex) {
        openCertModal(deckCard.dataset.deckId);
      } else {
        state.deckIndex = idx;
        sfx.play('click');
        explorer.unlock('cert');
        renderCredentials();
      }
      return;
    }
    const card = e.target.closest('[data-open-cert]');
    if (!card) return;
    openCertModal(card.dataset.openCert);
  });

  document.getElementById('cert-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cert-filter]');
    if (!btn) return;
    state.certFilter = btn.dataset.certFilter;
    state.deckIndex = 0;
    sfx.play('click');
    document.querySelectorAll('#cert-filters [data-cert-filter]').forEach((b) => {
      const active = b.dataset.certFilter === state.certFilter;
      b.setAttribute('aria-selected', String(active));
      b.classList.toggle('text-[var(--muted-foreground)]', !active);
    });
    renderCredentials();
  });

  // =========================================================================
  // 4C. INTERACTIVE RESUME / CURRICULUM VITAE ENGINE (SHEET, ATS, PRINT, MODAL)
  // =========================================================================
  const resumeContainer = document.getElementById('resume-sheet-container');
  const resumeModal = document.getElementById('resume-modal');
  const resumeModalBody = document.getElementById('resume-modal-body');

  function buildResumePlainText() {
    return [
      'MARLON JR. ABERTE',
      'Junior Software Developer | Full-Stack Web Developer',
      'Bulalacao, Oriental Mindoro, Philippines',
      'Mobile: 09566832892 | Email: abertemarlonjr@gmail.com',
      'LinkedIn: https://www.linkedin.com/in/marlon-jr-aberte-b54305428',
      'GitHub: https://github.com/Aberte-m4rlon | Flagship: https://alpasfarm.online/',
      '',
      'PROFILE',
      'Junior Software & Full-Stack Web Developer and BSIT student at Mindoro State University - Bongabong Campus building resilient production web systems across PHP/Laravel, MySQL/PostgreSQL, TypeScript/React, and Python computer vision. Lead developer of ALPASFARM (alpasfarm.online), validated with real end users on ISO/IEC 25010 (3.53/4.00) and UTAUT (3.63/4.00).',
      '',
      'EXPERIENCE & FLAGSHIP PRODUCTION SYSTEM',
      'Lead Developer - ALPASFARM (https://alpasfarm.online/) | Jun 2026 - Nov 2026',
      '- Engineered 12+ operational modules across 10+ migrations, 15 Eloquent models, 13 controllers, and 35+ responsive Blade views plus React/TypeScript companion PWA (alpasfarm.vercel.app).',
      '- Integrated Roboflow & YOLO/ONNX computer vision AI Health & Re-ID Scanner, guided 8-view camera screening (Gemini -> Groq fallback), Tapo RTSP Gate Camera counting, and QR ear-tag scanning.',
      '- Implemented Cloudflare and Google OAuth authentication, automated health alerts, linear-regression weight-growth forecasting, and interactive Chart.js profitability dashboards.',
      '- Validated software quality and usability with real end users: 3.53 / 4.00 overall mean on ISO/IEC 25010 quality metrics and 3.63 / 4.00 on UTAUT user acceptance standards.',
      '',
      'SELECTED SHIPPED SYSTEMS',
      '- Pamasahe Tracker (PamTrack) | https://pamtrack-rouge.vercel.app — React 18, TypeScript, Leaflet, OSRM, Supabase PostgreSQL (15 LGUs of Oriental Mindoro, strict fare integrity, live trip sharing, offline safety siren).',
      '- BPLO Permit & Review Portal | https://bplo-0.vercel.app — Laravel, PHP 8.3, Blade, Tailwind CSS, MySQL/SQLite (municipal staff permit review, receipt audit, shared multi-portal schema).',
      '- Barangay Operations System (BORS) | https://barangay-sage.vercel.app — Node.js, Express, Handlebars, Socket.IO, WebRTC, Sequelize (certificate issuance, realtime channels, PWA).',
      '- QuickStay | https://quickstay-liart.vercel.app — Laravel, PHP, PostgreSQL, Supabase, Blade, Tailwind CSS (3-role accommodation marketplace, owner-renter messaging, reviews).',
      '- Lumi & Friends — Learn & Play | https://games-chi-sable.vercel.app — React, TypeScript, Tailwind CSS, Supabase (9 modular early-childhood educational web games).',
      '',
      'TECHNICAL SKILLS',
      '- Languages: PHP, JavaScript, TypeScript, Python, HTML5, CSS3, SQL',
      '- Frameworks & UI: Laravel 10, React 18, Blade, Tailwind CSS, Bootstrap, Alpine.js, Chart.js, Framer Motion, Node.js, Express, Handlebars',
      '- Databases & Persistence: MySQL, PostgreSQL, Supabase (RLS, Realtime, Storage), SQLite, Eloquent ORM, Sequelize, TanStack Query, Zod',
      '- AI, Vision & Geospatial: Roboflow, YOLO / ONNX Runtime, Gemini Vision, Groq Fallback, Tapo RTSP Gateways, OpenStreetMap, Leaflet, OSRM',
      '- Security & DevOps: Cloudflare, Google OAuth, Socket.IO, WebRTC, Git / GitHub, Docker, Vercel',
      '',
      'EDUCATION',
      'Bachelor of Science in Information Technology | Aug 2023 - Present',
      'Mindoro State University - Bongabong Campus (Labasan, Bongabong, Oriental Mindoro, Philippines)',
      'Coursework: Software Development, Database Design & Management, Web Technologies, Networking, System Analysis, UI/UX Design',
      'Academic Reference: Glenda C. Binay - Instructor, Information Technology Society (ITS), MinSU Bongabong Campus',
      '',
      'VERIFIED CERTIFICATIONS & CREDENTIALS (11 TOTAL)',
      '- Cyber Threat Management - Cisco Networking Academy (NetAcad Verified, Oct 27, 2026)',
      '- 8th MIMAROPA Regional IT Congress (CODE GREEN 2026) - DWCC School of IT & JPCS (Nov 20, 2026)',
      '- Inside COASP: Offensive Security for Modern AI Systems (2 CPE) - InfosecTrain (ID: ISTE26x784860812, Aug 12, 2026)',
      '- Code to Success: Mastering SDLC - Clarendon College / JPCS & PSITE MIMAROPA (Aug 12, 2026)',
      '- Cloud Computing Essentials: AWS, Azure & Google Cloud - Clarendon College / JPCS & PSITE MIMAROPA (Aug 11, 2026)',
      '- Plus 6 verified JPCS MinSU & PSITE MIMAROPA certificates in Cybersecurity, AI, UI/UX, and Digital Responsibility'
    ].join('\n');
  }

  function resumeMatchClass(tracks) {
    if (state.resumeFocus === 'all') return '';
    return tracks.includes(state.resumeFocus) ? 'resume-item-highlight' : 'resume-item-dim';
  }

  function buildResumeSheetHtml({ isModal = false } = {}) {
    if (state.resumeMode === 'ats' && !isModal) {
      const plain = buildResumePlainText();
      return `
        <div id="resume-sheet" class="resume-paper max-w-4xl mx-auto rounded-2xl overflow-hidden">
          <div class="p-6 sm:p-8 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
              <div class="font-mono text-xs uppercase tracking-wider text-[var(--muted-foreground)]">ATS-Parseable Plain Text Resume · Ready to Paste</div>
              <button type="button" data-resume-action="copy" class="btn-secondary px-3 py-1 rounded-lg font-mono text-xs cursor-pointer">⎘ Copy All</button>
            </div>
            <pre class="font-mono text-xs leading-relaxed text-[var(--foreground)] whitespace-pre-wrap break-words bg-[var(--content)]/60 border border-[var(--border)] rounded-xl p-4 sm:p-5 overflow-x-auto">${escapeHtml(plain)}</pre>
          </div>
        </div>
      `;
    }

    const secondaryProjects = PROJECTS.filter((p) => p.id !== 'alpasfarm');
    const skillGroups = [
      { label: 'Languages', items: 'PHP · JavaScript · TypeScript · Python · HTML5 · CSS3 · SQL', tracks: ['civic', 'ai'] },
      { label: 'Frameworks & UI', items: 'Laravel 10 · React 18 · Blade · Tailwind CSS · Bootstrap · Alpine.js · Chart.js · Framer Motion · Node.js / Express', tracks: ['civic', 'ai'] },
      { label: 'Databases & Validation', items: 'MySQL · PostgreSQL · Supabase (RLS, Realtime, Storage) · SQLite · Eloquent ORM · Sequelize · TanStack Query · Zod', tracks: ['civic', 'ai'] },
      { label: 'AI, Vision & Geospatial', items: 'Roboflow · YOLO / ONNX Runtime · Gemini Vision · Groq Fallback · Tapo RTSP Gateways · OpenStreetMap · Leaflet · OSRM', tracks: ['ai'] },
      { label: 'Security & Shipping', items: 'Cloudflare · Google OAuth · Socket.IO · WebRTC · Git / GitHub · Docker · Vercel', tracks: ['civic', 'ai'] }
    ];

    const keyCreds = [
      CREDENTIALS.find((c) => c.id === 'cisco-ctm'),
      CREDENTIALS.find((c) => c.id === 'mimaropa-8th'),
      CREDENTIALS.find((c) => c.id === 'infosectrain-coasp'),
      CREDENTIALS.find((c) => c.id === 'mastering-sdlc'),
      CREDENTIALS.find((c) => c.id === 'cloud-essentials'),
      CREDENTIALS.find((c) => c.id === 'minds-meet-interface')
    ].filter(Boolean);

    return `
      <article id="${isModal ? 'resume-sheet-modal' : 'resume-sheet'}" class="resume-paper max-w-4xl mx-auto rounded-2xl overflow-hidden">
        <div class="p-6 sm:p-10 space-y-7">
          <!-- MASTHEAD -->
          <header class="resume-block pb-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div class="space-y-1.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--foreground)]">Marlon Jr. Aberte</h3>
                <span class="status-live px-2 py-0.5 rounded-md font-mono text-[11px] font-medium">Open to Roles</span>
              </div>
              <p class="text-sm sm:text-base font-semibold text-[var(--primary)]">Junior Software Developer · Full-Stack Web Developer</p>
              <p class="resume-muted text-xs text-[var(--muted-foreground)]">Bulalacao, Oriental Mindoro, Philippines · BSIT @ Mindoro State University – Bongabong</p>
            </div>

            <div class="flex flex-col sm:items-end gap-1 font-mono text-xs text-[var(--muted-foreground)] shrink-0">
              <div class="flex flex-wrap sm:justify-end gap-x-3 gap-y-1">
                <button type="button" data-resume-copy="abertemarlonjr@gmail.com" title="Copy email"
                        class="hover:text-[var(--primary)] underline underline-offset-2 cursor-pointer">abertemarlonjr@gmail.com</button>
                <button type="button" data-resume-copy="09566832892" title="Copy mobile number"
                        class="hover:text-[var(--primary)] underline underline-offset-2 cursor-pointer">09566832892</button>
              </div>
              <div class="flex flex-wrap sm:justify-end gap-x-3 gap-y-1">
                <a href="https://github.com/Aberte-m4rlon" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">github.com/Aberte-m4rlon</a>
                <a href="https://www.linkedin.com/in/marlon-jr-aberte-b54305428" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">LinkedIn ↗</a>
                <a href="https://alpasfarm.online/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] hover:underline">alpasfarm.online ↗</a>
              </div>
            </div>
          </header>

          <!-- SUMMARY -->
          <section class="resume-block space-y-2">
            <h4 class="font-mono text-xs uppercase tracking-widest text-[var(--muted-foreground)] resume-muted">Summary</h4>
            <p class="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">
              Junior Software &amp; Full-Stack Web Developer and BSIT student building dependable production systems across <strong>PHP/Laravel</strong>, <strong>MySQL/PostgreSQL</strong>, <strong>TypeScript/React</strong>, and <strong>Python computer vision</strong>. Lead developer of <a href="https://alpasfarm.online/" target="_blank" rel="noopener noreferrer" class="text-[var(--link)] underline underline-offset-2">alpasfarm.online</a>, empirically validated with real end users on <strong>ISO/IEC 25010 (3.53/4.00)</strong> and <strong>UTAUT (3.63/4.00)</strong>.
            </p>
          </section>

          <!-- EXPERIENCE / FLAGSHIP -->
          <section class="resume-block space-y-3 pt-5 border-t border-[var(--border)]">
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-mono text-xs uppercase tracking-widest text-[var(--muted-foreground)] resume-muted">Engineering Experience &amp; Flagship System</h4>
              <span class="font-mono text-[11px] text-[var(--muted-foreground)] resume-no-print">Click title to inspect</span>
            </div>

            <div class="resume-item-row ${resumeMatchClass(['civic', 'ai'])} rounded-xl border border-[var(--border)] bg-[var(--content)]/40 p-4 space-y-2.5">
              <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" data-resume-project="alpasfarm" class="text-sm sm:text-base font-bold text-[var(--foreground)] hover:text-[var(--primary)] cursor-pointer text-left">
                    Lead Developer — ALPASFARM (alpasfarm.online) ↗
                  </button>
                  <span class="chip-tint px-2 py-0.5 rounded font-mono text-[11px]">ISO 3.53 · UTAUT 3.63</span>
                </div>
                <span class="font-mono text-xs text-[var(--muted-foreground)] shrink-0">Jun 2026 – Nov 2026</span>
              </div>
              <ul class="space-y-1.5 text-xs text-[var(--muted-foreground)] resume-muted list-disc pl-4 leading-relaxed">
                <li>Engineered 12+ operational modules across 10+ migrations, 15 Eloquent models, 13 controllers, and 35+ responsive Blade views plus React/TypeScript companion PWA (<span class="font-mono text-[var(--foreground)]">alpasfarm.vercel.app</span>).</li>
                <li>Integrated Roboflow &amp; YOLO/ONNX computer vision AI Health &amp; Re-ID Scanner, guided 8-view camera screening (Gemini → Groq fallback), Tapo RTSP Gate Camera counting, and QR ear-tag scanning.</li>
                <li>Implemented Cloudflare and Google OAuth authentication, automated health alerts, linear-regression weight-growth forecasting, and interactive Chart.js profitability dashboards.</li>
                <li>Validated software quality and usability with real end users: <strong>3.53 / 4.00</strong> overall mean on ISO/IEC 25010 quality metrics and <strong>3.63 / 4.00</strong> on UTAUT user acceptance standards.</li>
              </ul>
            </div>
          </section>

          <!-- SHIPPED SOFTWARE SYSTEMS -->
          <section class="resume-block space-y-3 pt-5 border-t border-[var(--border)]">
            <h4 class="font-mono text-xs uppercase tracking-widest text-[var(--muted-foreground)] resume-muted">Selected Shipped Systems</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${secondaryProjects.map((p) => {
                const tracks = [
                  ...(p.categories.includes('Civic Tech') || p.stack.some((s) => s.includes('Laravel')) ? ['civic'] : []),
                  ...(p.stack.some((s) => s.includes('React') || s.includes('TypeScript')) || p.categories.includes('AI & Vision') ? ['ai'] : [])
                ];
                return `
                  <button type="button" data-resume-project="${p.id}"
                          class="resume-item-row ${resumeMatchClass(tracks)} text-left rounded-xl border border-[var(--border)] bg-[var(--content)]/35 hover:border-[var(--primary)] p-3.5 space-y-1.5 cursor-pointer focus-ring">
                    <div class="flex items-start justify-between gap-2">
                      <span class="text-xs sm:text-sm font-bold text-[var(--foreground)]">${escapeHtml(p.name)}</span>
                      <span class="font-mono text-[11px] text-[var(--muted-foreground)] shrink-0">${escapeHtml(p.year)}</span>
                    </div>
                    <p class="text-xs text-[var(--muted-foreground)] resume-muted leading-snug line-clamp-2">${escapeHtml(p.tagline)}</p>
                    <div class="font-mono text-[11px] text-[var(--primary)] truncate">${escapeHtml(p.stack.slice(0, 5).join(' · '))}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </section>

          <!-- TECHNICAL SKILLS -->
          <section class="resume-block space-y-2.5 pt-5 border-t border-[var(--border)]">
            <h4 class="font-mono text-xs uppercase tracking-widest text-[var(--muted-foreground)] resume-muted">Technical Skills</h4>
            <div class="space-y-1.5 text-xs">
              ${skillGroups.map((g) => `
                <div class="resume-item-row ${resumeMatchClass(g.tracks)} grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 py-1 px-2 rounded-lg border border-transparent">
                  <div class="sm:col-span-3 font-mono font-semibold text-[var(--foreground)]">${escapeHtml(g.label)}</div>
                  <div class="sm:col-span-9 text-[var(--muted-foreground)] resume-muted">${escapeHtml(g.items)}</div>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- EDUCATION & CERTIFICATIONS -->
          <section class="resume-block grid grid-cols-1 md:grid-cols-12 gap-5 pt-5 border-t border-[var(--border)]">
            <div class="md:col-span-5 space-y-2">
              <h4 class="font-mono text-xs uppercase tracking-widest text-[var(--muted-foreground)] resume-muted">Education &amp; Reference</h4>
              <div class="space-y-1">
                <div class="text-xs sm:text-sm font-bold text-[var(--foreground)]">BS in Information Technology</div>
                <div class="text-xs font-medium text-[var(--foreground)]">Mindoro State University – Bongabong Campus</div>
                <div class="font-mono text-[11px] text-[var(--muted-foreground)] resume-muted">Aug 2023 – Present · Oriental Mindoro, PH</div>
                <p class="text-xs text-[var(--muted-foreground)] resume-muted pt-1 leading-relaxed">
                  Coursework: Software Development, Database Design &amp; Management, Web Technologies, Networking, System Analysis, UI/UX Design.
                </p>
                <div class="pt-2 text-xs text-[var(--muted-foreground)] resume-muted">
                  <strong class="text-[var(--foreground)]">Reference:</strong> Glenda C. Binay — Instructor, ITS (MinSU Bongabong)
                </div>
              </div>
            </div>

            <div class="md:col-span-7 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <h4 class="font-mono text-xs uppercase tracking-widest text-[var(--muted-foreground)] resume-muted">Verified Credentials (11 Total)</h4>
                <a href="#background" class="font-mono text-[11px] text-[var(--link)] hover:underline resume-no-print">3D Stack →</a>
              </div>
              <ul class="space-y-1.5 text-xs">
                ${keyCreds.map((c) => `
                  <li class="flex items-baseline justify-between gap-2">
                    ${c.image
                      ? `<button type="button" data-resume-cert="${c.id}" class="text-left text-[var(--foreground)] hover:text-[var(--primary)] hover:underline cursor-pointer truncate">${escapeHtml(c.title)}</button>`
                      : `<span class="text-[var(--foreground)] truncate">${escapeHtml(c.title)} <span class="font-mono text-[11px] text-[var(--primary)]">(${escapeHtml(c.badge || 'Verified')})</span></span>`
                    }
                    <span class="font-mono text-[11px] text-[var(--muted-foreground)] resume-muted shrink-0">${escapeHtml(c.date)}</span>
                  </li>
                `).join('')}
              </ul>
              <p class="text-[11px] font-mono text-[var(--muted-foreground)] resume-muted pt-1">
                + 5 additional verified JPCS MinSU &amp; PSITE MIMAROPA cybersecurity, AI &amp; software certificates
              </p>
            </div>
          </section>
        </div>
      </article>
    `;
  }

  function renderResume() {
    if (!resumeContainer) return;
    resumeContainer.innerHTML = buildResumeSheetHtml({ isModal: false });
    if (resumeModal && !resumeModal.classList.contains('hidden') && resumeModalBody) {
      resumeModalBody.innerHTML = buildResumeSheetHtml({ isModal: true });
    }
  }

  function openResumeModal() {
    if (!resumeModal || !resumeModalBody) return;
    resumeModalBody.innerHTML = buildResumeSheetHtml({ isModal: true });
    resumeModal.classList.remove('hidden');
    sfx.play('switch');
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.add('hidden');
  }

  function printResumePdf() {
    if (state.resumeMode === 'ats') {
      state.resumeMode = 'sheet';
      document.querySelectorAll('[data-resume-mode]').forEach((b) => {
        const active = b.dataset.resumeMode === 'sheet';
        b.setAttribute('aria-selected', String(active));
        b.classList.toggle('text-[var(--muted-foreground)]', !active);
      });
      renderResume();
    }
    if (resumeModal && !resumeModal.classList.contains('hidden')) {
      closeResumeModal();
    }
    sfx.play('click');
    setTimeout(() => window.print(), 60);
  }

  function bindResumeClicks(root) {
    if (!root) return;
    root.addEventListener('click', (e) => {
      const projBtn = e.target.closest('[data-resume-project]');
      if (projBtn) {
        if (resumeModal && !resumeModal.classList.contains('hidden')) closeResumeModal();
        openProjectModal(projBtn.dataset.resumeProject);
        return;
      }
      const certBtn = e.target.closest('[data-resume-cert]');
      if (certBtn) {
        if (resumeModal && !resumeModal.classList.contains('hidden')) closeResumeModal();
        openCertModal(certBtn.dataset.resumeCert);
        return;
      }
      const copyVal = e.target.closest('[data-resume-copy]');
      if (copyVal) {
        copyText(copyVal.dataset.resumeCopy, `Copied ${copyVal.dataset.resumeCopy}`);
        return;
      }
      const actionBtn = e.target.closest('[data-resume-action]');
      if (actionBtn && actionBtn.dataset.resumeAction === 'copy') {
        copyText(buildResumePlainText(), 'Full ATS plain-text resume copied');
      }
    });
  }
  bindResumeClicks(resumeContainer);
  bindResumeClicks(resumeModalBody);

  document.querySelectorAll('[data-resume-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.resumeMode = btn.dataset.resumeMode;
      sfx.play('click');
      document.querySelectorAll('[data-resume-mode]').forEach((b) => {
        const active = b.dataset.resumeMode === state.resumeMode;
        b.setAttribute('aria-selected', String(active));
        b.classList.toggle('text-[var(--muted-foreground)]', !active);
      });
      renderResume();
    });
  });

  const resumeFocusBar = document.getElementById('resume-focus-bar');
  if (resumeFocusBar) {
    resumeFocusBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-resume-focus]');
      if (!btn) return;
      state.resumeFocus = btn.dataset.resumeFocus;
      sfx.play('switch');
      document.querySelectorAll('[data-resume-focus]').forEach((b) => {
        const active = b.dataset.resumeFocus === state.resumeFocus;
        b.setAttribute('aria-selected', String(active));
        b.classList.toggle('text-[var(--muted-foreground)]', !active);
      });
      renderResume();
    });
  }

  document.getElementById('resume-copy-btn')?.addEventListener('click', () => {
    copyText(buildResumePlainText(), 'Full ATS plain-text resume copied');
  });
  document.getElementById('resume-print-btn')?.addEventListener('click', printResumePdf);
  document.getElementById('resume-fullscreen-btn')?.addEventListener('click', openResumeModal);
  document.getElementById('resume-modal-close')?.addEventListener('click', closeResumeModal);
  document.getElementById('resume-modal-backdrop')?.addEventListener('click', closeResumeModal);
  document.getElementById('resume-modal-copy')?.addEventListener('click', () => {
    copyText(buildResumePlainText(), 'Full ATS plain-text resume copied');
  });
  document.getElementById('resume-modal-print')?.addEventListener('click', printResumePdf);

  // =========================================================================
  // 5. INTERACTIVE DEVELOPER CLI (LIVE UI CONTROL + TAB AUTOCOMPLETE)
  // =========================================================================
  const cliOutput = document.getElementById('cli-output');
  const cliInput = document.getElementById('cli-input');
  const CLI_COMPLETIONS = [
    'help', 'whoami', 'education', 'certs', 'certs 1', 'certs 5',
    'resume', 'resume open', 'resume print', 'resume copy', 'resume ats',
    'ls projects', 'open alpasfarm', 'open pamtrack', 'open bplo', 'open games',
    'compare alpasfarm pamtrack', 'play', 'flip',
    'demo pam', 'demo farm', 'demo arcade', 'demo lab',
    'theme dark', 'theme light',
    'accent emerald', 'accent cobalt', 'accent amber', 'accent plum', 'accent ink',
    'mode magnetic', 'mode repel', 'mode vortex',
    'sound on', 'sound off', 'confetti', 'stack', 'contact', 'copy email', 'copy phone', 'clear'
  ];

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
    sfx.play('click');
    explorer.unlock('cli');

    if (lower === 'clear') {
      cliOutput.innerHTML = '';
      return;
    }
    if (lower === 'help') {
      appendCliLine(trimmed, [
        'Available commands (Tip: press Tab to autocomplete):',
        '  whoami                  — Developer profile, location & summary',
        '  education               — Degree, university & academic reference',
        '  certs / certs <1-10>    — List credentials or open named certificate #N',
        '  resume [open|print|copy]— Show resume snapshot, jump to sheet, print PDF, or copy',
        '  ls projects             — List all 6 featured repositories',
        '  open <project>          — Open interactive case study (e.g. open alpasfarm)',
        '  compare <a> <b>         — Compare 2 systems side-by-side (e.g. compare alpasfarm pamtrack)',
        '  play                    — Launch the 20s Code Sprint Bug-Squash Mini-Game',
        '  flip                    — Flip the 3D Holographic Dev Pass in the Hero',
        '  demo <pam|farm|arcade|lab> — Jump to any live interactive sandbox',
        '  theme <light|dark>      — Switch portfolio surface theme live',
        '  accent <emerald|cobalt|amber|plum|ink> — Switch live accent palette',
        '  mode <magnetic|repel|vortex> — Change cursor particle force field physics',
        '  sound <on|off> / confetti / stack / contact / copy email / clear'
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
        'Verified Credentials (10 Official Named Certificates + Cisco NetAcad):',
        ...VISUAL_CERTS.map((c, i) => `  [${String(i + 1).padStart(2, '0')}] ${c.title} (${c.date})`),
        '  [NA] Cyber Threat Management — Cisco Networking Academy (NetAcad Verified · Oct 27, 2026)',
        'Tip: Type "certs 1" through "certs 10" to inspect any named certificate full-screen.'
      ]);
      return;
    }
    if (lower.startsWith('certs ')) {
      const n = parseInt(lower.slice(6).trim(), 10);
      if (n >= 1 && n <= VISUAL_CERTS.length) {
        const cert = VISUAL_CERTS[n - 1];
        appendCliLine(trimmed, [`Opening named certificate #${n}: ${cert.title}...`]);
        openCertModal(cert.id);
      } else {
        appendCliLine(trimmed, [`Enter a number from 1 to ${VISUAL_CERTS.length} (e.g. "certs 1" or "certs 5").`]);
      }
      return;
    }
    if (lower === 'resume' || lower === 'cv') {
      document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
      appendCliLine(trimmed, [
        '=== MARLON JR. ABERTE — SOFTWARE DEVELOPER RESUME SNAPSHOT ===',
        'Bulalacao, Oriental Mindoro, PH | 09566832892 | abertemarlonjr@gmail.com',
        'Lead Developer — ALPASFARM (Jun 2026 – Nov 2026) | https://alpasfarm.online/',
        '  • 12+ modules, 10+ migrations, 15 Eloquent models, 13 controllers, 35+ Blade views',
        '  • Roboflow CV AI Health & Re-ID Scanner, Gate Camera counting, QR ear-tag scanning',
        '  • Cloudflare + Google OAuth, linear-regression weight forecasting, Chart.js dashboards',
        '  • End-user validation: 3.53 / 4.00 (ISO/IEC 25010) & 3.63 / 4.00 (UTAUT)',
        'BSIT — Mindoro State University – Bongabong Campus (Aug 2023 – Present)',
        'Tip: Scrolled to #resume section. Run "resume open", "resume print", "resume ats", or "resume copy".'
      ]);
      return;
    }
    if (lower === 'resume open' || lower === 'resume modal') {
      openResumeModal();
      appendCliLine(trimmed, ['Opened Fullscreen Interactive Resume sheet.']);
      return;
    }
    if (lower === 'resume print' || lower === 'resume pdf') {
      appendCliLine(trimmed, ['Launching clean A4/Letter PDF print dialog for Marlon Jr. Aberte Resume...']);
      printResumePdf();
      return;
    }
    if (lower === 'resume copy') {
      copyText(buildResumePlainText(), 'Full ATS plain-text resume copied');
      appendCliLine(trimmed, ['Copied full ATS plain-text resume to clipboard.']);
      return;
    }
    if (lower === 'resume ats') {
      state.resumeMode = 'ats';
      document.querySelectorAll('[data-resume-mode]').forEach((b) => {
        const active = b.dataset.resumeMode === 'ats';
        b.setAttribute('aria-selected', String(active));
        b.classList.toggle('text-[var(--muted-foreground)]', !active);
      });
      renderResume();
      document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
      appendCliLine(trimmed, ['Switched #resume section to ATS Plain Text mode.']);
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
    if (lower === 'flip') {
      flipDevPass();
      document.getElementById('top').scrollIntoView({ behavior: 'smooth' });
      appendCliLine(trimmed, ['Flipped 3D Holographic Dev Pass.']);
      return;
    }
    if (lower === 'play' || lower === 'arcade' || lower === 'game') {
      switchSandbox('arcade');
      document.getElementById('demos').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => arcade.startSprint(), 350);
      appendCliLine(trimmed, ['Launching 20s Code Sprint Mini-Game...']);
      return;
    }
    if (lower.startsWith('mode')) {
      const arg = lower.slice(4).trim();
      const m = PARTICLE_MODES.includes(arg) ? fx.setParticleMode(arg) : fx.cycleParticleMode();
      explorer.unlock('customize');
      appendCliLine(trimmed, [`Cursor particle force field set to "${m}". Valid: ${PARTICLE_MODES.join(', ')}.`]);
      return;
    }
    if (lower.startsWith('compare')) {
      const parts = lower.split(/\s+/).slice(1);
      const idA = parts[0] || 'alpasfarm';
      const idB = parts[1] || 'pamtrack';
      const a = PROJECTS.find((p) => p.id === idA || p.name.toLowerCase().includes(idA));
      const b = PROJECTS.find((p) => p.id === idB || p.name.toLowerCase().includes(idB));
      if (a && b && a.id !== b.id) {
        appendCliLine(trimmed, [`Comparing ${a.name} vs ${b.name}...`]);
        openCompareModal(a.id, b.id);
      } else {
        appendCliLine(trimmed, ['Usage: compare alpasfarm pamtrack (run "ls projects" for IDs).']);
      }
      return;
    }
    if (lower.startsWith('theme')) {
      const arg = lower.slice(5).trim();
      if (arg === 'dark' || arg === 'light') {
        themeCtrl.setTheme(arg, true);
        appendCliLine(trimmed, [`Surface theme switched to "${arg}".`]);
      } else {
        themeCtrl.toggleTheme();
        appendCliLine(trimmed, [`Surface theme toggled to "${themeCtrl.getTheme()}".`]);
      }
      return;
    }
    if (lower.startsWith('accent')) {
      const arg = lower.slice(6).trim();
      if (ACCENTS.includes(arg)) {
        themeCtrl.setAccent(arg, true);
        appendCliLine(trimmed, [`Accent palette updated to "${arg}".`]);
      } else {
        const next = themeCtrl.cycleAccent();
        appendCliLine(trimmed, [`Accent cycled to "${next}". Valid: ${ACCENTS.join(', ')}.`]);
      }
      return;
    }
    if (lower.startsWith('sound')) {
      const arg = lower.slice(5).trim();
      if (arg === 'on') sfx.setEnabled(true);
      else if (arg === 'off') sfx.setEnabled(false);
      else sfx.toggle();
      appendCliLine(trimmed, [`Tactile audio FX: ${sfx.isEnabled() ? 'ON' : 'OFF'}.`]);
      return;
    }
    if (lower === 'confetti' || lower === 'party') {
      fx.launchConfetti(window.innerWidth * 0.5, window.innerHeight * 0.4, 85);
      sfx.play('unlock');
      appendCliLine(trimmed, ['Confetti particle burst dispatched!']);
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
      const tab = arg.includes('arcade') || arg.includes('sprint') || arg.includes('game')
        ? 'arcade'
        : (arg.includes('lab') || arg.includes('ui')
          ? 'lab'
          : (arg.includes('farm') || arg.includes('alpas') || arg.includes('gate') ? 'alpasfarm' : 'pamtrack'));
      switchSandbox(tab);
      document.getElementById('demos').scrollIntoView({ behavior: 'smooth' });
      appendCliLine(trimmed, [`Launched ${tab} interactive sandbox.`]);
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
    if (e.key === 'Tab') {
      const cur = cliInput.value.trim().toLowerCase();
      if (!cur) return;
      const match = CLI_COMPLETIONS.find((c) => c.startsWith(cur));
      if (match) {
        e.preventDefault();
        cliInput.value = match;
      }
    } else if (e.key === 'ArrowUp' && cliHistory.length) {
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

  appendCliLine(null, [
    'Welcome to Marlon Jr. Aberte’s interactive portfolio shell (v3.0).',
    'Try: "theme dark", "accent cobalt", "certs 1", "demo lab", "confetti", or press Tab to autocomplete.'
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
    sfx.play('click');
    document.querySelectorAll('#scope-pills [data-scope]').forEach((b) => {
      const active = b.dataset.scope === state.activeScope;
      b.setAttribute('aria-pressed', String(active));
      b.classList.toggle('text-[var(--muted-foreground)]', !active);
    });
  });

  function buildInquiryBrief() {
    const name = document.getElementById('inquiry-name').value.trim() || 'Prospective Collaborator';
    const email = document.getElementById('inquiry-email')?.value.trim() || '';
    const org = document.getElementById('inquiry-org').value.trim();
    const msg = document.getElementById('inquiry-message').value.trim();
    const subject = `[${state.activeScope}] Inquiry from ${name}${org ? ' (' + org + ')' : ''}`;
    const body = [
      `Hi Marlon,`,
      ``,
      `Track: ${state.activeScope}`,
      `From: ${name}${email ? ' <' + email + '>' : ''}${org ? ' — ' + org : ''}`,
      ``,
      msg || '(Add project or role details here)',
      ``,
      `Sent via your interactive portfolio.`
    ].join('\n');
    return { name, email, org, msg, subject, body };
  }

  function setInquiryStatus(kind, htmlMsg) {
    const box = document.getElementById('inquiry-status');
    if (!box) return;
    box.className = 'rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed';
    if (kind === 'success') {
      box.classList.add('border-emerald-500/40', 'bg-emerald-500/10', 'text-[var(--foreground)]');
    } else if (kind === 'warn') {
      box.classList.add('border-amber-500/40', 'bg-amber-500/10', 'text-[var(--foreground)]');
    } else {
      box.classList.add('border-rose-500/40', 'bg-rose-500/10', 'text-[var(--foreground)]');
    }
    box.innerHTML = htmlMsg;
    box.classList.remove('hidden');
  }

  async function sendViaDirectFormSubmit({ name, email, org, msg, subject }) {
    const res = await fetch('https://formsubmit.co/ajax/abertemarlonjr@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        organization: org || '—',
        track: state.activeScope,
        message: msg,
        _replyto: email,
        _subject: subject,
        _template: 'table',
        _captcha: 'false'
      })
    });
    const data = await res.json().catch(() => ({}));
    const okFlag = data.success === true || data.success === 'true';
    const msgLower = String(data.message || '').toLowerCase();
    if (okFlag) return { ok: true };
    if (msgLower.includes('activation') || msgLower.includes('confirm')) {
      return { ok: true, needsActivation: true, message: data.message };
    }
    throw new Error(data.message || 'Direct email service error');
  }

  document.getElementById('inquiry-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const sendBtn = document.getElementById('inquiry-send-btn');
    const honey = document.getElementById('inquiry-honey')?.value.trim() || '';
    const brief = buildInquiryBrief();

    if (!brief.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email)) {
      setInquiryStatus('error', 'Please enter a valid email address so Marlon can reply to you.');
      return;
    }

    const origLabel = sendBtn.innerHTML;
    sendBtn.disabled = true;
    sendBtn.innerHTML = 'Sending…';
    sfx.play('click');

    try {
      let result = null;
      try {
        const apiRes = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: brief.name,
            email: brief.email,
            organization: brief.org,
            track: state.activeScope,
            message: brief.msg,
            _honey: honey
          })
        });
        const apiData = await apiRes.json().catch(() => ({}));
        if (apiRes.ok && apiData.ok) {
          result = apiData;
        } else if (apiData.fallbackBrowser || apiRes.status >= 500 || apiRes.status === 404) {
          result = await sendViaDirectFormSubmit(brief);
        } else {
          throw new Error(apiData.error || 'Could not send message');
        }
      } catch (err) {
        if (String(err.message || '').includes('Please provide')) throw err;
        result = await sendViaDirectFormSubmit(brief);
      }

      if (result.needsActivation) {
        sfx.play('switch');
        setInquiryStatus(
          'warn',
          '<strong>One-time inbox activation sent!</strong> Open <code>abertemarlonjr@gmail.com</code> and click the <strong>Activate Form</strong> link from FormSubmit once so all future messages land directly in your inbox.'
        );
        showToast('Check abertemarlonjr@gmail.com once to click Activate Form');
      } else {
        sfx.play('success');
        setInquiryStatus(
          'success',
          `<strong>✓ Message sent to abertemarlonjr@gmail.com!</strong> Thanks, ${escapeHtml(brief.name)} — Marlon will reply to <span class="font-mono">${escapeHtml(brief.email)}</span>.`
        );
        document.getElementById('inquiry-form').reset();
        const rect = sendBtn.getBoundingClientRect();
        fx.launchConfetti?.(rect.left + rect.width / 2, rect.top, 80);
        showToast('Message delivered to abertemarlonjr@gmail.com!');
      }
    } catch (err) {
      sfx.play('miss');
      setInquiryStatus(
        'error',
        `Automatic send could not reach the mail relay (${escapeHtml(err.message)}). Click <strong>Open Mail App ↗</strong> or <strong>Copy Brief</strong> below.`
      );
      showToast('Relay unavailable — try Open Mail App ↗ or Copy Brief');
    } finally {
      sendBtn.disabled = false;
      sendBtn.innerHTML = origLabel;
    }
  });

  document.getElementById('inquiry-mailto-btn').addEventListener('click', () => {
    const { subject, body } = buildInquiryBrief();
    const url = `mailto:abertemarlonjr@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank');
    sfx.play('click');
    showToast('Opening your email client with the pre-filled brief');
  });

  document.getElementById('inquiry-copy-btn').addEventListener('click', () => {
    const { subject, body } = buildInquiryBrief();
    copyText(`Subject: ${subject}\n\n${body}`, 'Formatted inquiry brief copied');
  });

  // --- INTERACTIVE QUICK REACTION FOUNTAIN WALL ---
  const defaultReactions = { fire: 14, ux: 11, stack: 9, hire: 7 };
  let reactions = { ...defaultReactions };
  try {
    const savedR = JSON.parse(localStorage.getItem('marlon-reactions') || 'null');
    if (savedR && typeof savedR === 'object') reactions = { ...defaultReactions, ...savedR };
  } catch (_) {}

  function syncReactions() {
    Object.keys(reactions).forEach((k) => {
      const el = document.querySelector(`[data-reaction-count="${k}"]`);
      if (el) el.textContent = String(reactions[k]);
    });
  }
  syncReactions();

  const reactionWall = document.getElementById('reaction-wall');
  if (reactionWall) {
    reactionWall.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-reaction]');
      if (!btn) return;
      const key = btn.dataset.reaction;
      const emoji = btn.dataset.emoji || '✨';
      reactions[key] = (reactions[key] || 0) + 1;
      try { localStorage.setItem('marlon-reactions', JSON.stringify(reactions)); } catch (_) {}
      syncReactions();
      const rect = btn.getBoundingClientRect();
      spawnFloatingBurst(rect.left + rect.width / 2, rect.top, emoji, 4);
      sfx.play('combo', Math.min(8, (reactions[key] % 7) + 2));
      explorer.unlock('arcade');
      if (key === 'hire') {
        fx.launchConfetti(rect.left + rect.width / 2, rect.top, 45);
        showToast('🏆 Appreciate that! Drop a quick role note right next door.');
      }
    });
  }

  // =========================================================================
  // 7. COMMAND PALETTE (⌘K), SHORTCUTS MODAL, FLOATING DOCK & POWER KEYS
  // =========================================================================
  const cmdModal = document.getElementById('cmd-modal');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const shortcutsModal = document.getElementById('shortcuts-modal');

  function openShortcutsModal() {
    shortcutsModal.classList.remove('hidden');
    sfx.play('switch');
  }
  function closeShortcutsModal() {
    shortcutsModal.classList.add('hidden');
  }
  document.getElementById('dock-shortcuts-btn').addEventListener('click', openShortcutsModal);
  document.getElementById('shortcuts-close').addEventListener('click', closeShortcutsModal);
  document.getElementById('shortcuts-backdrop').addEventListener('click', closeShortcutsModal);

  const CMD_ITEMS = [
    ...PROJECTS.map((p) => ({
      title: `Open ${p.name}`,
      subtitle: p.tagline,
      tag: 'Case Study',
      action: () => openProjectModal(p.id)
    })),
    {
      title: 'View Interactive Resume / CV',
      subtitle: 'Scroll to formatted sheet, switch ATS plain text, or inspect credentials',
      tag: 'Resume',
      action: () => { document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' }); }
    },
    {
      title: 'Open Fullscreen Resume Reader',
      subtitle: 'Read Marlon Jr. Aberte CV in distraction-free modal view',
      tag: 'Resume',
      action: openResumeModal
    },
    {
      title: 'Print / Save Resume as PDF',
      subtitle: 'Clean A4 / Letter print layout with zero portfolio chrome',
      tag: 'PDF',
      action: printResumePdf
    },
    {
      title: 'Play Code Sprint — 20s Bug-Squash Mini-Game',
      subtitle: 'Interactive canvas arcade with combos & high scores',
      tag: 'Arcade',
      action: () => { switchSandbox('arcade'); document.getElementById('demos').scrollIntoView({ behavior: 'smooth' }); }
    },
    {
      title: 'Compare ALPASFARM vs PamTrack Side-by-Side',
      subtitle: 'Inspect shared stack overlap & architecture layers',
      tag: 'Compare',
      action: () => openCompareModal('alpasfarm', 'pamtrack')
    },
    {
      title: 'Flip 3D Holographic Developer Pass (Shortcut: F)',
      subtitle: 'Reveal quick actions & live Say Hi 👋 wave counter',
      tag: 'Interactive',
      action: () => { flipDevPass(); document.getElementById('top').scrollIntoView({ behavior: 'smooth' }); }
    },
    {
      title: 'Cycle Cursor Particle Force Field (Shortcut: G)',
      subtitle: 'Switch between Magnetic, Repel Field & Orbital Vortex',
      tag: 'Physics',
      action: () => { const m = fx.cycleParticleMode(); explorer.unlock('customize'); showToast(`Particle force field: ${m}`); }
    },
    {
      title: 'Inspect 3D Certificate Stack (10 Named Certificates)',
      subtitle: 'Jump to the interactive 3D swipeable certificate stack',
      tag: 'Interactive',
      action: () => {
        explorer.unlock('cert');
        document.getElementById('background').scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      title: 'Launch PamTrack Live Commute Simulator',
      subtitle: 'Animated Oriental Mindoro corridor & safety alert demo',
      tag: 'Sandbox',
      action: () => { switchSandbox('pamtrack'); document.getElementById('demos').scrollIntoView({ behavior: 'smooth' }); }
    },
    {
      title: 'Launch ALPASFARM Gate CV & Weight Forecaster',
      subtitle: 'Tapo RTSP live bounding-box counter, 8-view AI & regression chart',
      tag: 'Sandbox',
      action: () => { switchSandbox('alpasfarm'); document.getElementById('demos').scrollIntoView({ behavior: 'smooth' }); }
    },
    {
      title: 'Open Live UI & Physics Lab',
      subtitle: 'Customize accent color, 3D tilt, particle force field, audio & confetti',
      tag: 'Sandbox',
      action: () => { switchSandbox('lab'); document.getElementById('demos').scrollIntoView({ behavior: 'smooth' }); }
    },
    {
      title: 'Cycle Live Accent Color Palette (Shortcut: A)',
      subtitle: 'Emerald · Cobalt · Amber · Plum · Monochrome Ink',
      tag: 'Theme',
      action: () => { const next = themeCtrl.cycleAccent(); showToast(`Accent switched to ${next}`); }
    },
    {
      title: 'Toggle Light / Dark Surface Theme (Shortcut: T)',
      subtitle: 'Warm Alabaster Light ↔ Obsidian Forest Dark',
      tag: 'Theme',
      action: () => themeCtrl.toggleTheme()
    },
    {
      title: 'Toggle Synthesized Tactile Audio FX (Shortcut: S)',
      subtitle: 'Subtle mechanical Web Audio clicks & chimes',
      tag: 'Audio',
      action: () => { const on = sfx.toggle(); showToast(on ? 'Audio FX enabled' : 'Audio FX muted'); }
    },
    {
      title: 'Open Keyboard Shortcuts Cheat Sheet (?)',
      subtitle: 'See all single-key controls & Easter eggs',
      tag: 'Help',
      action: openShortcutsModal
    },
    {
      title: 'Focus Interactive CLI Terminal',
      subtitle: 'Run play, flip, mode vortex, compare, certs 1, confetti',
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
        sfx.play('click');
        matches[i].action();
      });
    });
  }

  function openCmdPalette() {
    cmdModal.classList.remove('hidden');
    cmdInput.value = '';
    renderCmdResults('');
    setTimeout(() => cmdInput.focus(), 20);
    sfx.play('switch');
  }

  function closeCmdPalette() {
    cmdModal.classList.add('hidden');
  }

  document.getElementById('cmd-palette-trigger').addEventListener('click', openCmdPalette);
  document.getElementById('dock-cmd-btn').addEventListener('click', openCmdPalette);
  document.getElementById('cmd-backdrop').addEventListener('click', closeCmdPalette);
  cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));

  document.getElementById('dock-accent-btn').addEventListener('click', () => {
    const next = themeCtrl.cycleAccent();
    showToast(`Live accent: ${next}`);
  });

  const explorerBtn = document.getElementById('explorer-btn');
  const explorerPop = document.getElementById('explorer-popover');
  explorerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !explorerPop.classList.contains('hidden');
    explorerPop.classList.toggle('hidden', isOpen);
    explorerBtn.setAttribute('aria-expanded', String(!isOpen));
    sfx.play('click');
  });
  document.addEventListener('click', (e) => {
    if (!explorerPop.classList.contains('hidden') && !explorerPop.contains(e.target) && !explorerBtn.contains(e.target)) {
      explorerPop.classList.add('hidden');
      explorerBtn.setAttribute('aria-expanded', 'false');
    }
  });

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

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal.classList.contains('hidden')) openCmdPalette();
      else closeCmdPalette();
      return;
    }
    if (e.key === 'Escape') {
      if (!cmdModal.classList.contains('hidden')) closeCmdPalette();
      else if (!shortcutsModal.classList.contains('hidden')) closeShortcutsModal();
      else if (resumeModal && !resumeModal.classList.contains('hidden')) closeResumeModal();
      else if (!compareModal.classList.contains('hidden')) closeCompareModal();
      else if (!certModal.classList.contains('hidden')) closeCertModal();
      else if (!projectModal.classList.contains('hidden')) closeProjectModal();
      else if (!explorerPop.classList.contains('hidden')) {
        explorerPop.classList.add('hidden');
        explorerBtn.setAttribute('aria-expanded', 'false');
      }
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
      return;
    }

    // Power single-key shortcuts (only when NOT typing in an input/textarea/select)
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey || e.altKey) return;

    const k = e.key.toLowerCase();
    if (e.key === '?') {
      e.preventDefault();
      if (shortcutsModal.classList.contains('hidden')) openShortcutsModal();
      else closeShortcutsModal();
    } else if (e.key === '/') {
      e.preventDefault();
      document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => searchInput.focus(), 200);
    } else if (k === 't') {
      themeCtrl.toggleTheme();
      showToast(`Theme switched to ${themeCtrl.getTheme()}`);
    } else if (k === 'a') {
      const next = themeCtrl.cycleAccent();
      showToast(`Live accent: ${next}`);
    } else if (k === 'g') {
      const m = fx.cycleParticleMode();
      explorer.unlock('customize');
      sfx.play('switch');
      showToast(`Particle force field: ${m}`);
    } else if (k === 's') {
      const on = sfx.toggle();
      showToast(on ? 'Tactile audio FX ON' : 'Tactile audio FX muted');
    } else if (k === 'f') {
      flipDevPass();
    } else if (k === 'c') {
      fx.launchConfetti(window.innerWidth * 0.5, window.innerHeight * 0.4, 80);
      sfx.play('unlock');
    }
  });

  // =========================================================================
  // 8. SCROLL-SPY, FLOATING DOCK VISIBILITY & STAGGERED REVEALS
  // =========================================================================
  const scrollBar = document.getElementById('scroll-progress');
  const floatingDock = document.getElementById('floating-dock');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
  const dockLinks = Array.from(document.querySelectorAll('[data-dock-section]'));
  const trackedSections = navLinks
    .map((el) => ({ el, section: document.getElementById(el.dataset.navSection) }))
    .filter((x) => x.section);

  function updateScrollUI() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (scrollBar) scrollBar.style.width = `${pct.toFixed(1)}%`;

    if (floatingDock) {
      floatingDock.classList.toggle('dock-hidden', window.scrollY < 320);
    }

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
    dockLinks.forEach((link) => {
      link.setAttribute('data-active', String(link.dataset.dockSection === currentId));
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });

  window.addEventListener('themechange', () => {
    drawTopology();
    renderMindoroMap();
    renderWeightForecastChart();
    renderCapabilityRadar(state.activeCapability);
  });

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
  initKineticMarquee({
    sfx,
    onPickTech: (tech) => {
      state.tagFilter = tech;
      state.category = 'all';
      renderProjects();
      document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtered systems using ${tech}`);
    }
  });
  renderProjects();
  renderCapabilities();
  renderCredentials();
  renderResume();
  populateMindoroSelects();
  updatePamtrackUI();
  renderFarmAnimals();
  renderSweepViews(0);
  resizeTopologyCanvas();
  updateScrollUI();
})();
