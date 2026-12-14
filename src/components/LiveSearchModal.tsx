import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project } from '../types/portfolio';
import { TuiWindow } from './TuiWindow';

interface LiveSearchModalProps {
  isOpen: boolean;
  initialProject: Project | null;
  onClose: () => void;
}

export function LiveSearchModal({ isOpen, initialProject, onClose }: LiveSearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(initialProject?.id ?? projects[0].id);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query]);

  const activeProject =
    results.find((p) => p.id === selectedId) ?? results[0] ?? projects[0];

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Live project search and architecture inspector"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs md:p-8"
    >
      <div className="w-full max-w-5xl">
        <TuiWindow
          title="Projects: search or inspect"
          theme="carbon"
          closeRed
          onClose={onClose}
          bodyClassName="p-0"
          statusItems={[
            { key: 'Esc', label: 'Close' },
            { key: 'Type', label: 'Filter stack' },
            { key: 'Enter', label: 'Inspect' },
          ]}
        >
          {/* Search Bar */}
          <div className="flex flex-wrap items-center gap-3 border-b border-[#2A2A2E] bg-[#121215] px-5 py-3">
            <Search className="h-4 w-4 text-[#72F5D8]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects by name, tech (Flask, React, scikit-learn, PostgreSQL)..."
              className="min-w-[200px] flex-1 bg-transparent font-mono text-xs text-[#FBFBF8] placeholder-[#58575B] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="border border-[#58575B] px-2.5 py-1 font-mono text-[11px] text-[#ADACA6] hover:border-[#FBFBF8] hover:text-[#FBFBF8] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Split Body: Left Results List / Right Inspector */}
          <div className="grid max-h-[72vh] overflow-y-auto md:grid-cols-12">
            {/* Left List */}
            <div className="min-w-0 border-b border-[#2A2A2E] md:col-span-5 md:border-r md:border-b-0">
              {results.length === 0 ? (
                <div className="p-6 font-mono text-xs text-[#ADACA6]">
                  No projects match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                results.map((p) => {
                  const isActive = p.id === activeProject.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={`w-full border-b border-[#2A2A2E] px-5 py-4 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#1515BD] text-[#FBFBF8]'
                          : 'bg-[#0A0A0C] text-[#ADACA6] hover:bg-[#141418]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-base font-semibold ${
                            isActive ? 'text-[#FFF06C]' : 'text-[#FBFBF8]'
                          }`}
                        >
                          {p.title}
                        </span>
                        <span className="font-mono text-[10px] text-[#72F5D8]">{p.year}</span>
                      </div>
                      <div className="mt-1 line-clamp-2 font-mono text-[11px] opacity-85">
                        {p.tagline}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Right Architecture Details */}
            <div className="min-w-0 space-y-5 p-4 sm:p-6 md:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] text-[#72F5D8]">
                    {activeProject.categories.join(' · ')}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#FFF06C]">
                    {activeProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#14A35C] px-3 py-1.5 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#5EF097]"
                    >
                      <span>Live app</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#FBFBF8] px-3 py-1.5 font-mono text-xs text-[#FBFBF8] hover:bg-[#FBFBF8] hover:text-[#0A0A0C]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#ADACA6]">{activeProject.description}</p>

              {/* Architecture Layers */}
              <div>
                <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#72F5D8]">
                  System Architecture
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {activeProject.architecture.map((layer) => (
                    <div
                      key={layer.layer}
                      className="border border-[#3A393D] bg-[#121215] p-3"
                    >
                      <div className="font-mono text-[11px] font-semibold text-[#FFF06C]">
                        {layer.layer}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-[#FBFBF8]">
                        {layer.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div>
                <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#72F5D8]">
                  Engineering Highlights
                </div>
                <ul className="space-y-1.5 font-mono text-xs text-[#FBFBF8]">
                  {activeProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-[#14A35C]">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#3A393D] bg-[#141418] px-2 py-0.5 font-mono text-[11px] text-[#ADACA6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </TuiWindow>
      </div>
    </div>
  );
}
