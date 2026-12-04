export type ProjectCategory =
  | 'AI'
  | 'Full Stack'
  | 'Machine Learning'
  | 'Cloud & DevOps'

export interface Project {
  id: number
  title: string
  description: string
  details: string
  categories: ProjectCategory[]
  technologies: string[]
  features: string[]
  github?: string
  demo?: string
  image?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'TripPlanner',
    description:
      'A multi-agent AI application that generates personalized travel itineraries.',
    details:
      'An end-to-end AI application using specialized agents to research destinations, recommend activities, estimate budgets and generate personalized travel plans.',
    categories: ['AI', 'Full Stack', 'Cloud & DevOps'],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'LangGraph',
      'LangChain',
      'Qdrant',
      'PostgreSQL',
      'Docker',
      'MCP',
    ],
    features: [
      'Multi-agent AI orchestration',
      'Retrieval-augmented generation (RAG)',
      'MCP-based budget estimation',
      'Personalized itinerary generation',
      'Automated testing and CI/CD',
      'Cloud deployment',
    ],
    github: 'https://github.com/Javisen-Pillay/trip-planner',
    demo: 'https://trip-planner-aoj.pages.dev',
    featured: true,
  },
]
