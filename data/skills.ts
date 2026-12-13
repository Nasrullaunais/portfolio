export interface SkillGroup {
  id: string
  title: string
  items: string[]
}

export const skillProjectMap: Record<string, string[]> = {
  Java: ['turftap', 'music-store'],
  Kotlin: ['prayer-times-lk'],
  Ballerina: ['study-room-booking'],
  TypeScript: ['turftap', 'carelanka', 'linkLanka', 'prayer-times-gui', 'hospital-management'],
  JavaScript: ['music-store'],
  SQL: ['turftap', 'carelanka', 'study-room-booking', 'linkLanka'],
  'Spring Boot': ['turftap', 'music-store'],
  React: ['carelanka', 'music-store'],
  'Next.js': ['turftap'],
  NestJS: ['linkLanka'],
  'Node.js': ['linkLanka'],
  'React Native': ['linkLanka'],
  'Jetpack Compose': ['prayer-times-lk'],
  '.NET 8': ['carelanka'],
  Flutter: ['carelanka'],
  WebSockets: ['study-room-booking', 'linkLanka'],
  PostgreSQL: ['turftap', 'carelanka', 'linkLanka'],
  MySQL: ['study-room-booking'],
  'LLM Integration': ['carelanka', 'linkLanka'],
  Docker: ['turftap', 'carelanka', 'study-room-booking'],
  OpenLDAP: ['study-room-booking'],
  OpenTelemetry: ['study-room-booking'],
  Linux: ['prayer-times-gui'],
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Java', 'Kotlin', 'TypeScript', 'JavaScript', 'SQL', 'Bash', 'Ballerina'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    items: [
      'Spring Boot',
      'Angular',
      'React',
      'Next.js',
      'NestJS',
      'Node.js',
      'React Native',
      'Jetpack Compose',
      '.NET 8',
      'Flutter',
    ],
  },
  {
    id: 'devops-monitoring',
    title: 'DevOps and monitoring',
    items: [
      'Docker',
      'GitHub Actions (CI/CD)',
      'Nginx',
      'Grafana',
      'Loki',
      'Tempo',
      'Mimir',
      'Linux',
      'Git',
    ],
  },
  {
    id: 'databases',
    title: 'Databases and messaging',
    items: [
      'PostgreSQL',
      'MongoDB',
      'MS SQL Server',
      'MySQL',
      'Redis',
      'RabbitMQ',
      'Liquibase',
      'Room (Android)',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud and protocols',
    items: ['AWS S3', 'AWS EC2', 'AWS IAM', 'OpenLDAP', 'OpenTelemetry', 'WebSockets'],
  },
  {
    id: 'ai-workflows',
    title: 'AI and agentic workflows',
    items: ['Model Context Protocol (MCP)', 'Claude Code', 'Agentic Workflows', 'LLM Integration'],
  },
]
