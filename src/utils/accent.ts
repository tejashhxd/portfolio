import type { Project } from '../types/portfolio';

export interface AccentStyle {
  badge: string;
  dot: string;
  glow: string;
  borderHover: string;
  text: string;
  pillBg: string;
}

const ACCENT_MAP: Record<Project['accent'], AccentStyle> = {
  cyan: {
    badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    dot: 'bg-cyan-400',
    glow: 'from-cyan-500/15 via-cyan-500/5 to-transparent',
    borderHover: 'hover:border-cyan-500/40',
    text: 'text-cyan-400',
    pillBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  },
  emerald: {
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
    glow: 'from-emerald-500/15 via-emerald-500/5 to-transparent',
    borderHover: 'hover:border-emerald-500/40',
    text: 'text-emerald-400',
    pillBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  },
  indigo: {
    badge: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
    dot: 'bg-indigo-400',
    glow: 'from-indigo-500/15 via-indigo-500/5 to-transparent',
    borderHover: 'hover:border-indigo-500/40',
    text: 'text-indigo-400',
    pillBg: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
  },
  amber: {
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
    glow: 'from-amber-500/15 via-amber-500/5 to-transparent',
    borderHover: 'hover:border-amber-500/40',
    text: 'text-amber-400',
    pillBg: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  },
};

export function getAccentStyle(accent: Project['accent']): AccentStyle {
  return ACCENT_MAP[accent];
}
