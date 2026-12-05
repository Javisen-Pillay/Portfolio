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
      'An AI travel planning platform combining specialized agents, retrieval-augmented generation and external tools to research destinations, estimate budgets and generate personalized itineraries.',
    categories: ['AI', 'Full Stack', 'Cloud & DevOps'],
    technologies: [
      'Python',
      'TypeScript',
      'SQL',
      'React',
      'FastAPI',
      'Tailwind CSS',
      'Vite',
      'LangGraph',
      'LangChain',
      'Groq',
      'GPT-OSS',
      'MCP',
      'RAG',
      'Qdrant',
      'FastEmbed',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'JWT',
      'DeepEval',
      'Pytest',
      'Docker',
      'Nginx',
      'GitHub Actions',
      'Cloudflare Pages',
      'Render',
      'Neon',
    ],
    features: [
      'Multi-agent AI orchestration with LangGraph',
      'Retrieval-augmented generation using Qdrant',
      'MCP-based budget estimation',
      'LLM evaluation with DeepEval',
      'REST APIs and JWT authentication',
      'PostgreSQL database integration',
      'Automated testing and continuous integration',
      'Containerized cloud deployment',
    ],
    github: 'https://github.com/Javisen-Pillay/trip-planner',
    demo: 'https://trip-planner-aoj.pages.dev',
    featured: true,
  },
  {
    id: 2,
    title: 'Papertrail',
    description:
      'An intelligent document classification platform combining OCR, machine learning and transformer fine-tuning.',
    details:
      'An end-to-end machine learning application that extracts text from PDFs, images and scanned documents before classifying them using four independently trained models. Includes dataset versioning, experiment tracking, model evaluation and cloud deployment.',
    categories: [
      'AI',
      'Machine Learning',
      'Full Stack',
      'Cloud & DevOps',
    ],
    technologies: [
      'Python',
      'TypeScript',
      'SQL',
      'HTML',
      'SCSS',
      'Angular',
      'Angular Material',
      'ECharts',
      'FastAPI',
      'Scikit-learn',
      'PyTorch',
      'Hugging Face',
      'DistilBERT',
      'PEFT',
      'LoRA',
      'TF-IDF',
      'Pandas',
      'NumPy',
      'Optuna',
      'MLflow',
      'DVC',
      'Tesseract',
      'PyMuPDF',
      'Pillow',
      'PostgreSQL',
      'SQLAlchemy',
      'Pytest',
      'Vitest',
      'Docker',
      'Nginx',
      'GitHub Actions',
      'Cloudflare Pages',
      'Render',
    ],
    features: [
      'OCR-based extraction from PDFs and images',
      'Four independently trained classification models',
      'DistilBERT fine-tuning with LoRA',
      '10,000-document synthetic dataset across 150 templates',
      '99.76% optimized model accuracy on held-out synthetic data',
      'Hyperparameter optimization with Optuna',
      'Experiment tracking with MLflow',
      'Dataset versioning with DVC',
      'Interactive model comparison and document analytics',
      '67 backend and frontend automated tests',
      'Containerized cloud deployment',
    ],
    github: 'https://github.com/Javisen-Pillay/-Papertrail',
    demo: 'https://papertrail-8jt.pages.dev',
    featured: true,
  },
]
