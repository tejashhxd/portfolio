import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project, ProjectCategory } from '../types/portfolio';
import { TuiWindow } from './TuiWindow';

interface ProjectsToolkitProps {
  onInspect: (project: Project) => void;
}

const FILTERS: ('All' | ProjectCategory)[] = [
  'All',
  'Full-Stack',
  'Machine Learning',
  'Python & APIs',
];

export function ProjectsToolkit({ onInspect }: ProjectsToolkitProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.categories.includes(filter));
  }, [filter]);

  return (
    <section
      id="projects"
      className="overflow-x-clip border-b border-[#2A2A2E] bg-[#0A0A0C] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div id="toolkit" className="mx-auto max-w-[1452px]">
        {/* Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="dsk-kicker text-[#FFF06C]">The Toolkit · Projects</span>
            <h2 className="dsk-big mt-3 font-display text-[#FBFBF8]">
              Systems, shipped end-to-end.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`border px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? 'border-[#FFF06C] bg-[#1515BD] font-semibold text-[#FFF06C]'
                      : 'border-[#3A393D] bg-[#121215] text-[#ADACA6] hover:border-[#FBFBF8] hover:text-[#FBFBF8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Cobalt-Blue TUI Windows Grid */}
        <div className="mt-10 grid gap-6 sm:gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const repoSlug = project.githubUrl.replace('https://github.com/', '');
            return (
              <TuiWindow
                key={project.id}
                title={project.title}
                theme="cobalt"
                bodyClassName="flex flex-col justify-between p-4 sm:p-6"
              >
                <div className="min-w-0">
                  {/* Darker command bar inside Cobalt window */}
                  <div className="flex min-w-0 items-center justify-between gap-2 border border-white/25 bg-[#0E0E8A] px-3 py-2 font-mono text-[11px] text-[#72F5D8]">
                    <span className="min-w-0 truncate">$ git clone github.com/{repoSlug}</span>
                    {project.badge && (
                      <span className="shrink-0 bg-[#FFF06C] px-1.5 py-0.5 text-[10px] font-semibold text-[#0A0A0C]">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-base font-medium leading-snug text-[#FBFBF8]">
                    {project.tagline}
                  </p>

                  {/* 3 Monospace Bullet Highlights */}
                  <ul className="mt-4 space-y-2 font-mono text-xs text-[#FBFBF8]/90">
                    {project.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#72F5D8]">■</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Strip */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/25 bg-[#0E0E8A]/70 px-2 py-0.5 font-mono text-[10px] text-[#FBFBF8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Phosphor-Yellow Links */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-4 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => onInspect(project)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#FFF06C] hover:underline cursor-pointer"
                  >
                    <span>Inspect architecture</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex items-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#72F5D8] hover:underline"
                      >
                        <span>Live demo</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#FBFBF8] hover:text-[#FFF06C]"
                    >
                      <span>Source</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </TuiWindow>
            );
          })}
        </div>
      </div>
    </section>
  );
}
