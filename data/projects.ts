export interface ProjectLink {
  github?: string
  demo?: string
  playStore?: string
}

export interface Project {
  id: string
  title: string
  slug: string
  description: string
  summary: string
  tags: string[]
  links: ProjectLink
  featured: boolean
  bullets: string[]
  mediaPath: string
  screenshots: string[]
}

export const projects: Project[] = [
  {
    id: 'turftap',
    title: 'TurfTap',
    slug: 'turfTap',
    description: 'Sports Booking Platform',
    summary: 'Multi-tenant booking system enabling real-time reservation of sports arenas with optimistic locking to prevent double-booking.',
    tags: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Docker', 'PayHere IPG'],
    links: {
      github: 'https://github.com/Nasrullaunais/TurfTap',
      demo: '#',
    },
    featured: true,
    bullets: [
      'Architected multi-tenant booking system for real-time sports arena reservations',
      'Implemented optimistic locking to prevent double-booking concurrency issues',
      'Integrated PayHere IPG for secure payment processing with webhook reconciliation',
      'Designed normalized PostgreSQL schema for venue availability, pricing tiers, and user roles',
    ],
    mediaPath: '/media/turfTap',
    screenshots: [],
  },
  {
    id: 'prayer-times-lk',
    title: 'Prayer Times LK',
    slug: 'prayer-times-lk',
    description: 'Islamic Prayer Time Android App',
    summary: 'Production Android app with 14+ releases, Material Design 3 migration, and background scheduling using WorkManager.',
    tags: ['Kotlin', 'Jetpack Compose', 'WorkManager', 'Jetpack Glance'],
    links: {
      github: 'https://github.com/Nasrullaunais/prayer-time-lk-main',
      playStore: '#',
    },
    featured: true,
    bullets: [
      'Spearheaded modernization of open-source Android app, migrating legacy UI to Material Design 3 and Jetpack Compose across 14+ production releases',
      'Engineered background scheduling system using WorkManager and Sensor Fusion (Compass/GPS) for improved prayer time accuracy',
      'Developed and integrated 4 interactive Home Screen Widgets using Jetpack Glance, increasing user retention and daily engagement',
    ],
    mediaPath: '/media/prayer-times-lk',
    screenshots: [
      '/media/prayer-times-lk/screenshots/Screenshot_2026-04-21-06-28-10-860_me.thanish.prayers.jpg',
      '/media/prayer-times-lk/screenshots/Screenshot_2026-04-21-06-28-31-886_me.thanish.prayers.jpg',
      '/media/prayer-times-lk/screenshots/Screenshot_2026-04-21-06-28-40-536_me.thanish.prayers.jpg',
    ],
  },
  {
    id: 'linkLanka',
    title: 'LinkLanka',
    slug: 'linkLanka',
    description: 'Translation Messaging Platform',
    summary: 'Cross-platform communication mediator addressing code-mixed dialects (Singlish/Tanglish) with LLM-powered intent processing.',
    tags: ['React Native', 'NestJS', 'PostgreSQL', 'WebSocket', 'LLM'],
    links: {
      github: 'https://github.com/Nasrullaunais/LinkLankaV2',
      demo: '#',
    },
    featured: true,
    bullets: [
      'Developed cross-platform communication mediator addressing code-mixed dialects (Singlish/Tanglish) by integrating LLMs to process intent and map outputs to formal text',
      'Engineered bidirectional real-time chat infrastructure using WebSockets, implementing local message queuing to maintain data integrity during offline client states',
      'Built media processing pipelines to handle voice note compression and document OCR extraction, passing sanitized inputs to the translation engine',
    ],
    mediaPath: '/media/linkLanka',
    screenshots: [],
  },
  {
    id: 'music-store',
    title: 'Music Store',
    slug: 'music-store',
    description: 'Desktop Music Store Application',
    summary: 'Cross-platform desktop music store built with Tauri, React, and Node.js backend.',
    tags: ['Tauri', 'React', 'Node.js'],
    links: {
      github: 'https://github.com/Nasrullaunais/music-store-app',
      demo: '#',
    },
    featured: false,
    bullets: [],
    mediaPath: '/media/music-store',
    screenshots: [
      '/media/music-store/screenshots/Home-page.png',
      '/media/music-store/screenshots/Login.png',
      '/media/music-store/screenshots/Admin-dashboard.png',
      '/media/music-store/screenshots/Banning-user.png',
      '/media/music-store/screenshots/Ticket-page.png',
    ],
  },
  {
    id: 'prayer-times-gui',
    title: 'prayer-times-gui',
    slug: 'prayer-times-gui',
    description: 'Linux Desktop Prayer Times App',
    summary: 'Native Linux desktop application for prayer time calculations with system tray integration.',
    tags: ['Tauri', 'TypeScript', 'Linux', 'AppImage', 'RPM'],
    links: {
      github: 'https://github.com/Nasrullaunais/prayer-times-gui',
      demo: '#',
    },
    featured: false,
    bullets: [],
    mediaPath: '/media/prayer-times-gui',
    screenshots: [],
  },
  {
    id: 'hospital-management',
    title: 'Hospital Management',
    slug: 'hospital-management',
    description: 'Full-Stack Hospital Management System',
    summary: 'Comprehensive hospital management system with patient records, appointments, and billing.',
    tags: ['Full-stack', 'TypeScript'],
    links: {
      github: 'https://github.com/Nasrullaunais/hospital-management',
      demo: '#',
    },
    featured: false,
    bullets: [],
    mediaPath: '/media/hospital-management',
    screenshots: [],
  },
]

export const featuredProjects = projects.filter(p => p.featured)
export const gridProjects = projects.filter(p => !p.featured)
