import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project } from '../types/portfolio';
import { TuiWindow } from './TuiWindow';

interface DeskShowcaseProps {
  onSelectProject: (project: Project) => void;
}

const ASK_PROMPTS = [
  {
    q: 'Which project uses Bayesian scoring?',
    matchId: 'fleetsignal',
    answer:
      'FleetSignal combines TF-IDF char n-gram symptom normalisation with Fisher exact tests and Bayesian evidence scoring in Python + SciPy.',
  },
  {
    q: 'Show me live deployed web apps',
    matchId: 'cardia',
    answer:
      'Cardia (Heart Health Estimate) is live on Render, and PreDay (JWT Task Manager) is live on Netlify + Render PostgreSQL.',
  },
  {
    q: 'How do you build Python REST APIs?',
    matchId: 'krishishell',
    answer:
      'With Flask, Flask-SQLAlchemy, PostgreSQL/SQLite, JWT HTTP-only cookies (PreDay), and automated ETL scripts (KrishiShell).',
  },
];

const SKILLS_LIST = [
  'React + TypeScript',
  'Node.js + Express',
  'MongoDB (MERN)',
  'Python 3 + Flask',
  'SQLAlchemy ORM',
  'PostgreSQL',
  'scikit-learn',
  'SciPy Stats',
  'Jupyter Notebooks',
  'JWT HTTP-Only',
  'Tailwind CSS',
  'Git & GitHub',
];

export function DeskShowcase({ onSelectProject }: DeskShowcaseProps) {
  const [mode, setMode] = useState<'search' | 'ask'>('search');
  const [query, setQuery] = useState('');
  const [selectedAskIdx, setSelectedAskIdx] = useState(0);
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setCanDrag(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q)) ||
        p.categories.some((c) => c.toLowerCase().includes(q)),
    );
  }, [query]);

  const currentAsk = ASK_PROMPTS[selectedAskIdx];

  return (
    <section
      id="desk"
      className="dsk-desk overflow-x-clip border-b border-[#2A2A2E] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[1452px]">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="dsk-kicker text-[#72F5D8]">Interactive Workspace</span>
            <h2 className="dsk-big mt-3 font-display text-[#FBFBF8]">
              Drag the windows. Search the stack.
            </h2>
          </div>
          <span className="hidden font-mono text-xs text-[#ADACA6] lg:inline">
            [ tip: drag any window by its title bar ]
          </span>
        </div>

        {/* Multi-Window Desktop Canvas */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start">
          {/* Window 1: Search or Ask (Carbon, 7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <TuiWindow
              title="Search or ask"
              theme="carbon"
              draggable={canDrag}
              bodyClassName="p-4 sm:p-5"
            >
              {/* Search / Ask Segmented Toggle + Input */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2A2E] pb-4">
                <div className="inline-flex border border-[#58575B] bg-[#141418] p-0.5 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => setMode('search')}
                    className={`px-3 py-1 transition-colors cursor-pointer ${
                      mode === 'search'
                        ? 'bg-[#FBFBF8] font-semibold text-[#0A0A0C]'
                        : 'text-[#ADACA6] hover:text-[#FBFBF8]'
                    }`}
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('ask')}
                    className={`px-3 py-1 transition-colors cursor-pointer ${
                      mode === 'ask'
                        ? 'bg-[#1515BD] font-semibold text-[#FFF06C]'
                        : 'text-[#ADACA6] hover:text-[#FBFBF8]'
                    }`}
                  >
                    Ask
                  </button>
                </div>

                <span className="font-mono text-[11px] text-[#72F5D8]">
                  {filtered.length} / {projects.length} indexed
                </span>
              </div>

              {mode === 'search' ? (
                <div className="mt-4 space-y-4">
                  <div className="flex items-center gap-2 border border-[#58575B] bg-[#141418] px-3 py-2">
                    <Search className="h-3.5 w-3.5 text-[#72F5D8]" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Try: flask, ml, react, postgres, bayesian..."
                      className="w-full bg-transparent font-mono text-xs text-[#FBFBF8] placeholder-[#58575B] focus:outline-none"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        className="font-mono text-[11px] text-[#ADACA6] hover:text-[#FFF06C] cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {filtered.map((project) => (
                      <div
                        key={project.id}
                        className="flex flex-col justify-between gap-3 border border-[#2A2A2E] bg-[#121215] p-3.5 transition-colors hover:border-[#72F5D8] sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-base font-semibold text-[#FBFBF8]">
                              {project.title}
                            </span>
                            {project.badge && (
                              <span className="border border-[#72F5D8]/40 px-1.5 py-0.5 font-mono text-[10px] text-[#72F5D8]">
                                {project.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 truncate font-mono text-[11px] text-[#ADACA6]">
                            {project.techStack.slice(0, 5).join(' · ')}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 border border-[#14A35C] px-2.5 py-1 font-mono text-[11px] text-[#72F5D8] hover:bg-[#14A35C] hover:text-[#0A0A0C]"
                            >
                              <span>Live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-1 bg-[#ADACA6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0A0A0C] hover:bg-[#FFF06C] cursor-pointer"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {ASK_PROMPTS.map((item, idx) => (
                      <button
                        key={item.q}
                        type="button"
                        onClick={() => setSelectedAskIdx(idx)}
                        className={`border px-2.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                          selectedAskIdx === idx
                            ? 'border-[#FFF06C] bg-[#1515BD] text-[#FFF06C]'
                            : 'border-[#3A393D] bg-[#141418] text-[#ADACA6] hover:border-[#FBFBF8]'
                        }`}
                      >
                        {item.q}
                      </button>
                    ))}
                  </div>

                  <div className="border border-[#58575B] bg-[#121215] p-4 font-mono text-xs leading-relaxed text-[#FBFBF8]">
                    <div className="mb-1 text-[10px] uppercase tracking-wider text-[#72F5D8]">
                      Index Answer
                    </div>
                    {currentAsk.answer}
                  </div>
                </div>
              )}
            </TuiWindow>
          </div>

          {/* Right Column: Cobalt Window + Stone-Grey SKILLS.TXT */}
          <div className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-5">
            {/* Window 2: Cobalt Blue "What I build" */}
            <TuiWindow title="What I build" theme="cobalt" draggable={canDrag} bodyClassName="p-4 sm:p-5">
              <div className="space-y-3 font-mono text-xs leading-relaxed">
                <p className="text-[#FFF06C] font-semibold">
                  &gt; Full-stack apps &amp; statistical ML systems.
                </p>
                <p className="text-[#FBFBF8]">
                  From MERN web interfaces to Python/Flask REST APIs and scikit-learn inference
                  endpoints—engineered cleanly from schema to UI.
                </p>
                <div className="border-t border-white/25 pt-3 text-[#72F5D8]">
                  <span>✓ Git &amp; GitHub workflows</span>
                  <span className="mx-2">·</span>
                  <span>✓ Render &amp; Netlify</span>
                </div>
              </div>
            </TuiWindow>

            {/* Window 3: Stone-Grey SKILLS.TXT */}
            <TuiWindow title="SKILLS.TXT" theme="desk" draggable={canDrag} bodyClassName="p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-x-4 gap-y-1.5 font-mono text-xs sm:grid-cols-2">
                {SKILLS_LIST.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 text-[#0A0A0C]">
                    <span className="text-[#1515BD]">■</span>
                    <span className="truncate font-medium">{skill}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-[#0A0A0C]/20 pt-3 font-mono text-xs">
                <a
                  href="#stack"
                  className="inline-flex items-center gap-1 font-semibold text-[#1515BD] hover:underline"
                >
                  <span>All capabilities</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </TuiWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
