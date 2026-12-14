import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '../data/projects';
import type { Project, ProjectCategory } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

const FILTER_OPTIONS: ('All' | ProjectCategory)[] = [
  'All',
  'Full-Stack',
  'Machine Learning',
  'Python & APIs',
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Selected Work
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Engineered Systems &amp; Products
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Production web apps, statistical ML engines, and Flask REST APIs. Click any project to
            inspect its system architecture.
          </p>
        </div>

        {/* Animated Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0b0d12] p-1">
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-white/15 bg-white/10"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Responsive Grid */}
      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onInspect={setSelectedProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Architecture Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
