import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export type TuiTheme = 'carbon' | 'cobalt' | 'desk';

interface TuiWindowProps {
  title: string;
  theme?: TuiTheme;
  draggable?: boolean;
  shadow?: boolean;
  onClose?: () => void;
  closeRed?: boolean;
  className?: string;
  bodyClassName?: string;
  statusItems?: { key: string; label: string }[];
  children: ReactNode;
}

const THEME_CLASS: Record<TuiTheme, string> = {
  carbon: 'dsk-t-carbon',
  cobalt: 'dsk-t-cobalt',
  desk: 'dsk-t-desk',
};

const TITLE_BG: Record<TuiTheme, string> = {
  carbon: 'bg-[#0A0A0C] text-[#FBFBF8]',
  cobalt: 'bg-[#1515BD] text-[#FFF06C]',
  desk: 'bg-[#ADACA6] text-[#0A0A0C]',
};

/**
 * Reusable indx.co-style TUI window with double-line borders,
 * centered title pill, optional checkerboard drop shadow, and optional drag.
 */
export function TuiWindow({
  title,
  theme = 'carbon',
  draggable = false,
  shadow = true,
  onClose,
  closeRed = false,
  className = '',
  bodyClassName = 'p-5',
  statusItems,
  children,
}: TuiWindowProps) {
  const Wrapper = draggable ? motion.div : 'div';
  const dragProps = draggable
    ? {
        drag: true,
        dragMomentum: false,
        whileDrag: { zIndex: 40, scale: 1.01 },
      }
    : {};

  return (
    <Wrapper
      {...dragProps}
      className={`dsk-win flex flex-col min-w-0 ${THEME_CLASS[theme]} ${shadow ? 'dsk-win-shadow' : ''} ${className}`}
    >
      {/* Top Title Bar */}
      <div
        className={`relative flex shrink-0 items-center justify-between gap-2 border-b border-current/25 px-3 py-1.5 font-mono text-[12px] leading-4 ${
          draggable ? 'cursor-grab active:cursor-grabbing select-none' : ''
        }`}
      >
        <div className="flex shrink-0 items-center gap-2">
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className={`inline-flex h-4 w-4 items-center justify-center border border-current/40 text-[10px] leading-none transition-colors cursor-pointer ${
                closeRed
                  ? 'bg-[#C2261C] text-[#FBFBF8] hover:bg-[#FF4238]'
                  : 'bg-[#14A35C] text-[#0A0A0C] hover:bg-[#5EF097]'
              }`}
            >
              ■
            </button>
          ) : (
            <span
              className={`inline-flex h-3.5 w-3.5 items-center justify-center text-[9px] leading-none ${
                theme === 'desk'
                  ? 'bg-[#14A35C] text-[#0A0A0C]'
                  : 'border border-current/50 text-[#72F5D8]'
              }`}
            >
              ■
            </span>
          )}
        </div>

        <span
          className={`max-w-[68%] truncate px-2 font-mono text-[12px] font-medium tracking-tight ${TITLE_BG[theme]}`}
        >
          {title}
        </span>

        <span className="shrink-0 font-mono text-[10px] opacity-50">
          {draggable ? '::' : '──'}
        </span>
      </div>

      {/* Window Body */}
      <div className={`flex-1 min-w-0 ${bodyClassName}`}>{children}</div>

      {/* Optional DOS / Turbo-Pascal Bottom Status Bar */}
      {statusItems && statusItems.length > 0 && (
        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/20 bg-[#ADACA6] px-3 py-1 font-mono text-[12px] leading-[22px] text-[#0A0A0C]">
          {statusItems.map((item) => (
            <span key={item.key} className="inline-flex items-center gap-1.5">
              <span className="font-semibold text-[#C2261C]">{item.key}</span>
              <span>{item.label}</span>
            </span>
          ))}
        </div>
      )}
    </Wrapper>
  );
}
