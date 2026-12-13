export type ProjectCategory = 'backend' | 'mobile' | 'ai'

export type ArchitectureKind =
  | 'turftap'
  | 'carelanka'
  | 'prayer-times-lk'
  | 'study-room-booking'
  | 'linklanka'
  | 'music-store'
  | 'prayer-times-gui'
  | 'hospital-management'

export interface ProjectLink {
  github: string
  upstream?: string
}

export interface ProjectMediaItem {
  src: string
  caption: string
  aspect: 'portrait' | 'landscape'
}

export interface ArchitectureStep {
  label: string
  detail: string
  tag: string
}

export interface Project {
  id: string
  title: string
  slug: string
  subtitle: string
  status: string
  year: string
  categories: ProjectCategory[]
  featured: boolean
  summary: string
  problem: string
  approach: string
  tags: string[]
  proofPoints: string[]
  links: ProjectLink
  highlights: string[]
  screenshots: ProjectMediaItem[]
  video?: {
    src: string
    caption: string
  }
  architectureKind: ArchitectureKind
  architectureTitle: string
  architectureSteps: ArchitectureStep[]
}

export const PROJECT_CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'backend', label: 'Backend & Web' },
  { id: 'mobile', label: 'Mobile & Desktop' },
  { id: 'ai', label: 'AI & Systems' },
]

export const projects: Project[] = [
  {
    id: 'turftap',
    title: 'TurfTap',
    slug: 'turfTap',
    subtitle: 'Multi-tenant sports arena booking platform',
    status: 'Active development',
    year: '2026',
    categories: ['backend'],
    featured: true,
    summary:
      'Real-time booking platform for sports venues with optimistic locking to prevent double bookings and PayHere payment webhooks.',
    problem:
      'Popular indoor courts often accept overlapping reservations when two players book the same slot at the same second.',
    approach:
      'Built a normalized PostgreSQL schema with row-level version checks in Spring Boot, paired with idempotent PayHere webhook reconciliation so slot holds only confirm after verified payment.',
    tags: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Docker', 'PayHere IPG'],
    proofPoints: ['Optimistic locking prevents double bookings', 'Signed PayHere webhook reconciliation'],
    links: {
      github: 'https://github.com/Nasrullaunais/TurfTap',
    },
    highlights: [
      'Multi-tenant architecture supporting venue operators, staff roles, pricing tiers, and real-time slot availability.',
      'Optimistic locking guards concurrent booking writes and rejects stale reservation attempts cleanly.',
      'PayHere payment gateway integration reconciles asynchronous webhooks against pending bookings.',
      'Normalized PostgreSQL schema tracks venues, operating schedules, peak pricing, and audit state.',
    ],
    screenshots: [],
    architectureKind: 'turftap',
    architectureTitle: 'Concurrent slot booking and payment reconciliation',
    architectureSteps: [
      { label: 'Next.js client', detail: 'Selects court and time slot', tag: 'UI' },
      { label: 'Spring Boot API', detail: 'Checks version stamp with optimistic lock', tag: 'Lock' },
      { label: 'PayHere IPG', detail: 'Processes payment and posts signed webhook', tag: 'Payment' },
      { label: 'PostgreSQL', detail: 'Confirms slot or releases expired hold', tag: 'Data' },
    ],
  },
  {
    id: 'carelanka',
    title: 'CareLanka',
    slug: 'carelanka',
    subtitle: 'Hospital emergency and ambulance dispatch system',
    status: 'Team of 4',
    year: '2026',
    categories: ['backend', 'ai', 'mobile'],
    featured: true,
    summary:
      'Emergency and ambulance module for a connected hospital platform, combining live ambulance tracking, concurrency-safe manual dispatch, and a Gemini-powered dispatch helper where a person makes the final call.',
    problem:
      'Hospital emergency teams juggle incoming patient calls, ambulance locations, and concurrent dispatcher actions across separate tools, risking double-assigned crews or slow handovers.',
    approach:
      'Built the emergency and ambulance module across a .NET 8 API, React web console, Flutter mobile app, and PostgreSQL, paired with a read-only Gemini dispatch agent that ranks ambulances by driving time for human approval.',
    tags: ['.NET 8', 'React', 'Flutter', 'PostgreSQL', 'Gemini', 'k6', 'OWASP ZAP'],
    proofPoints: [
      'Concurrency-safe manual dispatch with live ambulance location tracking',
      'Gemini dispatch agent ranks ambulances by driving time for human sign-off',
    ],
    links: {
      github: 'https://github.com/Nasrullaunais/carelanka',
    },
    highlights: [
      'Built patient emergency call intake, ambulance register, live location tracking, and manual dispatch that stays correct when several staff act at once.',
      'Added a Gemini-powered dispatch agent that ranks ambulances by driving time while keeping a person in charge of the final approval.',
      'Enforced fixed dispatch rules before showing a suggestion and again on approval, with rule-based fallback if the AI service is down.',
      'Wrote automated API, web, mobile, k6 load, and OWASP ZAP security tests across the emergency workflow.',
    ],
    screenshots: [],
    architectureKind: 'carelanka',
    architectureTitle: 'Emergency call intake, AI ranking, and human-approved dispatch',
    architectureSteps: [
      { label: 'Patient & crew apps', detail: 'Flutter mobile intake and live GPS pings', tag: 'Mobile' },
      { label: '.NET 8 API', detail: 'Validates state and guards concurrent dispatch writes', tag: 'API' },
      { label: 'Gemini agent', detail: 'Read-only lookups rank ambulances by driving time', tag: 'AI' },
      { label: 'Duty manager', detail: 'Reviews ranked list in React and confirms dispatch', tag: 'Approval' },
    ],
  },
  {
    id: 'prayer-times-lk',
    title: 'Prayer Times LK',
    slug: 'prayer-times-lk',
    subtitle: 'Published Android app for Sri Lankan prayer schedules',
    status: 'Published, v5.4.0',
    year: '2025 - 2026',
    categories: ['mobile'],
    featured: true,
    summary:
      'Open-source Android app modernized to Material Design 3 and Jetpack Compose across 14+ production releases, with sensor-fused Qibla compass and 4 home-screen widgets.',
    problem:
      'The legacy Android Views codebase was hard to extend, lacked reliable background notification scheduling on modern Android versions, and had no modern home-screen widgets.',
    approach:
      'Migrated screens to Jetpack Compose with Material Design 3, rebuilt background scheduling on WorkManager with GPS and compass sensor fusion, and added 4 interactive Jetpack Glance widgets.',
    tags: ['Kotlin', 'Jetpack Compose', 'WorkManager', 'Jetpack Glance', 'Material 3'],
    proofPoints: ['14+ production releases shipped to v5.4.0', '4 Jetpack Glance home-screen widgets'],
    links: {
      github: 'https://github.com/Nasrullaunais/prayer-time-lk-main',
      upstream: 'https://github.com/Thanish-Ahmed/prayer-times-lk',
    },
    highlights: [
      'Led the UI migration from legacy Android Views to Material Design 3 and Jetpack Compose across 14+ production releases.',
      'Built a background prayer reminder engine using WorkManager with per-prayer timing offsets and custom sounds.',
      'Implemented compass and GPS sensor fusion for accurate Qibla direction with live precision feedback.',
      'Shipped 4 interactive home-screen widgets using Jetpack Glance for glanceable daily timetables.',
    ],
    screenshots: [
      {
        src: '/media/prayer-times-lk/screenshots/Screenshot_2026-04-21-06-28-10-860_me.thanish.prayers.jpg',
        caption: 'Daily timetable in Material Design 3 with Hijri date and active prayer highlight',
        aspect: 'portrait',
      },
      {
        src: '/media/prayer-times-lk/screenshots/Screenshot_2026-04-21-06-28-31-886_me.thanish.prayers.jpg',
        caption: 'Qibla compass powered by compass and GPS sensor fusion',
        aspect: 'portrait',
      },
      {
        src: '/media/prayer-times-lk/screenshots/Screenshot_2026-04-21-06-28-40-536_me.thanish.prayers.jpg',
        caption: 'Calculation method, city selection, and custom reminder timing controls',
        aspect: 'portrait',
      },
    ],
    architectureKind: 'prayer-times-lk',
    architectureTitle: 'Android scheduling, sensors, and Glance widget pipeline',
    architectureSteps: [
      { label: 'ACJU / City data', detail: 'Computes daily prayer windows by district', tag: 'Core' },
      { label: 'WorkManager', detail: 'Schedules exact alarms and custom offsets', tag: 'Background' },
      { label: 'Sensor Fusion', detail: 'Combines magnetometer and GPS for Qibla', tag: 'Hardware' },
      { label: 'Compose + Glance', detail: 'Renders app UI and 4 home-screen widgets', tag: 'UI' },
    ],
  },
  {
    id: 'study-room-booking',
    title: 'Study Room Booking Service',
    slug: 'study-room-booking',
    subtitle: 'University room booking backend built in Ballerina Swan Lake',
    status: 'Completed, 62 tests',
    year: '2026',
    categories: ['backend'],
    featured: true,
    summary:
      'Ballerina 2201.14.2 booking backend with OpenLDAP login, RSA JWT auth, MySQL persistence, public holiday checks, automated no-show sweeps, parallel usage reports, and live WebSocket updates.',
    problem:
      'University study rooms need strict concurrency rules, role-based access, public holiday blocking, and automatic release of abandoned reservations without holding LDAP connections open on every request.',
    approach:
      'Built an isolated Ballerina HTTP and WebSocket service that binds to OpenLDAP once on login to issue 1-hour RSA JWTs, guards MySQL writes inside locked bal persist blocks, caches Nager.Date holidays for 24 hours with fail-open fallback, and runs a 5-minute no-show cleanup job.',
    tags: ['Ballerina', 'MySQL', 'OpenLDAP', 'WebSockets', 'Docker', 'OpenTelemetry'],
    proofPoints: [
      '62 Testerina tests with 81.7% line coverage on in-process H2',
      'OpenLDAP bind to RSA JWT, 5m no-show sweep, and live WS /availability',
    ],
    links: {
      github: 'https://github.com/Nasrullaunais/study-room-booking',
    },
    highlights: [
      'Authenticates users against OpenLDAP once at POST /api/auth/token and verifies 1-hour RSA-signed JWTs locally on protected routes.',
      'Enforces 08:00-22:00 UTC hours, 3-hour max slots, overlap prevention, and a 2-booking cap for students inside isolated lock and transaction blocks over bal persist MySQL 8.4.',
      'Blocks public holidays via the Nager.Date API with timeouts, retries, a 24-hour in-memory cache, and fail-open fallback when unreachable.',
      'Runs a 5-minute ballerina/task NoShowJob to free missed check-ins past +15 minutes, sends async SMTP confirmations via Mailpit, streams live events over WebSocket /availability, and computes usage reports in parallel with Ballerina workers.',
      'Packaged with Code to Cloud (bal build --cloud=docker) and Docker Compose, verified by 62 Testerina tests at 81.7% line coverage against in-process H2.',
    ],
    screenshots: [],
    architectureKind: 'study-room-booking',
    architectureTitle: 'Ballerina auth, locked persistence, background sweep, and live stream',
    architectureSteps: [
      { label: 'OpenLDAP + RSA JWT', detail: 'Binds once on login, verifies 1h JWT locally', tag: 'Auth' },
      { label: 'bal persist + MySQL', detail: 'Isolated lock enforces overlaps and 2-booking cap', tag: 'Store' },
      { label: 'Nager.Date + Mailpit', detail: '24h holiday cache with fail-open and async SMTP', tag: 'Integrations' },
      { label: 'NoShowJob + WS + Workers', detail: '5m sweep, live /availability events, parallel reports', tag: 'Runtime' },
    ],
  },
  {
    id: 'linkLanka',
    title: 'LinkLanka',
    slug: 'linkLanka',
    subtitle: 'AI translation chat for Singlish, Tanglish, Sinhala, Tamil, and English',
    status: 'Completed',
    year: '2025',
    categories: ['ai', 'mobile', 'backend'],
    featured: true,
    summary:
      'Cross-platform messaging app that turns casual Sri Lankan code-mixed slang into formal English, Sinhala, or Tamil with offline WebSocket queuing, OCR, voice notes, and audio playback.',
    problem:
      'Standard translators fail on Singlish and Tanglish because speakers mix romanized Sinhala or Tamil grammar with English slang inside everyday chat.',
    approach:
      'Built a React Native client and NestJS backend that sends text, OCR-extracted documents, and transcribed voice notes through an intent-aware LLM pipeline, queues messages locally when offline, and generates spoken audio in all three languages.',
    tags: ['React Native', 'NestJS', 'PostgreSQL', 'WebSockets', 'LLMs', 'OCR'],
    proofPoints: ['Offline message queue with auto-sync', 'Voice notes, OCR, and 3-language audio'],
    links: {
      github: 'https://github.com/Nasrullaunais/LinkLankaV2',
    },
    highlights: [
      'Translates casual Singlish and Tanglish into formal English, Sinhala, or Tamil by interpreting conversational context.',
      'Real-time bidirectional messaging over WebSockets with a local offline queue that syncs automatically once reconnected.',
      'Processes image OCR and voice note compression before passing cleaned inputs to the translation layer.',
      'Generates multilingual spoken audio so recipients can listen to translated messages in all three languages.',
    ],
    screenshots: [],
    architectureKind: 'linklanka',
    architectureTitle: 'Multilingual intent translation and offline sync pipeline',
    architectureSteps: [
      { label: 'Text, voice, image', detail: 'Compresses audio and extracts document text via OCR', tag: 'Input' },
      { label: 'Offline queue', detail: 'Stores unsent chats locally and syncs over WebSockets', tag: 'Sync' },
      { label: 'Intent LLM', detail: 'Interprets Singlish and Tanglish context into formal text', tag: 'AI' },
      { label: 'EN / SI / TA audio', detail: 'Delivers formal text plus generated voice playback', tag: 'Output' },
    ],
  },
  {
    id: 'music-store',
    title: 'Music Lane',
    slug: 'music-store',
    subtitle: 'Full-stack online music store and moderation console',
    status: 'Completed',
    year: '2025',
    categories: ['backend'],
    featured: false,
    summary:
      'Full-stack digital music storefront with track previews, shopping cart, role-based admin dashboard, user ban moderation, and support ticket assignment.',
    problem:
      'Needed a complete e-commerce flow combining listener browsing and purchasing with operational tools for staff to handle tickets, refunds, and abusive accounts.',
    approach:
      'Paired a React frontend with a Spring Boot REST backend covering catalog browsing, audio track previews, order tracking, ticket queues, and user moderation actions.',
    tags: ['React', 'Spring Boot', 'REST API', 'Admin Console'],
    proofPoints: ['Live catalog previews and cart flow', 'Admin revenue metrics and moderation'],
    links: {
      github: 'https://github.com/Nasrullaunais/music-store-app',
    },
    highlights: [
      'Storefront with live track search, inline audio previews, pricing, and cart checkout flow.',
      'Admin overview dashboard tracking active users, revenue, order volume, system health, and open support tickets.',
      'Moderation tools for assigning customer support tickets to staff and banning accounts with confirmation feedback.',
    ],
    screenshots: [
      {
        src: '/media/music-store/screenshots/Home-page.png',
        caption: 'Music Lane catalog with track search, audio previews, and cart controls',
        aspect: 'landscape',
      },
      {
        src: '/media/music-store/screenshots/Admin-dashboard.png',
        caption: 'Admin overview showing orders, revenue, active tickets, and system status',
        aspect: 'landscape',
      },
      {
        src: '/media/music-store/screenshots/Ticket-page.png',
        caption: 'Support ticket modal for assigning open customer issues to staff',
        aspect: 'landscape',
      },
      {
        src: '/media/music-store/screenshots/Banning-user.png',
        caption: 'Account moderation flow with explicit ban processing state',
        aspect: 'landscape',
      },
      {
        src: '/media/music-store/screenshots/Login.png',
        caption: 'User authentication screen for listeners and staff accounts',
        aspect: 'landscape',
      },
    ],
    video: {
      src: '/media/music-store/videos/Screencast_20251020_004130.mp4',
      caption: 'Recorded walkthrough of the storefront, cart, and admin tools',
    },
    architectureKind: 'music-store',
    architectureTitle: 'Storefront and staff moderation flow',
    architectureSteps: [
      { label: 'React storefront', detail: 'Catalog search, track previews, cart', tag: 'Client' },
      { label: 'Spring Boot API', detail: 'Auth, orders, tickets, moderation endpoints', tag: 'API' },
      { label: 'Admin workspace', detail: 'Revenue metrics, ticket assignment, user bans', tag: 'Ops' },
    ],
  },
  {
    id: 'prayer-times-gui',
    title: 'prayer-times-gui',
    slug: 'prayer-times-gui',
    subtitle: 'Lightweight Linux desktop prayer timetable',
    status: 'Completed',
    year: '2025',
    categories: ['mobile'],
    featured: false,
    summary:
      'Native Linux desktop app built with Tauri and TypeScript that calculates daily prayer times and lives unobtrusively in the system tray.',
    problem:
      'Linux desktop users lacked a fast, low-memory prayer schedule utility packaged cleanly for both Arch and RPM-based distributions.',
    approach:
      'Wrapped a TypeScript interface in a small Tauri native shell with background system tray controls and automated AppImage and RPM packaging.',
    tags: ['Tauri', 'TypeScript', 'Linux', 'AppImage', 'RPM'],
    proofPoints: ['Native Linux system tray utility', 'Packaged for AppImage and RPM'],
    links: {
      github: 'https://github.com/Nasrullaunais/prayer-times-gui',
    },
    highlights: [
      'Runs as a native Linux desktop utility with minimal RAM overhead via Tauri.',
      'Integrates with the desktop system tray for quick timetable checks without keeping a browser tab open.',
      'Packaged as standalone AppImage and RPM releases for cross-distro installation.',
    ],
    screenshots: [],
    architectureKind: 'prayer-times-gui',
    architectureTitle: 'Linux Tauri desktop and tray bundle',
    architectureSteps: [
      { label: 'Tauri native shell', detail: 'System tray icon and native desktop notifications', tag: 'Linux' },
      { label: 'TypeScript UI', detail: 'Compact timetable and next-prayer countdown', tag: 'UI' },
      { label: 'AppImage & RPM', detail: 'Portable packaging across Linux distributions', tag: 'Build' },
    ],
  },
  {
    id: 'hospital-management',
    title: 'Hospital Management',
    slug: 'hospital-management',
    subtitle: 'Full-stack clinical administration system',
    status: 'Completed',
    year: '2025',
    categories: ['backend'],
    featured: false,
    summary:
      'Full-stack web application managing patient profiles, doctor appointment scheduling, and clinic billing workflows.',
    problem:
      'Small clinics often split patient registration, appointment slots, and billing across disconnected spreadsheets.',
    approach:
      'Unified patient records, scheduling, and billing into a single TypeScript web application with structured views for clinical staff.',
    tags: ['TypeScript', 'Full-stack', 'Scheduling', 'Billing'],
    proofPoints: ['Unified patient records and scheduling', 'Integrated clinic billing ledger'],
    links: {
      github: 'https://github.com/Nasrullaunais/hospital-management',
    },
    highlights: [
      'Centralized patient directory linking personal records to visit history.',
      'Appointment scheduler matching patients with available doctors and time windows.',
      'Integrated billing ledger tracking consultation charges and invoice status.',
    ],
    screenshots: [],
    architectureKind: 'hospital-management',
    architectureTitle: 'Clinical operations workflow',
    architectureSteps: [
      { label: 'Patient intake', detail: 'Registers profiles and medical history', tag: 'Records' },
      { label: 'Appointments', detail: 'Assigns consultation slots by doctor', tag: 'Schedule' },
      { label: 'Billing desk', detail: 'Generates itemized clinic invoices', tag: 'Finance' },
    ],
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
export const secondaryProjects = projects.filter((project) => !project.featured)
