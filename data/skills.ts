export interface SkillGroup {
  id: string
  title: string
  /** First N items are treated as "primary" — marked with a lime dot in the UI. */
  primaryCount?: number
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    primaryCount: 2,
    items: ['Java', 'Kotlin', 'TypeScript', 'JavaScript', 'SQL', 'Bash'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    primaryCount: 2,
    items: ['Spring Boot', 'Node.js', 'NestJS', 'React Native', 'Next.js', 'Jetpack Compose'],
  },
  {
    id: 'ai-workflows',
    title: 'AI · Agentic',
    primaryCount: 2,
    items: ['Model Context Protocol', 'Claude Code', 'Agentic Workflows', 'LLM Integration'],
  },
  {
    id: 'infra',
    title: 'Infrastructure',
    primaryCount: 2,
    items: ['Docker', 'Linux (Arch/Debian)', 'Git', 'GitHub Actions', 'Nginx'],
  },
  {
    id: 'databases',
    title: 'Databases',
    primaryCount: 2,
    items: ['PostgreSQL', 'MongoDB', 'MS SQL Server', 'Redis', 'Room (Android)'],
  },
]
