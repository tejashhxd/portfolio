import { TuiWindow } from './TuiWindow';

interface CodeIdeSectionProps {
  onOpenLiveDemo: () => void;
}

export function CodeIdeSection({ onOpenLiveDemo }: CodeIdeSectionProps) {
  return (
    <section
      id="code"
      className="overflow-x-clip border-b border-[#2A2A2E] bg-[#0A0A0C] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1452px] items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy */}
        <div className="min-w-0 lg:col-span-5">
          <span className="dsk-kicker text-[#72F5D8]">Readable &amp; Extensible</span>
          <h2 className="dsk-big mt-3 font-display text-[#FBFBF8]">
            Add a project in thirty seconds.
          </h2>
          <p className="dsk-lede mt-5 text-[#ADACA6]">
            Every project, skill, and profile detail lives in a clean TypeScript data file under{' '}
            <code className="border border-[#3A393D] bg-[#141418] px-1.5 py-0.5 font-mono text-sm text-[#FFF06C]">
              src/data/
            </code>
            . No hardcoded markup—just append an object and the workspace, filters, and search
            index update automatically.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenLiveDemo}
              className="dsk-btn-shadow bg-[#14A35C] px-5 py-3 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#5EF097] cursor-pointer"
            >
              [ Test live search ]
            </button>
          </div>
        </div>

        {/* Right: Turbo-Pascal / DOS IDE Window */}
        <div className="min-w-0 lg:col-span-7">
          <TuiWindow
            title="src/data/projects.ts"
            theme="carbon"
            bodyClassName="p-0"
            statusItems={[
              { key: 'F1', label: 'Schema' },
              { key: 'F5', label: 'Live Search' },
              { key: 'Alt-X', label: 'Zero Boilerplate' },
            ]}
          >
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.65] text-[#FBFBF8]">
              <code>
                <span className="text-[#58575B]">1  </span>
                <span className="text-[#72F5D8]">import type</span> {'{ Project }'}{' '}
                <span className="text-[#72F5D8]">from</span>{' '}
                <span className="text-[#FFF06C]">&apos;../types/portfolio&apos;</span>;{'\n'}
                <span className="text-[#58575B]">2  </span>
                {'\n'}
                <span className="text-[#58575B]">3  </span>
                <span className="text-[#72F5D8]">export const</span> projects: Project[] = [{'\n'}
                <span className="text-[#58575B]">4  </span>
                {'  {\n'}
                <span className="text-[#58575B]">5  </span>
                {'    id: '}
                <span className="text-[#FFF06C]">&apos;fleetsignal&apos;</span>,{'\n'}
                <span className="text-[#58575B]">6  </span>
                {'    title: '}
                <span className="text-[#FFF06C]">&apos;FleetSignal&apos;</span>,{'\n'}
                <span className="text-[#58575B]">7  </span>
                {'    categories: ['}
                <span className="text-[#FFF06C]">&apos;Machine Learning&apos;</span>,{' '}
                <span className="text-[#FFF06C]">&apos;Full-Stack&apos;</span>],{'\n'}
                <span className="text-[#58575B]">8  </span>
                {'    techStack: ['}
                <span className="text-[#FFF06C]">&apos;React&apos;</span>,{' '}
                <span className="text-[#FFF06C]">&apos;Flask&apos;</span>,{' '}
                <span className="text-[#FFF06C]">&apos;scikit-learn&apos;</span>,{' '}
                <span className="text-[#FFF06C]">&apos;SciPy&apos;</span>],{'\n'}
                <span className="text-[#58575B]">9  </span>
                {'    githubUrl: '}
                <span className="text-[#FFF06C]">
                  &apos;https://github.com/tejashhxd/FleetSignal&apos;
                </span>
                ,{'\n'}
                <span className="text-[#58575B]">10 </span>
                {'  },\n'}
                <span className="text-[#58575B]">11 </span>
                {'  '}
                <span className="text-[#58575B]">// Append new projects here — UI updates automatically</span>
                {'\n'}
                <span className="text-[#58575B]">12 </span>
                {'];'}
              </code>
            </pre>
          </TuiWindow>
        </div>
      </div>
    </section>
  );
}
