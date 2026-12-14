import { profile } from '../data/profile';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects', icon: '▦' },
  { label: 'Desk', href: '#desk', icon: '◫' },
  { label: 'Toolkit', href: '#toolkit', icon: '◈' },
  { label: 'Stack', href: '#stack', icon: '▤' },
  { label: 'Contact', href: '#contact', icon: '⌘' },
  { label: 'GitHub', href: profile.githubUrl, icon: '↗', external: true },
];

export function Navbar() {
  return (
    <header className="relative z-40 mx-auto flex max-w-[1512px] items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
      {/* Left: Pixel-grid mark + lowercase wordmark */}
      <a href="#top" className="group inline-flex items-center gap-2.5 text-[#FBFBF8]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="transition-transform group-hover:scale-105"
        >
          <rect x="0" y="0" width="5" height="5" fill="#FBFBF8" />
          <rect x="7" y="0" width="5" height="5" fill="#72F5D8" />
          <rect x="0" y="7" width="5" height="5" fill="#ADACA6" />
          <rect x="7" y="7" width="5" height="5" fill="#FBFBF8" />
          <rect x="14" y="7" width="5" height="5" fill="#FFF06C" />
          <rect x="7" y="14" width="5" height="5" fill="#14A35C" />
          <rect x="14" y="14" width="5" height="5" fill="#FBFBF8" />
        </svg>
        <span className="font-display text-lg font-semibold tracking-tight lowercase">
          tejash
        </span>
      </a>

      {/* Desktop Links */}
      <nav className="hidden items-center gap-6 lg:flex">
        {NAV_LINKS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ADACA6] transition-colors hover:text-[#FFF06C]"
          >
            <span className="text-[11px] text-[#72F5D8]">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}
