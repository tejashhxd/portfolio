import { useState } from 'react';
import { ArrowDown, ChevronDown, ExternalLink, Pause, Play } from 'lucide-react';
import { profile } from '../data/profile';
import { ParticleSphere } from './ParticleSphere';
import { TuiWindow } from './TuiWindow';

interface HeroProps {
  onOpenLiveDemo: () => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

const TICKER_ITEMS = [
  'MERN Full-Stack',
  'Python 3 + Flask',
  'REST APIs',
  'scikit-learn',
  'SciPy Statistics',
  'PostgreSQL',
  'MongoDB',
  'Git & GitHub',
];

export function Hero({ onOpenLiveDemo, motionPaused, onToggleMotion }: HeroProps) {
  const [quickMenuOpen, setQuickMenuOpen] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-hidden border-b border-[#2A2A2E]"
    >
      {/* Floating Stone-Grey News Window (top-right, desktop) */}
      <div className="mx-auto w-full max-w-[1512px] px-6 pt-2 md:px-8">
        <div className="hidden justify-end md:flex">
          <TuiWindow
            title="tejash.news"
            theme="desk"
            bodyClassName="px-4 py-2.5"
            className="w-64"
          >
            <div className="font-mono text-xs">
              <div className="text-[#414145]">Latest release:</div>
              <a
                href="#projects"
                className="mt-0.5 inline-block font-semibold text-[#0A0A0C] underline decoration-[#1515BD] underline-offset-4 hover:text-[#1515BD]"
              >
                FleetSignal + Cardia v2.6
              </a>
            </div>
          </TuiWindow>
        </div>
      </div>

      {/* Center: Particle Sphere + Giant Headline + CTAs */}
      <div className="relative mx-auto flex w-full max-w-[1452px] flex-col items-center px-6 py-6 text-center">
        {/* Flanked Sphere Row */}
        <div className="flex w-full items-center justify-center gap-6">
          <div className="hidden flex-1 items-center justify-end gap-3 font-mono text-xs text-[#ADACA6] lg:flex">
            <span className="inline-block h-2 w-2 bg-[#72F5D8]" />
            <span>MERN &amp; Flask Systems</span>
            <span className="flex-1 border-b border-dotted border-[#58575B]" />
          </div>

          <ParticleSphere motionPaused={motionPaused} />

          <div className="hidden flex-1 items-center justify-start gap-3 font-mono text-xs text-[#ADACA6] lg:flex">
            <span className="flex-1 border-b border-dotted border-[#58575B]" />
            <span>ML &amp; Statistical Pipelines</span>
            <span className="inline-block h-2 w-2 bg-[#FFF06C]" />
          </div>
        </div>

        {/* Giant Headline overlapping lower arc */}
        <h1 className="dsk-giant relative z-10 -mt-5 font-display text-[#FBFBF8] sm:-mt-10">
          Build. Train. Ship.
        </h1>

        <p className="dsk-lede mt-4 max-w-[34em] text-[#ADACA6] sm:mt-5">
          I&apos;m <span className="text-[#FBFBF8]">{profile.name}</span> — Software Engineer
          building full-stack MERN applications, Python &amp; Flask REST APIs, and production
          Machine Learning pipelines.
        </p>

        {/* 3 Signature Hero CTAs */}
        <div className="relative z-20 mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
          {/* 1. Stone-grey hard-shadowed primary button */}
          <a
            href="#projects"
            className="dsk-btn-shadow inline-flex items-center gap-2 border border-[#0A0A0C] bg-[#ADACA6] px-4 py-2.5 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#FBFBF8] sm:px-5 sm:py-3"
          >
            <span>Explore projects</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>

          {/* 2. Outline button with Stone-Grey TUI popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setQuickMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-[#58575B] bg-[#0A0A0C] px-4 py-2.5 font-mono text-xs text-[#FBFBF8] transition-colors hover:border-[#FBFBF8] sm:px-5 sm:py-3 cursor-pointer"
            >
              <span>Quick stack</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {quickMenuOpen && (
              <div className="dsk-win dsk-t-desk dsk-win-shadow absolute left-1/2 top-12 z-30 w-60 max-w-[calc(100vw-2rem)] -translate-x-1/2 p-2 text-left sm:left-0 sm:top-13 sm:translate-x-0">
                <a
                  href="#desk"
                  onClick={() => setQuickMenuOpen(false)}
                  className="block px-3 py-2 font-mono text-xs font-medium hover:bg-[#1515BD] hover:text-[#FFF06C]"
                >
                  Interactive Project Desk
                </a>
                <a
                  href="#toolkit"
                  onClick={() => setQuickMenuOpen(false)}
                  className="block px-3 py-2 font-mono text-xs font-medium hover:bg-[#1515BD] hover:text-[#FFF06C]"
                >
                  4 Featured Repositories
                </a>
                <a
                  href="#code"
                  onClick={() => setQuickMenuOpen(false)}
                  className="block px-3 py-2 font-mono text-xs font-medium hover:bg-[#1515BD] hover:text-[#FFF06C]"
                >
                  Extensible Data Schema
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setQuickMenuOpen(false)}
                  className="flex items-center justify-between border-t border-[#0A0A0C]/20 px-3 py-2 font-mono text-xs font-semibold hover:bg-[#1515BD] hover:text-[#FFF06C]"
                >
                  <span>GitHub (@{profile.handle})</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </div>

          {/* 3. Animated rotating gradient border button */}
          <button
            type="button"
            onClick={onOpenLiveDemo}
            className="dsk-live-btn inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-semibold text-[#FBFBF8] transition-colors hover:text-[#FFF06C] sm:px-5 sm:py-3 cursor-pointer"
          >
            <span className="h-2 w-2 bg-[#14A35C]" />
            <span>Open live search</span>
          </button>
        </div>

        {/* Mobile-only compact News Window */}
        <div className="mt-8 w-full max-w-xs text-left md:hidden">
          <TuiWindow title="tejash.news" theme="desk" bodyClassName="px-4 py-2.5">
            <div className="font-mono text-xs">
              <span className="text-[#414145]">Latest: </span>
              <a
                href="#projects"
                className="font-semibold text-[#0A0A0C] underline decoration-[#1515BD] underline-offset-4"
              >
                FleetSignal + Cardia v2.6
              </a>
            </div>
          </TuiWindow>
        </div>
      </div>

      {/* Bottom Monospace Ticker + Pause Motion Toggle */}
      <div className="relative border-t border-[#2A2A2E] bg-[#0A0A0C] px-6 py-3 md:px-8">
        <div className="mx-auto flex max-w-[1512px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={onToggleMotion}
            className="inline-flex items-center gap-1.5 border border-[#3A393D] bg-[#141418] px-2.5 py-1 font-mono text-[11px] text-[#ADACA6] transition-colors hover:border-[#FBFBF8] hover:text-[#FBFBF8] cursor-pointer"
          >
            {motionPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span>{motionPaused ? 'Play motion' : 'Pause motion'}</span>
          </button>

          <div className="hidden flex-wrap items-center justify-end gap-x-6 gap-y-1 font-mono text-[12px] text-[#ADACA6] lg:flex">
            {TICKER_ITEMS.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <span className="text-[#58575B]">·</span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
