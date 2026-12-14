import { motion } from 'framer-motion';
import { Braces, Cpu, GitCommitHorizontal } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Data & ML Modeling',
    icon: Cpu,
    description:
      'Explore datasets in Jupyter, engineer domain features, benchmark classifiers or statistical tests (scikit-learn, SciPy), and serialize reproducible pipelines.',
    tags: ['EDA', 'Feature Scaling', 'TF-IDF / KNN', 'Statistical Testing'],
  },
  {
    step: '02',
    title: 'REST APIs & Persistence',
    icon: Braces,
    description:
      'Expose clean Flask or Node/Express endpoints with SQLAlchemy/MongoDB persistence, JWT HTTP-only cookie auth, and automated external data ingestion.',
    tags: ['Flask', 'Express', 'PostgreSQL', 'MongoDB', 'JWT Auth'],
  },
  {
    step: '03',
    title: 'Interactive Interfaces',
    icon: GitCommitHorizontal,
    description:
      'Build fast, responsive React + TypeScript frontends with thoughtful motion, clear visual hierarchy, and reliable Git/GitHub CI deployments.',
    tags: ['React + TS', 'Vite', 'Framer Motion', 'Git & GitHub'],
  },
];

export function EngineeringProcess() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
          Architecture Flow
        </span>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          How I Build &amp; Ship
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Every project follows a modular separation of concerns—making models, APIs, and UIs easy
          to evolve independently.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {PROCESS_STEPS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0d12]/80 p-6 transition-colors hover:border-indigo-400/35"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-indigo-400">{item.step}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.description}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/8 bg-black/40 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
