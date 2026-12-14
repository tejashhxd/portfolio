import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { GitHubIcon } from './icons/GitHubIcon';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard is unavailable
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-6 pt-12 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0e1118] via-[#0a0c11] to-[#080a0e] p-8 sm:p-12"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-[90px]" />

        <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Let&apos;s Collaborate
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Building something ambitious?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              I&apos;m open to Software Engineering, Full-Stack (MERN / Flask), and Applied ML
              opportunities. Reach out directly or explore my repositories on GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300 cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>Copy Email</span>
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                  >
                    <Check className="h-4 w-4 text-emerald-700" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                  >
                    <Copy className="h-3.5 w-3.5 opacity-60" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Bottom Legal / Handle Bar */}
      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-6 text-xs text-zinc-500 sm:flex-row">
        <div className="font-mono">
          © {CURRENT_YEAR} {profile.name} ({profile.handle})
        </div>
        <div className="flex items-center gap-5">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-200"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
