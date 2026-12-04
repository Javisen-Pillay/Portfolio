export interface Experience {
  id: number
  company: string
  role: string
  location: string
  period: string
  description: string
  achievements: string[]
  technologies: string[]
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: 'Axis Fiduciary Ltd',
    role: 'Software Engineer Intern',
    location: 'Mauritius',
    period: 'May 2025 – August 2025',
    description:
      'Developed internal software solutions to improve business processes.',
    achievements: [
      'Built an employee onboarding and offboarding application.',
      'Implemented server-side validation and database operations.',
      'Developed automated PDF generation features.',
    ],
    technologies: [
      'Vue.js',
      'TypeScript',
      'JavaScript',
      'PHP',
      'MySQL',
    ],
  },
  {
    id: 2,
    company: 'University of Ottawa – OLBI',
    role: 'Full-Stack Developer',
    location: 'Canada',
    period: 'January 2024 – June 2025',
    description:
      'Contributed to the development of a mobile application encouraging linguistic risk-taking.',
    achievements: [
      'Developed interactive challenges and leaderboard features.',
      'Implemented user profiles, goals and progress tracking.',
      'Worked on frontend and backend application features.',
    ],
    technologies: [
      'Angular',
      'Ionic',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB',
    ],
  },
]
