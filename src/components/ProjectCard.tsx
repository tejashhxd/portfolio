import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { getAccentStyle } from '../utils/accent';
import { GitHubIcon } from './icons/GitHubIcon';

interface ProjectCardProps {
  project: Project;
  index: number;
  onInspect: (project: Project) => void;
}

export function ProjectCard({ project, index, onInspect }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const accent = getAccentStyle(project.accent);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.article
      layout
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d12]/90 p-6 transition-colors duration-300 ${accent.borderHover}`}
    >
      {/* Interactive cursor-following spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.06), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        {/* Top Row: Badge + Year */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
            {project.badge ? (
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
              >
                {project.badge}
              </span>
            ) : (
              <span className="font-mono text-xs text-zinc-500">{project.categories[0]}</span>
            )}
          </div>
          <span className="font-mono text-xs text-zinc-500">{project.year}</span>
        </div>

        {/* Title & Tagline */}
        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-cyan-200">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>

        {/* Key Metrics Strip (if present) */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/8 bg-black/40 p-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <div className="truncate font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {metric.label}
                </div>
                <div className="mt-0.5 truncate text-xs font-medium text-zinc-200">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 && (
            <span className="rounded-md border border-white/8 bg-white/4 px-2 py-1 font-mono text-[11px] text-zinc-500">
              +{project.techStack.length - 6}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/8 pt-4">
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-cyan-300 cursor-pointer"
        >
          <Layers className="h-3.5 w-3.5 text-cyan-400" />
          <span>Inspect Architecture</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open live demo for ${project.title}`}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live</span>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
