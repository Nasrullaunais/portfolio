export interface EducationItem {
  institution: string
  location: string
  program: string
  period: string
  highlights: string[]
}

export interface ProfileFact {
  value: string
  label: string
  detail: string
}

export interface ExperienceHighlight {
  area: string
  summary: string
  tags: string[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  status: string
  summary: string
  stack: string[]
  highlights: ExperienceHighlight[]
}

export const profile = {
  name: 'Nasrulla Unais',
  role: 'Software Engineer, Genexo AI',
  headline: 'Backend, frontend, deployment, and monitoring across multi-service platforms.',
  bio: 'Contract Software Developer at Genexo AI and 3rd-year Software Engineering student at SLIIT (3.92 GPA). I own features from design to production, ship upstream fixes to WSO2 and Hyprland, and use agentic workflows with Claude Code and MCP to speed up delivery.',
  location: 'Colombo, Sri Lanka',
  timezone: 'UTC+5:30',
  domain: 'https://nasrulla.app',
  email: 'nasrullaunais@gmail.com',
  cvUrl: '/cv.pdf',
  photoUrl: '/media/profile/nasrulla.webp',
  links: {
    github: 'https://github.com/Nasrullaunais',
    linkedin: 'https://linkedin.com/in/nasrulla-unais',
    email: 'mailto:nasrullaunais@gmail.com',
  },
}

export const profileFacts: ProfileFact[] = [
  {
    value: '12 repos',
    label: 'CI/CD and infra',
    detail: 'Docker, Nginx, GitHub Actions at Genexo AI',
  },
  {
    value: '3.92 / 4.00',
    label: 'Cumulative GPA',
    detail: "Dean's List at SLIIT",
  },
  {
    value: '14+',
    label: 'Android releases',
    detail: 'Prayer Times LK, v5.4.0',
  },
  {
    value: '3',
    label: 'Merged upstream PRs',
    detail: 'WSO2 Ballerina Auth & Hyprland',
  },
]

export const experience: ExperienceItem[] = [
  {
    id: 'genexo-ai',
    company: 'Genexo AI',
    role: 'Contract Software Developer',
    period: 'Aug 2026 - Present',
    status: 'Current role',
    summary:
      'Working across backend services, React and Angular web apps, deployment pipelines, and platform monitoring on a multi-service product.',
    stack: [
      'Spring Boot',
      'React',
      'Angular',
      'TypeScript',
      'PostgreSQL',
      'RabbitMQ',
      'Docker',
      'Nginx',
      'LGTM Stack',
      'GitHub Actions',
    ],
    highlights: [
      {
        area: 'Asset-management system',
        summary:
          'Built from scratch with a Spring Boot backend and React frontend, including approval workflows and support for multiple customer organizations (multi-tenancy).',
        tags: ['Spring Boot', 'React', 'Multi-tenancy'],
      },
      {
        area: 'Background report generation',
        summary:
          'Built a report service from scratch for PDF, CSV, and XLSX exports, connected it to asset, project, and user-management systems, and added report pages in both Angular apps including Arabic.',
        tags: ['PDF / CSV / XLSX', 'Angular', 'Arabic RTL'],
      },
      {
        area: 'Platform monitoring (LGTM)',
        summary:
          'Added monitoring with Loki, Grafana, Tempo, and Mimir for logs, metrics, and request traces across all applications.',
        tags: ['Loki', 'Grafana', 'Tempo', 'Mimir'],
      },
      {
        area: 'Environments and CI/CD',
        summary:
          'Set up dev and production environments with Docker and Nginx, plus GitHub Actions CI/CD pipelines across 12 repositories.',
        tags: ['Docker', 'Nginx', '12 repos'],
      },
      {
        area: 'Project-management and admin apps',
        summary:
          'Improved both Angular web apps with a project analytics page, an approval center, role management, and clear error messages for failed requests.',
        tags: ['Angular', 'Analytics', 'Role management'],
      },
      {
        area: 'Cross-framework workflow diagram',
        summary:
          'Created a reusable TypeScript workflow diagram component that runs in both React and Angular.',
        tags: ['TypeScript', 'React', 'Angular'],
      },
    ],
  },
]

export const education: EducationItem[] = [
  {
    institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
    location: 'Malabe, Sri Lanka',
    program: 'BSc (Hons) in Information Technology, Specializing in Software Engineering',
    period: 'Expected 2027',
    highlights: [
      "3rd year, Cumulative GPA 3.92 / 4.00 (Dean's List, High Distinction)",
      'Coursework: Data Structures and Algorithms, Distributed Systems, DBMS, Object-Oriented Programming, Software Engineering',
    ],
  },
  {
    institution: 'Zahira College',
    location: 'Colombo, Sri Lanka',
    program: 'GCE Advanced Level, Physical Science Stream',
    period: 'Completed',
    highlights: ['Physics, Chemistry, and Combined Mathematics (3B)'],
  },
]
