import { useEffect, useMemo, useState, type CSSProperties } from 'react';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  delay: string;
  duration: string;
  color: string;
  depth: 1 | 2;
}

interface BokehSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  color: string;
  delay: string;
  duration: string;
}

interface EmberSpec {
  id: number;
  left: string;
  bottom: string;
  size: number;
  drift: string;
  delay: string;
  duration: string;
}

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function AmbientStarfield() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 14;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setParallax({ x: nx, y: ny });
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  const { stars, bokehs, embers } = useMemo(() => {
    const rand = seededRandom(20270101);
    const palette = ['#F5F2EB', '#EED3A1', '#A8C7E8', '#D7C7F5'];

    const generatedStars: StarSpec[] = Array.from({ length: 110 }, (_, i) => ({
      id: i,
      left: `${(rand() * 100).toFixed(2)}%`,
      top: `${(rand() * 100).toFixed(2)}%`,
      size: Number((rand() * 2.3 + 0.9).toFixed(1)),
      opacity: Number((rand() * 0.72 + 0.2).toFixed(2)),
      delay: `${(rand() * 6).toFixed(2)}s`,
      duration: `${(rand() * 3.8 + 2.8).toFixed(2)}s`,
      color: palette[Math.floor(rand() * palette.length)],
      depth: i % 2 === 0 ? 1 : 2,
    }));

    const generatedBokeh: BokehSpec[] = [
      { id: 1, left: '10%', top: '24%', size: 22, color: 'rgba(128,176,224,0.22)', delay: '0s', duration: '9.5s' },
      { id: 2, left: '20%', top: '66%', size: 15, color: 'rgba(232,198,136,0.26)', delay: '1.5s', duration: '11.5s' },
      { id: 3, left: '34%', top: '14%', size: 12, color: 'rgba(162,195,232,0.22)', delay: '2.2s', duration: '10s' },
      { id: 4, left: '66%', top: '20%', size: 18, color: 'rgba(182,162,232,0.2)', delay: '0.8s', duration: '12.5s' },
      { id: 5, left: '78%', top: '68%', size: 24, color: 'rgba(232,198,136,0.2)', delay: '1.1s', duration: '10.5s' },
      { id: 6, left: '88%', top: '34%', size: 16, color: 'rgba(130,185,220,0.22)', delay: '2.7s', duration: '11.5s' },
      { id: 7, left: '14%', top: '84%', size: 14, color: 'rgba(232,198,136,0.25)', delay: '0.4s', duration: '9.5s' },
      { id: 8, left: '49%', top: '88%', size: 16, color: 'rgba(160,188,230,0.2)', delay: '1.9s', duration: '12.5s' },
      { id: 9, left: '92%', top: '76%', size: 12, color: 'rgba(235,205,152,0.26)', delay: '3.1s', duration: '8.5s' },
      { id: 10, left: '6%', top: '48%', size: 14, color: 'rgba(155,190,235,0.22)', delay: '1.2s', duration: '11s' },
      { id: 11, left: '56%', top: '12%', size: 13, color: 'rgba(235,205,152,0.22)', delay: '2.4s', duration: '10.2s' },
      { id: 12, left: '40%', top: '76%', size: 12, color: 'rgba(182,162,232,0.22)', delay: '0.9s', duration: '13s' },
    ];

    const generatedEmbers: EmberSpec[] = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: `${(rand() * 94 + 3).toFixed(1)}%`,
      bottom: `${(rand() * 25).toFixed(1)}%`,
      size: Number((rand() * 3 + 1.8).toFixed(1)),
      drift: `${((rand() - 0.5) * 44).toFixed(0)}px`,
      delay: `${(rand() * 7).toFixed(2)}s`,
      duration: `${(rand() * 4 + 6.5).toFixed(2)}s`,
    }));

    return { stars: generatedStars, bokehs: generatedBokeh, embers: generatedEmbers };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Deep midnight blue-navy twilight base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,#182940_0%,#0B1323_48%,#040812_100%)]" />

      {/* Breathing aurora nebula layers */}
      <div
        className="animate-aurora absolute -inset-[10%] bg-[radial-gradient(circle_at_24%_28%,rgba(66,108,154,0.24)_0%,transparent_44%),radial-gradient(circle_at_76%_24%,rgba(92,66,148,0.22)_0%,transparent_42%)]"
      />
      <div
        className="animate-aurora absolute -inset-[10%] bg-[radial-gradient(circle_at_52%_82%,rgba(218,172,104,0.12)_0%,transparent_44%),radial-gradient(circle_at_84%_74%,rgba(52,110,148,0.16)_0%,transparent_38%)]"
        style={{ animationDelay: '-7s', animationDuration: '17s' }}
      />

      {/* Parallax twinkling star field — layer 1 */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
        }}
      >
        {stars
          .filter((s) => s.depth === 1)
          .map((star) => (
            <span
              key={star.id}
              className="animate-twinkle absolute rounded-full"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: star.color,
                opacity: star.opacity,
                animationDelay: star.delay,
                animationDuration: star.duration,
                boxShadow:
                  star.size > 2.1 ? `0 0 9px ${star.color}` : undefined,
              }}
            />
          ))}
      </div>

      {/* Parallax twinkling star field — layer 2 */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        }}
      >
        {stars
          .filter((s) => s.depth === 2)
          .map((star) => (
            <span
              key={star.id}
              className="animate-twinkle absolute rounded-full"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: star.color,
                opacity: star.opacity,
                animationDelay: star.delay,
                animationDuration: star.duration,
                boxShadow:
                  star.size > 2.1 ? `0 0 10px ${star.color}` : undefined,
              }}
            />
          ))}
      </div>

      {/* Periodic diagonal shooting stars */}
      <div
        className="animate-shooting-star absolute right-[10%] top-[14%] h-[2px] w-[140px] rounded-full bg-gradient-to-r from-[#FFF5DE] via-[#E5C890]/80 to-transparent shadow-[0_0_12px_rgba(245,222,168,0.85)]"
        style={{ animationDelay: '1.2s', animationDuration: '9.5s' }}
      />
      <div
        className="animate-shooting-star absolute right-[28%] top-[6%] h-[1.5px] w-[110px] rounded-full bg-gradient-to-r from-[#EBF4FF] via-[#A9CCF0]/70 to-transparent shadow-[0_0_10px_rgba(186,216,250,0.75)]"
        style={{ animationDelay: '5.4s', animationDuration: '11s' }}
      />
      <div
        className="animate-shooting-star absolute left-[48%] top-[22%] h-[1.5px] w-[96px] rounded-full bg-gradient-to-r from-[#FFF3D8] via-[#E5C890]/60 to-transparent"
        style={{ animationDelay: '8.2s', animationDuration: '12.5s' }}
      />

      {/* Rising subtle golden stardust embers */}
      {embers.map((ember) => (
        <span
          key={ember.id}
          className="animate-ember absolute rounded-full bg-[#F5DCAB] shadow-[0_0_8px_rgba(245,220,171,0.75)]"
          style={
            {
              left: ember.left,
              bottom: ember.bottom,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              '--ember-drift': ember.drift,
              animationDelay: ember.delay,
              animationDuration: ember.duration,
            } as CSSProperties
          }
        />
      ))}

      {/* Soft luminous floating bokeh orbs */}
      {bokehs.map((orb) => (
        <span
          key={orb.id}
          className="animate-bokeh-drift absolute rounded-full blur-[1px]"
          style={{
            left: orb.left,
            top: orb.top,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 72%)`,
            animationDelay: orb.delay,
            animationDuration: orb.duration,
          }}
        />
      ))}

      {/* Crisp four-point diamond glints */}
      <span
        className="animate-twinkle absolute left-[22%] top-[42%] h-2 w-2 rotate-45 bg-[#F5F2EB]/70 shadow-[0_0_10px_#F5F2EB]"
        style={{ animationDuration: '5.2s', animationDelay: '0.8s' }}
      />
      <span
        className="animate-twinkle absolute right-[17%] top-[52%] h-2 w-2 rotate-45 bg-[#EED3A1]/85 shadow-[0_0_12px_#EED3A1]"
        style={{ animationDuration: '4.6s', animationDelay: '2.1s' }}
      />
      <span
        className="animate-twinkle absolute left-[72%] top-[16%] h-1.5 w-1.5 rotate-45 bg-[#F5F2EB]/80 shadow-[0_0_8px_#F5F2EB]"
        style={{ animationDuration: '5.8s', animationDelay: '1.4s' }}
      />
      <span
        className="animate-twinkle absolute left-[11%] top-[28%] h-2 w-2 rotate-45 bg-[#D4C2F8]/80 shadow-[0_0_10px_#D4C2F8]"
        style={{ animationDuration: '4.1s', animationDelay: '0.5s' }}
      />
      <span
        className="animate-twinkle absolute right-[12%] top-[78%] h-2 w-2 rotate-45 bg-[#F5DCAB]/80 shadow-[0_0_10px_#F5DCAB]"
        style={{ animationDuration: '4.9s', animationDelay: '1.7s' }}
      />

      {/* Delicate New Year celestial firework blossoms in the upper night sky */}
      {[
        { left: '14%', top: '16%', color: '#F5DCAB', delay: '0.4s', dur: '7.6s', size: 120 },
        { left: '84%', top: '20%', color: '#D4C2F8', delay: '2.8s', dur: '8.4s', size: 132 },
        { left: '72%', top: '11%', color: '#A8D0F5', delay: '5.2s', dur: '9s', size: 108 },
      ].map((fw, idx) => (
        <div
          key={idx}
          className="animate-firework-bloom absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: fw.left,
            top: fw.top,
            width: fw.size,
            height: fw.size,
            animationDelay: fw.delay,
            animationDuration: fw.dur,
          }}
        >
          <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible">
            {Array.from({ length: 12 }, (_, ray) => {
              const angle = (ray / 12) * Math.PI * 2;
              const x1 = 60 + Math.cos(angle) * 14;
              const y1 = 60 + Math.sin(angle) * 14;
              const x2 = 60 + Math.cos(angle) * (ray % 2 === 0 ? 50 : 38);
              const y2 = 60 + Math.sin(angle) * (ray % 2 === 0 ? 50 : 38);
              return (
                <g key={ray}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={fw.color}
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <circle cx={x2} cy={y2} r={ray % 2 === 0 ? 2.1 : 1.5} fill={fw.color} />
                </g>
              );
            })}
          </svg>
        </div>
      ))}
    </div>
  );
}
