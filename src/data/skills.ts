export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages & Web',
    skills: [
      'Python',
      'Java',
      'JavaScript',
      'TypeScript',
      'C++',
      'PHP',
      'SQL',
      'HTML',
      'CSS',
      'SCSS',
    ],
  },
  {
    title: 'AI & Machine Learning',
    skills: [
      'LangChain',
      'LangGraph',
      'RAG',
      'MCP',
      'PyTorch',
      'Scikit-learn',
      'Hugging Face',
      'LoRA',
      'Pandas',
      'NumPy',
      'Tesseract OCR',
    ],
  },
  {
    title: 'Full-Stack Development',
    skills: [
      'React',
      'Angular',
      'Vue.js',
      'Ionic',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'FastAPI',
      'Flask',
      'Spring Boot',
      'REST APIs',
    ],
  },
  {
    title: 'Databases & Storage',
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Qdrant',
      'Neon',
      'Prisma',
      'Mongoose',
      'SQLAlchemy',
      'Alembic',
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      'AWS',
      'Azure',
      'Docker',
      'Kubernetes',
      'Terraform',
      'GitHub Actions',
      'Azure DevOps',
      'Nginx',
      'Cloudflare',
      'Render',
    ],
  },
  {
    title: 'MLOps & Testing',
    skills: [
      'MLflow',
      'DVC',
      'Optuna',
      'DeepEval',
      'Pytest',
      'Vitest',
      'Jest',
      'JUnit',
      'Mockito',
      'Git',
      'Postman',
    ],
  },
]
