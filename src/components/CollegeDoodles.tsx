import type { CSSProperties } from 'react';

export function FourPointStar({
  className = 'w-4 h-4',
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M12 1.5C12.35 7.4 16.6 11.65 22.5 12C16.6 12.35 12.35 16.6 12 22.5C11.65 16.6 7.4 12.35 1.5 12C7.4 11.65 11.65 7.4 12 1.5Z" />
    </svg>
  );
}

export function NotebookSketch({
  className = 'w-12 h-12',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="12" y="8" width="32" height="40" rx="3" />
      <line x1="8" y1="15" x2="15" y2="15" />
      <line x1="8" y1="22" x2="15" y2="22" />
      <line x1="8" y1="29" x2="15" y2="29" />
      <line x1="8" y1="36" x2="15" y2="36" />
      <line x1="8" y1="43" x2="15" y2="43" />
      <line x1="20" y1="19" x2="37" y2="19" opacity="0.7" />
      <line x1="20" y1="25" x2="37" y2="25" opacity="0.7" />
      <line x1="20" y1="31" x2="33" y2="31" opacity="0.7" />
      <line x1="20" y1="37" x2="29" y2="37" opacity="0.55" />
    </svg>
  );
}

export function PaperPlaneSketch({
  className = 'w-12 h-12',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M56 8L8 24L25 29L33 41L39 30L56 8Z" />
      <path d="M56 8L25 29" opacity="0.7" />
      <path d="M3 40C9 39 14 36 18 32" strokeDasharray="2.5 3.5" opacity="0.6" />
    </svg>
  );
}

export function CornerTape({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none h-7 w-24 bg-[#EFE5CF]/70 backdrop-blur-[1px] border border-[#DFD2B5]/60 shadow-[0_1px_4px_rgba(0,0,0,0.14)] ${className}`}
    />
  );
}
