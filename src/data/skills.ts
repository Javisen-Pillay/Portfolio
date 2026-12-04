export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      'Python',
      'Java',
      'JavaScript',
      'TypeScript',
      'C++',
      'PHP',
      'SQL',
    ],
  },
  {
    title: 'Artificial Intelligence',
    skills: [
      'LangChain',
      'LangGraph',
      'RAG',
      'LLMs',
      'MCP',
      'Qdrant',
      'DeepEval',
    ],
  },
  {
    title: 'Frontend Development',
    skills: [
      'React',
      'Angular',
      'Vue.js',
      'Ionic',
      'HTML',
      'CSS',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Backend Development',
    skills: [
      'Node.js',
      'Express',
      'FastAPI',
      'Flask',
      'Spring Boot',
      'REST APIs',
    ],
  },
  {
    title: 'Databases',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Prisma',
      'Mongoose',
      'SQLAlchemy',
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'Azure',
      'AWS',
      'Kubernetes',
      'Terraform',
      'Azure DevOps',
    ],
  },
  {
    title: 'Testing & Development Tools',
    skills: [
      'Git',
      'GitHub',
      'Jest',
      'JUnit',
      'Mockito',
      'Pytest',
      'Postman',
      'Agile',
    ],
  },
]
