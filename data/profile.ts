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

export const profile = {
  name: 'Nasrulla Unais',
  role: 'Software Engineering Undergraduate',
  headline: 'Full-stack web systems, Android apps, and AI workflows built for daily use.',
  bio: 'Software Engineering student at SLIIT with a 3.92 GPA. I build multi-tenant backends in Spring Boot and Ballerina, ship upstream fixes to WSO2 and Linux open-source projects, and maintain an Android app with 14+ releases.',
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
    value: '14+',
    label: 'Android releases',
    detail: 'Prayer Times LK, v5.4.0',
  },
  {
    value: '3.92 / 4.00',
    label: 'Cumulative GPA',
    detail: "Dean's List at SLIIT",
  },
  {
    value: '7',
    label: 'Projects shipped',
    detail: 'Backend, mobile, desktop, AI',
  },
  {
    value: '3',
    label: 'Merged upstream PRs',
    detail: 'WSO2 Ballerina Auth & Hyprland',
  },
]

export const education: EducationItem[] = [
  {
    institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
    location: 'Malabe, Sri Lanka',
    program: 'BSc (Hons) in Information Technology, Software Engineering',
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
