const STACK_PILLARS = [
  {
    title: 'MERN Full-Stack',
    detail: 'MongoDB, Express.js, React, and Node.js with TypeScript and Tailwind CSS.',
  },
  {
    title: 'Python & Flask APIs',
    detail: 'Modular REST endpoints, Flask-SQLAlchemy ORM, CORS, and external data ETL.',
  },
  {
    title: 'Machine Learning',
    detail: 'Jupyter EDA, scikit-learn classifiers (KNN), TF-IDF & character n-gram NLP.',
  },
  {
    title: 'Statistical Inference',
    detail: "SciPy Fisher's exact tests, Bayesian evidence scoring, and change-point detection.",
  },
  {
    title: 'Relational & NoSQL',
    detail: 'PostgreSQL (psycopg2), SQLite for fast prototypes, and MongoDB schemas.',
  },
  {
    title: 'Auth & Security',
    detail: 'JWT authentication stored in HTTP-only cookies with protected backend routes.',
  },
  {
    title: 'Git & GitHub',
    detail: 'Clean branching, pull-request workflows, and maintainable repository structure.',
  },
  {
    title: 'Cloud Deployment',
    detail: 'Decoupled production hosting across Netlify (frontend) and Render (Flask + DB).',
  },
];

export function StackGrid() {
  return (
    <section
      id="stack"
      className="border-b border-[#2A2A2E] bg-[#0A0A0C] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1452px]">
        <div className="max-w-2xl">
          <span className="dsk-kicker text-[#72F5D8]">Capabilities</span>
          <h2 className="dsk-big mt-3 font-display text-[#FBFBF8]">
            Full-stack engineering, backed by data.
          </h2>
        </div>

        {/* 4x2 Left-Bordered Grid (indx.co grid8 pattern) */}
        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_PILLARS.map((item) => (
            <div key={item.title} className="border-l border-[#3A393D] pl-5">
              <h3 className="font-mono text-sm font-semibold text-[#FBFBF8]">{item.title}</h3>
              <p className="mt-2 font-mono text-xs leading-relaxed text-[#ADACA6]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
