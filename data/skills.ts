export interface SkillGroup {
  id: string
  title: string
  items: string[]
}

export const skillProjectMap: Record<string, string[]> = {
  Java: ['turftap', 'music-store'],
  Kotlin: ['prayer-times-lk'],
  Ballerina: ['study-room-booking'],
  TypeScript: ['turftap', 'linkLanka', 'prayer-times-gui', 'hospital-management'],
  JavaScript: ['music-store'],
  SQL: ['turftap', 'study-room-booking', 'linkLanka'],
  'Spring Boot': ['turftap', 'music-store'],
  'Node.js': ['linkLanka'],
  NestJS: ['linkLanka'],
  'React Native': ['linkLanka'],
  'Next.js': ['turftap'],
  'Jetpack Compose': ['prayer-times-lk'],
  WebSockets: ['study-room-booking', 'linkLanka'],
  PostgreSQL: ['turftap', 'linkLanka'],
  MySQL: ['study-room-booking'],
  'LLM Integration': ['linkLanka'],
  Docker: ['turftap', 'study-room-booking'],
  OpenLDAP: ['study-room-booking'],
  OpenTelemetry: ['study-room-booking'],
  'Linux (Arch/Debian)': ['prayer-times-gui'],
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Java', 'Kotlin', 'Ballerina', 'TypeScript', 'JavaScript', 'SQL', 'Bash'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    items: ['Spring Boot', 'Node.js', 'NestJS', 'React Native', 'Next.js', 'Jetpack Compose', 'WebSockets'],
  },
  {
    id: 'cloud',
    title: 'Cloud infrastructure',
    items: ['AWS S3', 'AWS EC2', 'AWS IAM', 'AWS SDK'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'MS SQL Server', 'Redis', 'Room (Android)'],
  },
  {
    id: 'ai-workflows',
    title: 'AI and agentic workflows',
    items: ['Model Context Protocol (MCP)', 'Claude Code', 'Agentic Workflows', 'LLM Integration'],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure and tooling',
    items: ['Docker', 'OpenLDAP', 'OpenTelemetry', 'Linux (Arch/Debian)', 'Git', 'GitHub Actions', 'Nginx'],
  },
]
