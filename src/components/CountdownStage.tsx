import type { CSSProperties } from 'react';
import { FourPointStar } from './CollegeDoodles';

interface CountdownStageProps {
  count: number;
}

const SPARKS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const dist = i % 2 === 0 ? 136 : 100;
  return {
    id: i,
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist),
    size: i % 4 === 0 ? 13 : i % 2 === 0 ? 9 : 7,
    color: i % 3 === 0 ? '#FFF4D8' : i % 2 === 0 ? '#E5C890' : '#D4C2F8',
  };
});

export function CountdownStage({ count }: CountdownStageProps) {
  return (
    <section
      aria-live="assertive"
      aria-label={`Opening letter in ${count}`}
      className="animate-page-reveal flex min-h-screen w-full flex-col items-center justify-center px-4 text-center"
    >
      <div className="relative flex h-[290px] w-[290px] items-center justify-center sm:h-[340px] sm:w-[340px]">
        {/* Soft breathing golden halo behind numeral */}
        <div
          aria-hidden="true"
          className="animate-frame-halo pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(229,200,144,0.34)_0%,rgba(148,120,210,0.16)_48%,transparent_72%)] blur-2xl"
        />

        {/* Rotating celestial thin outer orbit */}
        <svg
          viewBox="0 0 240 240"
          aria-hidden="true"
          className="animate-orbit-slow pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <circle
            cx="120"
            cy="120"
            r="112"
            fill="none"
            stroke="#E5C890"
            strokeOpacity="0.24"
            strokeWidth="0.9"
            strokeDasharray="3 8"
          />
          <circle
            cx="120"
            cy="8"
            r="3"
            fill="#F6E0B4"
            className="drop-shadow-[0_0_8px_#F6E0B4]"
          />
          <circle
            cx="120"
            cy="232"
            r="2.4"
            fill="#B7D0F0"
            fillOpacity="0.85"
          />
        </svg>

        {/* Counter-rotating delicate violet orbit */}
        <svg
          viewBox="0 0 240 240"
          aria-hidden="true"
          className="animate-orbit-reverse pointer-events-none absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] overflow-visible"
        >
          <circle
            cx="120"
            cy="120"
            r="102"
            fill="none"
            stroke="#D4C2F8"
            strokeOpacity="0.2"
            strokeWidth="0.8"
            strokeDasharray="2 10"
          />
          <circle cx="222" cy="120" r="2.2" fill="#D4C2F8" />
          <circle cx="18" cy="120" r="2.2" fill="#E5C890" />
        </svg>

        {/* Continuous draining golden progress ring (r=90 -> circumference ~565.48) */}
        <svg
          viewBox="0 0 220 220"
          aria-hidden="true"
          className="pointer-events-none absolute h-[220px] w-[220px] -rotate-90 sm:h-[256px] sm:w-[256px]"
        >
          <circle
            cx="110"
            cy="110"
            r="90"
            fill="none"
            stroke="#E5C890"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <circle
            cx="110"
            cy="110"
            r="90"
            fill="none"
            stroke="url(#countdownGoldGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray="565.48"
            strokeDashoffset="0"
            className="animate-countdown-drain drop-shadow-[0_0_12px_rgba(235,196,126,0.7)]"
          />
          <defs>
            <linearGradient
              id="countdownGoldGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFF0CE" />
              <stop offset="50%" stopColor="#E5C890" />
              <stop offset="100%" stopColor="#C9A25E" />
            </linearGradient>
          </defs>
        </svg>

        {/* Per-beat expanding shockwave rings & star bursts keyed by count */}
        <div
          key={`fx-${count}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="animate-countdown-shockwave absolute h-40 w-40 rounded-full border border-[#F5DCAB]/75 sm:h-44 sm:w-44" />
          <span
            className="animate-countdown-shockwave absolute h-40 w-40 rounded-full border border-[#C9B8EE]/55 sm:h-44 sm:w-44"
            style={{ animationDelay: '90ms' }}
          />
          <div className="relative h-0 w-0">
            {SPARKS.map((s) => (
              <span
                key={s.id}
                className="animate-spark-burst absolute left-0 top-0"
                style={
                  {
                    '--burst-x': `${s.x}px`,
                    '--burst-y': `${s.y}px`,
                    color: s.color,
                  } as CSSProperties
                }
              >
                <FourPointStar style={{ width: s.size, height: s.size }} />
              </span>
            ))}
          </div>
        </div>

        {/* Crisp solid champagne-gold numeral (no gradient clip risk) */}
        <span
          key={`num-${count}`}
          className="animate-countdown-pop relative select-none font-serif text-[7.5rem] font-semibold leading-none text-[#FFF2D4] sm:text-[9.2rem]"
          style={{
            textShadow:
              '0 0 26px rgba(245, 206, 134, 0.72), 0 0 58px rgba(229, 200, 144, 0.35)',
          }}
        >
          {count}
        </span>
      </div>

      <p className="mt-6 text-[11px] font-medium tracking-[0.26em] text-[#E9D2A4] uppercase">
        Unfolding your note
      </p>
    </section>
  );
}
