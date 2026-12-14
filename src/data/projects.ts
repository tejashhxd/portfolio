import type { Project } from '../types/portfolio';

/**
 * ============================================================================
 * HOW TO ADD A NEW PROJECT:
 * 1. Copy one of the objects inside the `projects` array below.
 * 2. Give it a unique `id` (e.g. 'my-new-project').
 * 3. Fill in `title`, `tagline`, `description`, `categories`, `techStack`, etc.
 * 4. Save the file — the grid, category filters, and detail modal update automatically!
 * ============================================================================
 */
export const projects: Project[] = [
  {
    id: 'fleetsignal',
    title: 'FleetSignal',
    tagline: 'Emerging automotive defect intelligence powered by statistical NLP & Bayesian scoring.',
    description:
      'Built as a concept proposal for the Maruti Suzuki Innovation Challenge (Nurture — IIM Calcutta Innovation Park). FleetSignal ingests unstructured complaint narratives, normalises multilingual symptoms via TF-IDF + character n-grams, and surfaces emerging fleet defects using exposure-adjusted statistical testing.',
    categories: ['Machine Learning', 'Python & APIs', 'Full-Stack'],
    badge: 'Innovation Challenge',
    accent: 'cyan',
    year: '2026',
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Python',
      'Flask',
      'SQLAlchemy',
      'scikit-learn',
      'SciPy',
      'SQLite',
    ],
    highlights: [
      'Multilingual symptom normaliser using TF-IDF & character n-gram matching against a controlled automotive vocabulary',
      "Statistical anomaly engine combining Fisher's exact test, exposure-adjusted rate lift, and temporal change-point detection",
      'Bayesian evidence scoring to rank emerging defect signals across production windows and component batches',
      'Interactive React + TypeScript dashboard for exploring cohort metadata and signal confidence',
    ],
    architecture: [
      { layer: 'Frontend UI', detail: 'React + TypeScript + Vite + Tailwind CSS' },
      { layer: 'REST API', detail: 'Python 3 + Flask + SQLAlchemy (SQLite)' },
      { layer: 'ML & Stats', detail: 'scikit-learn (TF-IDF) + scipy.stats (Bayesian & Fisher)' },
    ],
    metrics: [
      { label: 'Core Engine', value: 'Bayesian + Fisher' },
      { label: 'NLP Pipeline', value: 'TF-IDF Char N-Grams' },
      { label: 'Frontend', value: 'React + TS' },
    ],
    githubUrl: 'https://github.com/tejashhxd/FleetSignal',
    featured: true,
  },
  {
    id: 'cardia',
    title: 'Cardia',
    tagline: 'End-to-end heart health risk estimation serving a trained KNN classifier via Flask.',
    description:
      'Cardia is a responsive web application that takes validated user health measurements, preprocesses and scales them through a saved machine-learning pipeline, and returns real-time heart disease risk estimates. Built with a React + TypeScript frontend and a Flask inference API deployed together on Render.',
    categories: ['Machine Learning', 'Python & APIs', 'Full-Stack'],
    badge: 'Live App',
    accent: 'indigo',
    year: '2026',
    techStack: [
      'React',
      'TypeScript',
      'Python',
      'Flask',
      'scikit-learn',
      'Jupyter Notebook',
      'CSS',
      'Render',
    ],
    highlights: [
      'Trained and compared multiple classifiers in Jupyter Notebook before selecting a tuned K-Nearest Neighbors (KNN) model',
      'Persisted preprocessing scalers and model artifacts served directly by a stateless Flask prediction API',
      'Validated React + TypeScript measurement form with light and dark theme support',
      'Single-service production deployment serving both built static assets and inference routes on Render',
    ],
    architecture: [
      { layer: 'Client App', detail: 'Responsive React + TypeScript form with client validation' },
      { layer: 'Inference API', detail: 'Flask service loading serialized scaler & KNN model' },
      { layer: 'Training Lab', detail: 'Jupyter Notebook EDA, feature prep & classifier comparison' },
    ],
    metrics: [
      { label: 'Model', value: 'KNN Classifier' },
      { label: 'Serving', value: 'Flask REST API' },
      { label: 'Hosting', value: 'Render' },
    ],
    githubUrl: 'https://github.com/tejashhxd/heart_disease-prediction',
    liveUrl: 'https://cardia-faj4.onrender.com/',
    featured: true,
  },
  {
    id: 'krishishell',
    title: 'KrishiShell',
    tagline: 'Agricultural market recommendation platform optimizing net farmer realisation across mandis.',
    description:
      'KrishiShell helps farmers compare Maharashtra mandi markets by factoring in live crop prices, geocoded distance from the farmer location, transportation cost, and estimated net realisation—filtering out unprofitable markets and highlighting the optimal destination.',
    categories: ['Python & APIs', 'Full-Stack'],
    badge: 'Data Pipeline',
    accent: 'emerald',
    year: '2026',
    techStack: [
      'Python',
      'Flask',
      'Flask-SQLAlchemy',
      'PostgreSQL',
      'psycopg2',
      'data.gov.in API',
      'JavaScript',
      'HTML / CSS',
    ],
    highlights: [
      'Automated daily ingestion script fetching official market-price datasets from the Government of India Data API',
      'Net realisation engine weighing mandi spot price against geocoded distance and transport cost',
      'Dynamic crop catalog and market comparison powered by PostgreSQL and Flask-SQLAlchemy',
      'Clean separation of backend services, routes, models, and ingestion scripts',
    ],
    architecture: [
      { layer: 'Farmer UI', detail: 'Vanilla JS + HTML/CSS market comparison dashboard' },
      { layer: 'Backend API', detail: 'Flask + Flask-SQLAlchemy + Flask-CORS' },
      { layer: 'Data & ETL', detail: 'PostgreSQL + daily data.gov.in ingestion script' },
    ],
    metrics: [
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Data Source', value: 'data.gov.in API' },
      { label: 'Backend', value: 'Flask + SQLAlchemy' },
    ],
    githubUrl: 'https://github.com/tejashhxd/krishiShell',
    featured: true,
  },
  {
    id: 'preday',
    title: 'PreDay',
    tagline: 'Full-stack task management system with JWT auth, HTTP-only cookies, and PostgreSQL.',
    description:
      'PreDay evolved from a CRUD prototype into a decoupled full-stack task management platform. It pairs a React.js + React Router frontend on Netlify with a Flask + SQLAlchemy REST API and PostgreSQL database on Render, secured with JWT authentication via HTTP-only cookies.',
    categories: ['Full-Stack', 'Python & APIs'],
    badge: 'Live App',
    accent: 'amber',
    year: '2026',
    techStack: [
      'React.js',
      'JavaScript',
      'React Router',
      'Python',
      'Flask',
      'Flask-SQLAlchemy',
      'PostgreSQL',
      'JWT Auth',
      'Netlify',
      'Render',
    ],
    highlights: [
      'Secure JWT-based authentication stored in HTTP-only cookies with protected backend routes',
      'User-scoped task creation, management, and deletion backed by SQLAlchemy ORM & PostgreSQL',
      'Decoupled cloud architecture with React frontend on Netlify and Flask API + DB on Render',
      'Client-side navigation and state synchronization via React Router and Fetch API',
    ],
    architecture: [
      { layer: 'Frontend', detail: 'React.js + React Router deployed on Netlify' },
      { layer: 'Auth & API', detail: 'Flask REST API + JWT HTTP-only cookie sessions' },
      { layer: 'Persistence', detail: 'PostgreSQL + SQLAlchemy ORM on Render' },
    ],
    metrics: [
      { label: 'Auth', value: 'JWT + HTTP-Only' },
      { label: 'Frontend', value: 'Netlify' },
      { label: 'Backend & DB', value: 'Render + Postgres' },
    ],
    githubUrl: 'https://github.com/tejashhxd/preday',
    liveUrl: 'https://preday.netlify.app/',
    featured: true,
  },
];
