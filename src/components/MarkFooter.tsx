import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';
import { TuiWindow } from './TuiWindow';

const CURRENT_YEAR = new Date().getFullYear();

export function MarkFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="overflow-x-clip bg-[#0A0A0C] px-4 pt-14 pb-12 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
      <div className="mx-auto max-w-[1452px]">
        {/* 3-Column TUI Action Band (Stone Grey / Cobalt Blue / Carbon) */}
        <div className="mb-20">
          <span className="dsk-kicker text-[#FFF06C]">Get in touch</span>
          <h2 className="dsk-big mt-3 font-display text-[#FBFBF8]">
            Let&apos;s build something real.
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {/* 1. Stone Grey */}
            <TuiWindow title="Direct Contact" theme="desk" bodyClassName="flex h-full flex-col justify-between p-6">
              <div>
                <div className="font-display text-3xl font-semibold text-[#0A0A0C]">Email</div>
                <p className="mt-2 font-mono text-xs text-[#414145]">
                  Open to Software Engineering, MERN Full-Stack, and Applied ML roles.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="dsk-btn-shadow mt-6 w-full bg-[#14A35C] px-4 py-3 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#5EF097] cursor-pointer"
              >
                {copied ? '[ Copied to clipboard ✓ ]' : '[ Copy email address ]'}
              </button>
            </TuiWindow>

            {/* 2. Cobalt Blue */}
            <TuiWindow title="Repositories" theme="cobalt" bodyClassName="flex h-full flex-col justify-between p-6">
              <div>
                <div className="font-display text-3xl font-semibold text-[#FFF06C]">GitHub</div>
                <p className="mt-2 font-mono text-xs text-[#FBFBF8]">
                  Inspect FleetSignal, Cardia, KrishiShell, and PreDay source code.
                </p>
              </div>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="dsk-btn-shadow mt-6 block w-full bg-[#14A35C] px-4 py-3 text-center font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#5EF097]"
              >
                [ Open @{profile.handle} ]
              </a>
            </TuiWindow>

            {/* 3. Carbon — Resume */}
            <TuiWindow title="RESUME.PDF" theme="carbon" bodyClassName="flex h-full flex-col justify-between p-6">
              <div>
                <div className="font-display text-3xl font-semibold text-[#FBFBF8]">Resume</div>
                <p className="mt-2 font-mono text-xs text-[#ADACA6]">
                  Full-Stack (MERN), Python &amp; Flask APIs, and Machine Learning experience.
                </p>
              </div>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="dsk-btn-shadow mt-6 inline-flex w-full items-center justify-center gap-1.5 bg-[#14A35C] px-4 py-3 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#5EF097]"
              >
                <span>[ View Resume ]</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </TuiWindow>

            {/* 4. Live Deployments (optional) */}
            {/* <TuiWindow title="Live Deployments" theme="carbon" bodyClassName="flex h-full flex-col justify-between p-6">
              <div>
                <div className="font-display text-3xl font-semibold text-[#FBFBF8]">Production</div>
                <p className="mt-2 font-mono text-xs text-[#ADACA6]">
                  Try Cardia (Render ML API) and PreDay (Netlify + Postgres) live.
                </p>
              </div>
              <a
                href="https://cardia-faj4.onrender.com/"
                target="_blank"
                rel="noreferrer"
                className="dsk-btn-shadow mt-6 inline-flex w-full items-center justify-center gap-1.5 bg-[#14A35C] px-4 py-3 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#5EF097]"
              >
                <span>[ Launch Cardia ]</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </TuiWindow> */}
          </div>
        </div>

        {/* MarkBand Lockup */}
        <div className="border-y border-[#2A2A2E] py-16 text-center">
          <div className="inline-flex items-center gap-4">
            <svg width="40" height="40" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="0" y="0" width="5" height="5" fill="#FBFBF8" />
              <rect x="7" y="0" width="5" height="5" fill="#72F5D8" />
              <rect x="0" y="7" width="5" height="5" fill="#ADACA6" />
              <rect x="7" y="7" width="5" height="5" fill="#FBFBF8" />
              <rect x="14" y="7" width="5" height="5" fill="#FFF06C" />
              <rect x="7" y="14" width="5" height="5" fill="#14A35C" />
              <rect x="14" y="14" width="5" height="5" fill="#FBFBF8" />
            </svg>
            <span className="font-display text-4xl font-semibold tracking-tight text-[#FBFBF8] sm:text-6xl">
              {profile.name}
            </span>
          </div>
        </div>

        {/* 4-Column Footer */}
        <div className="grid gap-8 py-12 font-mono text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 text-[#72F5D8]">Navigation</div>
            <ul className="space-y-2 text-[#ADACA6]">
              <li><a href="#top" className="hover:text-[#FFF06C]">Overview</a></li>
              <li><a href="#desk" className="hover:text-[#FFF06C]">Interactive Desk</a></li>
              <li><a href="#projects" className="hover:text-[#FFF06C]">Projects</a></li>
              <li><a href="#stack" className="hover:text-[#FFF06C]">Capabilities</a></li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-[#72F5D8]">Featured Repos</div>
            <ul className="space-y-2 text-[#ADACA6]">
              <li><a href="https://github.com/tejashhxd/FleetSignal" target="_blank" rel="noreferrer" className="hover:text-[#FFF06C]">FleetSignal</a></li>
              <li><a href="https://github.com/tejashhxd/heart_disease-prediction" target="_blank" rel="noreferrer" className="hover:text-[#FFF06C]">Cardia ML</a></li>
              <li><a href="https://github.com/tejashhxd/krishiShell" target="_blank" rel="noreferrer" className="hover:text-[#FFF06C]">KrishiShell</a></li>
              <li><a href="https://github.com/tejashhxd/preday" target="_blank" rel="noreferrer" className="hover:text-[#FFF06C]">PreDay</a></li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-[#72F5D8]">Core Stack</div>
            <ul className="space-y-2 text-[#ADACA6]">
              <li>MERN (Mongo, Express, React, Node)</li>
              <li>Python 3 · Flask · SQLAlchemy</li>
              <li>scikit-learn · SciPy · Jupyter</li>
              <li>PostgreSQL · Git &amp; GitHub</li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-[#72F5D8]">Connect</div>
            <ul className="space-y-2 text-[#ADACA6]">
              <li><a href={profile.githubUrl} target="_blank" rel="noreferrer" className="hover:text-[#FFF06C]">GitHub (@{profile.handle})</a></li>
              <li><a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-[#FFF06C]">LinkedIn</a></li>
              <li><button type="button" onClick={handleCopy} className="hover:text-[#FFF06C] cursor-pointer">{profile.email}</button></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#2A2A2E] pt-6 font-mono text-[11px] text-[#58575B] sm:flex-row">
          <span>
            © {CURRENT_YEAR} {profile.name} · Built with React, TypeScript &amp; Vite
          </span>
          <span>{profile.location} · {profile.availability}</span>
        </div>
      </div>
    </footer>
  );
}
