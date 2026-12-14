/**
 * Core TypeScript interfaces for the portfolio.
 * Keeping types centralized makes adding new projects, skills, or sections
 * type-safe and effortless.
 */

export type ProjectCategory = 'Full-Stack' | 'Machine Learning' | 'Python & APIs';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  /** Unique slug identifier (used for React keys & shared layout animations) */
  id: string;
  /** Display title of the project */
  title: string;
  /** Concise one-line hook shown on cards and headers */
  tagline: string;
  /** Detailed summary shown inside the interactive inspection modal */
  description: string;
  /** Primary categories for interactive filtering */
  categories: ProjectCategory[];
  /** Highlighted badge (e.g., "Innovation Challenge", "Live Production") */
  badge?: string;
  /** Accent color theme for subtle card glow & indicators */
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
  /** Year or timeframe */
  year: string;
  /** Tech stack tags displayed on the card and modal */
  techStack: string[];
  /** Key architectural & engineering highlights */
  highlights: string[];
  /** System architecture flow (e.g. Frontend -> API -> ML/DB) */
  architecture: {
    layer: string;
    detail: string;
  }[];
  /** Optional quick stats/metrics */
  metrics?: ProjectMetric[];
  /** GitHub repository URL */
  githubUrl: string;
  /** Optional live deployment URL */
  liveUrl?: string;
  /** Set true to feature prominently */
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
  skills: {
    name: string;
    context: string;
  }[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  headline: string;
  subheadline: string;
  availability: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  socials: SocialLink[];
  telemetryStats: {
    label: string;
    value: string;
  }[];
}
