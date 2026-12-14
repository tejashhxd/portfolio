import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Layers, X } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { getAccentStyle } from '../utils/accent';
import { GitHubIcon } from './icons/GitHubIcon';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0e14] p-6 shadow-2xl sm:p-8"
          >
            {(() => {
              const accent = getAccentStyle(project.accent);
              return (
                <>
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {project.badge && (
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
                          >
                            {project.badge}
                          </span>
                        )}
                        <span className="font-mono text-xs text-zinc-500">
                          {project.categories.join(' · ')}
                        </span>
                      </div>
                      <h2
                        id="modal-project-title"
                        className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl"
                      >
                        {project.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close project details"
                      className="rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-400 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">{project.description}</p>

                  {/* Architecture Breakdown */}
                  <div className="mt-6">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                      <Layers className="h-3.5 w-3.5 text-cyan-400" />
                      <span>System Architecture</span>
                    </div>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                      {project.architecture.map((node) => (
                        <div
                          key={node.layer}
                          className="rounded-xl border border-white/10 bg-black/40 p-3.5"
                        >
                          <div className={`font-mono text-[11px] font-semibold ${accent.text}`}>
                            {node.layer}
                          </div>
                          <div className="mt-1 text-xs leading-relaxed text-zinc-300">
                            {node.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Engineering Highlights */}
                  <div className="mt-6">
                    <div className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Key Engineering Highlights
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Full Tech Stack */}
                  <div className="mt-6">
                    <div className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Tech Stack
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${accent.pillBg}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Modal Footer Actions */}
                  <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Open Live Deployment</span>
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>View Repository</span>
                    </a>
                  </div>
                </>
              );
            })()}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
