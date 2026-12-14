import type { SkillGroup } from '../types/portfolio';

/**
 * Technical expertise organized by domain.
 * Add a new skill by appending to any `skills` array, or add a new group.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack (MERN & Modern Web)',
    subtitle: 'End-to-end web applications with responsive, type-safe interfaces and scalable backends.',
    accent: 'cyan',
    skills: [
      { name: 'React & TypeScript', context: 'Component architecture, hooks, state & Vite' },
      { name: 'Node.js & Express.js', context: 'RESTful services, middleware & auth' },
      { name: 'MongoDB', context: 'NoSQL schema design & aggregation pipelines' },
      { name: 'Tailwind CSS', context: 'Design systems & responsive UI engineering' },
      { name: 'React Router', context: 'Client-side routing & protected views' },
      { name: 'HTML5 / CSS3 / JS', context: 'Semantic markup & vanilla DOM performance' },
    ],
  },
  {
    id: 'python-api',
    title: 'Python & Flask REST APIs',
    subtitle: 'Clean, modular backend services, ORM modeling, and external data ingestion.',
    accent: 'emerald',
    skills: [
      { name: 'Python 3', context: 'Backend services, scripting & data pipelines' },
      { name: 'Flask', context: 'REST APIs, blueprints, CORS & model serving' },
      { name: 'SQLAlchemy ORM', context: 'Relational modeling & query optimization' },
      { name: 'PostgreSQL', context: 'Production relational storage & psycopg2' },
      { name: 'JWT & HTTP-Only Cookies', context: 'Stateless auth & secure session flows' },
      { name: 'External API Ingestion', context: 'Automated ETL scripts (e.g., data.gov.in)' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning & Statistical Modeling',
    subtitle: 'From exploratory notebooks and feature engineering to live inference endpoints.',
    accent: 'indigo',
    skills: [
      { name: 'scikit-learn', context: 'Classification, TF-IDF, char n-grams & scaling' },
      { name: 'SciPy & Statistical Tests', context: "Fisher's exact test, Bayesian scoring & change-points" },
      { name: 'Jupyter Notebooks', context: 'EDA, model selection & validation workflows' },
      { name: 'NLP & Normalisation', context: 'Multilingual symptom parsing & controlled vocab' },
      { name: 'Model Serving', context: 'Persisted artifacts served via Flask endpoints' },
    ],
  },
  {
    id: 'tooling',
    title: 'Engineering & Deployment',
    subtitle: 'Version control, cloud hosting, and clean software architecture.',
    accent: 'amber',
    skills: [
      { name: 'Git & GitHub', context: 'Branching, PR workflows & repo management' },
      { name: 'Render & Netlify', context: 'Full-stack cloud deployment & PostgreSQL hosting' },
      { name: 'SQLite', context: 'Lightweight embedded persistence for prototypes' },
      { name: 'REST Architecture', context: 'Contract design, validation & error handling' },
    ],
  },
];
