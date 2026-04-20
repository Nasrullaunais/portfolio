export interface SkillGroup {
  id: string
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Java', 'Kotlin', 'TypeScript', 'JavaScript', 'SQL', 'Bash'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    items: ['Spring Boot', 'Node.js', 'NestJS', 'React Native', 'Next.js', 'Jetpack Compose'],
  },
  {
    id: 'ai-workflows',
    title: 'AI & Workflows',
    items: ['Model Context Protocol (MCP)', 'Claude Code', 'Agentic Workflows', 'LLM Integration'],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    items: ['Docker', 'Linux (Arch/Debian)', 'Git', 'GitHub Actions', 'Nginx'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'MS SQL Server', 'Redis', 'Room (Android)'],
  },
]