import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skillGroups } from '../data/skills';
import { getAccentStyle } from '../utils/accent';

export function TechStack() {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');

  const visibleGroups =
    activeGroupId === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeGroupId);

  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Capabilities
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Technical Stack &amp; Expertise
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Full-stack JavaScript/TypeScript, Python REST services, and statistical machine learning
            shipped to production.
          </p>
        </div>

        {/* Domain Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0b0d12] p-1">
          <button
            type="button"
            onClick={() => setActiveGroupId('all')}
            className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              activeGroupId === 'all' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {activeGroupId === 'all' && (
              <motion.span
                layoutId="stack-filter-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-lg border border-white/15 bg-white/10"
              />
            )}
            <span className="relative z-10">All Domains</span>
          </button>

          {skillGroups.map((group) => {
            const isActive = activeGroupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroupId(group.id)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-white/15 bg-white/10"
                  />
                )}
                <span className="relative z-10">{group.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group) => {
            const accent = getAccentStyle(group.accent);
            return (
              <motion.div
                layout
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-white/10 bg-[#0b0d12]/80 p-6"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                  <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{group.subtitle}</p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {group.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -2 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      className="rounded-xl border border-white/8 bg-black/40 p-3 transition-colors hover:border-white/20"
                    >
                      <div className="text-xs font-semibold text-zinc-100">{skill.name}</div>
                      <div className="mt-1 text-[11px] leading-snug text-zinc-500">
                        {skill.context}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
