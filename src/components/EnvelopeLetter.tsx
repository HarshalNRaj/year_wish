import { useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowLeft, Lock, Mail, MailOpen } from 'lucide-react';
import type { FriendProfile } from '../data/profiles';
import {
  CornerTape,
  FourPointStar,
  NotebookSketch,
  PaperPlaneSketch,
} from './CollegeDoodles';

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
}

const BURST_PARTICLES: BurstParticle[] = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const distance = i % 2 === 0 ? 115 + (i % 3) * 26 : 82 + (i % 4) * 18;
  return {
    id: i,
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance),
    size: i % 3 === 0 ? 12 : i % 2 === 0 ? 8 : 6,
    color: i % 3 === 0 ? '#FFF3D1' : i % 2 === 0 ? '#E5C890' : '#D4C2F8',
    delay: (i % 5) * 35,
  };
});

interface EnvelopeStageProps {
  profile: FriendProfile;
  isLocked: boolean;
  isOpening: boolean;
  shakeKey: number;
  lockMessage: string | null;
  onOpen: () => void;
}

export function EnvelopeStage({
  profile,
  isLocked,
  isOpening,
  shakeKey,
  lockMessage,
  onOpen,
}: EnvelopeStageProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Breathing champagne-gold ambient halo behind the envelope */}
      <div
        aria-hidden="true"
        className="animate-envelope-halo pointer-events-none absolute left-1/2 top-1/2 -z-20 h-[300px] w-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,200,144,0.28)_0%,rgba(128,108,196,0.16)_42%,transparent_72%)] blur-2xl transition-opacity duration-500"
        style={{ opacity: isOpening ? 1 : hovered ? 0.95 : undefined }}
      />

      {/* Multi-layer slowly rotating celestial orbital astrolabe rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 sm:h-[450px] sm:w-[450px]"
      >
        <svg
          viewBox="0 0 450 450"
          className="animate-orbit-slow absolute inset-0 h-full w-full overflow-visible"
        >
          <circle
            cx="225"
            cy="225"
            r="176"
            fill="none"
            stroke="#E5C890"
            strokeOpacity="0.18"
            strokeWidth="0.9"
          />
          <circle
            cx="225"
            cy="49"
            r="3.2"
            fill="#F5DCAB"
            className="drop-shadow-[0_0_8px_#F5DCAB]"
          />
          <circle
            cx="378"
            cy="312"
            r="2.2"
            fill="#A8CCF0"
            fillOpacity="0.85"
          />
          <ellipse
            cx="225"
            cy="225"
            rx="202"
            ry="138"
            fill="none"
            stroke="#E5C890"
            strokeOpacity="0.12"
            strokeWidth="0.75"
            transform="rotate(-24 225 225)"
          />
        </svg>

        <svg
          viewBox="0 0 450 450"
          className="animate-orbit-reverse absolute inset-0 h-full w-full overflow-visible"
        >
          <circle
            cx="225"
            cy="225"
            r="208"
            fill="none"
            stroke="#9EB8D8"
            strokeOpacity="0.12"
            strokeWidth="0.8"
            strokeDasharray="4 9"
          />
          <ellipse
            cx="225"
            cy="225"
            rx="192"
            ry="124"
            fill="none"
            stroke="#C9B8EE"
            strokeOpacity="0.12"
            strokeWidth="0.75"
            transform="rotate(24 225 225)"
          />
          <circle
            cx="402"
            cy="128"
            r="2.6"
            fill="#D8C8F5"
            fillOpacity="0.8"
          />
          <circle
            cx="60"
            cy="318"
            r="2.4"
            fill="#E5C890"
            fillOpacity="0.75"
          />
        </svg>
      </div>

      {/* Gentle levitating wrapper with tactile shake key when locked */}
      <div
        className={`relative w-full max-w-[330px] sm:max-w-[368px] ${
          isOpening ? '' : 'animate-envelope-float'
        }`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          key={shakeKey > 0 ? `shake-${shakeKey}` : 'steady'}
          className={`envelope-perspective group relative mx-auto w-full ${
            shakeKey > 0 ? 'animate-locked-shake' : ''
          }`}
          aria-live="polite"
        >
          <div
            className={`relative h-[208px] w-full rounded-[6px] border border-[#E5C890]/40 bg-[#0F2438] shadow-[0_28px_75px_rgba(2,6,16,0.78)] transition-all duration-500 sm:h-[228px] ${
              isOpening
                ? 'scale-[1.05] border-[#F6DFB1]/75 shadow-[0_0_55px_rgba(229,200,144,0.35),0_30px_80px_rgba(2,6,16,0.85)]'
                : 'group-hover:scale-[1.02] group-hover:border-[#E5C890]/65'
            }`}
          >
            {/* Deep slate-blue inner pocket */}
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden rounded-[6px] bg-gradient-to-b from-[#1A3854] via-[#10253A] to-[#081524]"
            >
              <div
                className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#F5DCAB]/30 to-transparent transition-opacity duration-500 ${
                  isOpening ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>

            {/* Clean inner stationery card rising during opening (no half-cut quote text) */}
            <div
              aria-hidden="true"
              className={`letter-sheet-extract absolute inset-x-5 bottom-3 top-4 z-[5] rounded-[4px] border border-[#DFD3BA] bg-[#F9F5EC] px-5 py-4 text-left shadow-xl ${
                isOpening
                  ? '-translate-y-16 opacity-100'
                  : 'translate-y-2 opacity-0'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.12em] text-[#6E6085] uppercase">
                <span>For {profile.name}</span>
                <span>2027</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <FourPointStar className="h-3.5 w-3.5 text-[#C9A668]" />
                <span className="h-[1px] flex-1 bg-[#D8C5A0]/80" />
              </div>
              <div className="mt-3 space-y-2">
                <span className="block h-[2px] w-4/5 rounded-full bg-[#C9BFA8]/55" />
                <span className="block h-[2px] w-3/5 rounded-full bg-[#C9BFA8]/45" />
              </div>
            </div>

            {/* Crisp deep-blue triangular envelope seams with thin champagne gold lines */}
            <svg
              viewBox="0 0 368 228"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full rounded-[6px]"
            >
              <path
                d="M0 0 L184 121 L0 228 Z"
                fill="#0E2338"
                stroke="#E5C890"
                strokeOpacity="0.32"
                strokeWidth="0.95"
              />
              <path
                d="M368 0 L184 121 L368 228 Z"
                fill="#0C1F33"
                stroke="#E5C890"
                strokeOpacity="0.32"
                strokeWidth="0.95"
              />
              <path
                d="M0 228 L184 109 L368 228 Z"
                fill="#0A1B2E"
                stroke="#E5C890"
                strokeOpacity="0.46"
                strokeWidth="1.05"
              />
            </svg>

            {/* Continuous soft metallic sheen sweep across the envelope */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[6px]"
            >
              <div
                className={`absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F6E2BA]/25 to-transparent ${
                  isOpening ? 'opacity-0' : 'animate-glass-sheen'
                }`}
              />
            </div>

            {/* Animated 3D top envelope flap */}
            <div
              className={`envelope-flap absolute inset-x-0 top-0 z-30 h-[56%] ${
                isOpening ? 'envelope-flap-open z-0' : ''
              }`}
            >
              <svg
                viewBox="0 0 368 128"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full drop-shadow-[0_6px_14px_rgba(2,6,14,0.5)]"
              >
                <path
                  d="M0 0 L368 0 L184 125 Z"
                  fill="#17324D"
                  stroke="#E5C890"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                />
              </svg>
            </div>

            {/* Expanding gold halo rings only when unlocked and ready */}
            {!isOpening && !isLocked && (
              <>
                <span
                  aria-hidden="true"
                  className="animate-seal-ripple pointer-events-none absolute left-1/2 top-[47%] z-30 h-12 w-12 rounded-full border border-[#F5DCAB]/65"
                />
                <span
                  aria-hidden="true"
                  className="animate-seal-ripple pointer-events-none absolute left-1/2 top-[47%] z-30 h-12 w-12 rounded-full border border-[#E5C890]/45"
                  style={{ animationDelay: '1.1s' }}
                />
              </>
            )}

            {/* Golden radial stardust burst when opened */}
            {isOpening && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[47%] z-50 h-0 w-0"
              >
                {BURST_PARTICLES.map((p) => (
                  <span
                    key={p.id}
                    className="animate-spark-burst absolute left-0 top-0"
                    style={
                      {
                        '--burst-x': `${p.x}px`,
                        '--burst-y': `${p.y}px`,
                        animationDelay: `${p.delay}ms`,
                        color: p.color,
                      } as CSSProperties
                    }
                  >
                    <FourPointStar
                      className="drop-shadow-[0_0_6px_currentColor]"
                      style={{ width: p.size, height: p.size }}
                    />
                  </span>
                ))}
              </div>
            )}

            {/* Luminous circular champagne-gold wax seal button */}
            <button
              type="button"
              disabled={isOpening}
              onClick={onOpen}
              aria-label={
                isLocked ? 'Envelope locked until midnight' : 'Open envelope'
              }
              className={`absolute left-1/2 top-[47%] z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFF1D6]/85 bg-gradient-to-br from-[#F9E3B9] via-[#E5BA7A] to-[#B98542] text-[#2A1B0A] shadow-[0_0_28px_rgba(235,194,126,0.5),0_6px_18px_rgba(0,0,0,0.5)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E7CE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2438] ${
                isOpening ? 'scale-125 opacity-0' : 'hover:scale-110'
              }`}
            >
              {isOpening ? (
                <MailOpen className="h-4.5 w-4.5 stroke-[1.9]" />
              ) : isLocked ? (
                <Lock className="h-4.5 w-4.5 stroke-[1.9]" />
              ) : (
                <Mail className="h-4.5 w-4.5 stroke-[1.9]" />
              )}
            </button>

            {/* Bottom envelope caption */}
            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex flex-col items-center px-5 text-center">
              <p className="font-serif text-[19px] font-medium tracking-[0.01em] text-[#F5EFE6]">
                A Note For You
              </p>
              <p className="mt-0.5 font-serif text-[12px] italic text-[#E7B98A]/90">
                {isOpening
                  ? 'Opening…'
                  : isLocked
                    ? 'Sealed until 12:00 AM'
                    : 'Tap to open'}
              </p>
            </div>

            {/* Single full-envelope accessible click overlay */}
            {!isOpening && (
              <button
                type="button"
                onClick={onOpen}
                aria-label={
                  isLocked
                    ? 'Envelope is locked until 12:00 AM'
                    : 'Open envelope to read the letter'
                }
                className="absolute inset-0 z-20 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C890]"
              />
            )}
          </div>
        </div>
      </div>

      {/* Sleek frosted notice badge when clicked before midnight */}
      <div className="mt-4 flex min-h-[38px] items-center justify-center">
        {lockMessage && (
          <p
            role="status"
            className="animate-letter-rise inline-flex items-center gap-1.5 rounded-full border border-[#E5C890]/35 bg-[#0B1424]/88 px-4 py-1.5 text-[12.5px] font-medium tracking-[0.01em] text-[#F5EFE6] shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md"
          >
            <span>{lockMessage}</span>
          </p>
        )}
      </div>
    </div>
  );
}

interface FloatingSpark {
  id: number;
  left: string;
  size: number;
  color: string;
  delay: string;
  dur: string;
  drift: string;
  rot: string;
  isStar: boolean;
}

const CELEBRATION_SPARKS: FloatingSpark[] = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 4.9 + 2) % 96}%`,
  size: i % 3 === 0 ? 11 : i % 2 === 0 ? 7 : 5,
  color:
    i % 4 === 0
      ? '#FFF3D1'
      : i % 4 === 1
        ? '#E5C890'
        : i % 4 === 2
          ? '#D4C2F8'
          : '#8CE0C0',
  delay: `${(i * 0.55) % 8}s`,
  dur: `${7.5 + (i % 5) * 1.4}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12)}px`,
  rot: `${(i % 2 === 0 ? 1 : -1) * (220 + (i % 3) * 110)}deg`,
  isStar: i % 3 === 0,
}));

const PHOTO_SPARKS = [
  { left: '14%', bottom: '10%', size: 5, color: '#5EEAD4', delay: '0s', dur: '3.9s', dx: '12px' },
  { left: '28%', bottom: '16%', size: 4, color: '#F5DCAB', delay: '1.1s', dur: '4.4s', dx: '-10px' },
  { left: '46%', bottom: '8%', size: 5.5, color: '#86EFAC', delay: '2.2s', dur: '4.8s', dx: '16px' },
  { left: '65%', bottom: '14%', size: 4.5, color: '#FFF0C2', delay: '0.6s', dur: '3.7s', dx: '-14px' },
  { left: '80%', bottom: '12%', size: 5, color: '#5EEAD4', delay: '1.8s', dur: '4.3s', dx: '10px' },
  { left: '36%', bottom: '22%', size: 3.5, color: '#D4C2F8', delay: '2.9s', dur: '5.1s', dx: '-8px' },
  { left: '72%', bottom: '20%', size: 4, color: '#F5DCAB', delay: '3.4s', dur: '4.2s', dx: '14px' },
  { left: '20%', bottom: '24%', size: 3.5, color: '#FFF0C2', delay: '1.5s', dur: '4.6s', dx: '8px' },
];

interface LetterPageProps {
  profile: FriendProfile;
  onBack: () => void;
}

export function LetterPage({ profile, onBack }: LetterPageProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: -2, gx: 50, gy: 50 });
  const [isHoveringPhoto, setIsHoveringPhoto] = useState(false);

  const handlePolaroidMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetPolaroidTilt = () => {
    setIsHoveringPhoto(false);
    setTilt({ rx: 0, ry: -2, gx: 50, gy: 50 });
  };

  return (
    <section
      aria-label="Opened New Year letter page"
      className="animate-page-reveal relative mx-auto w-full max-w-4xl pb-12"
    >
      {/* Gentle drifting celebratory sparkles & golden confetti across the letter page */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {CELEBRATION_SPARKS.map((s) => (
          <span
            key={s.id}
            className="animate-confetti-fall absolute -top-6"
            style={
              {
                left: s.left,
                color: s.color,
                '--fall-dur': s.dur,
                '--fall-drift': s.drift,
                '--fall-rot': s.rot,
                animationDelay: s.delay,
              } as CSSProperties
            }
          >
            {s.isStar ? (
              <FourPointStar
                className="drop-shadow-[0_0_6px_currentColor]"
                style={{ width: s.size, height: s.size }}
              />
            ) : (
              <span
                className="block rounded-full opacity-80"
                style={{
                  width: s.size,
                  height: s.size,
                  backgroundColor: s.color,
                  boxShadow: `0 0 8px ${s.color}`,
                }}
              />
            )}
          </span>
        ))}
      </div>

      {/* Top-left return button */}
      <div className="relative z-10 mb-8 flex items-center justify-start">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2 rounded-full border border-[#E5C890]/25 bg-[#0C1424]/75 px-4 py-2 text-xs font-medium tracking-[0.04em] text-[#E9D7B7] backdrop-blur-md transition-all duration-200 hover:border-[#E5C890]/60 hover:bg-[#132036]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C890]"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to Envelope</span>
        </button>
      </div>

      {/* Crisp, fully visible, single opening quote banner */}
      <header className="animate-letter-rise relative z-10 mb-12 px-2 text-center">
        <div className="inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#E5C890]/70"
          />
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#EED3A0] uppercase">
            From {profile.from}
          </p>
          <span
            aria-hidden="true"
            className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#E5C890]/70"
          />
        </div>
        <h1 className="animate-quote-glow mx-auto mt-3.5 max-w-3xl font-serif text-3xl font-medium italic leading-[1.34] text-[#FFF4E0] [text-wrap:balance] sm:text-4xl">
          &ldquo;{profile.envelopeTitle}&rdquo;
        </h1>
      </header>

      <div className="relative z-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Continuously animated Polaroid frame with glowing Tanjiro artwork */}
        <div
          className="animate-letter-rise relative mx-auto w-full max-w-[300px] lg:col-span-4 lg:mx-0 lg:mt-4"
          style={{ animationDelay: '60ms', perspective: '1000px' }}
          onMouseEnter={() => setIsHoveringPhoto(true)}
          onMouseMove={handlePolaroidMove}
          onMouseLeave={resetPolaroidTilt}
        >
          {/* Breathing emerald & champagne aura halo behind the Polaroid */}
          <div
            aria-hidden="true"
            className="animate-frame-halo pointer-events-none absolute -inset-5 -z-10 rounded-3xl bg-[radial-gradient(circle_at_50%_42%,rgba(94,234,212,0.22)_0%,rgba(229,200,144,0.22)_42%,transparent_72%)] blur-2xl"
          />

          {/* Orbiting animated doodles & twinkling stars around the frame */}
          <div
            className="animate-doodle-float pointer-events-none absolute -left-7 -top-7 hidden text-[#E5C890]/60 sm:block"
            style={{ '--doodle-rot': '-12deg' } as CSSProperties}
          >
            <NotebookSketch className="h-11 w-11" />
          </div>
          <div
            className="animate-twinkle pointer-events-none absolute -right-4 top-12 z-20 text-[#F5DCAB]"
            style={{ animationDuration: '3.2s' }}
          >
            <FourPointStar className="h-5 w-5 drop-shadow-[0_0_8px_#F5DCAB]" />
          </div>
          <div
            className="animate-twinkle pointer-events-none absolute -left-4 bottom-20 z-20 text-[#5EEAD4]"
            style={{ animationDuration: '3.8s', animationDelay: '1.2s' }}
          >
            <FourPointStar className="h-4 w-4 drop-shadow-[0_0_8px_#5EEAD4]" />
          </div>
          <div
            className="animate-plane-glide pointer-events-none absolute -bottom-6 -right-5 hidden text-[#E5C890]/55 sm:block"
          >
            <PaperPlaneSketch className="h-9 w-11" />
          </div>

          <div className={isHoveringPhoto ? '' : 'animate-polaroid-float'}>
            <figure
              className="relative rounded-[5px] bg-[#F8F4EC] p-3.5 pb-10 text-[#1E1A3A] shadow-[0_30px_70px_rgba(0,0,0,0.68),0_0_32px_rgba(229,200,144,0.12)] transition-transform duration-200 ease-out"
              style={{
                transform: isHoveringPhoto
                  ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(-0.5deg) scale(1.02)`
                  : undefined,
                transformStyle: 'preserve-3d',
              }}
            >
              <CornerTape className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 rotate-2" />

              {/* Animated anime photo stage */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#04070E] ring-1 ring-[#E5C890]/30">
                {/* Living emerald + golden energy aura behind Tanjiro */}
                <div
                  aria-hidden="true"
                  className="animate-photo-aura pointer-events-none absolute -inset-8 bg-[radial-gradient(circle_at_30%_32%,rgba(45,212,191,0.34)_0%,transparent_52%),radial-gradient(circle_at_72%_65%,rgba(245,190,104,0.28)_0%,transparent_55%),radial-gradient(circle_at_50%_18%,rgba(125,211,252,0.18)_0%,transparent_48%)]"
                />

                {/* Soft spinning faint celestial ring behind character */}
                <svg
                  viewBox="0 0 240 320"
                  aria-hidden="true"
                  className="animate-orbit-slow pointer-events-none absolute inset-0 h-full w-full opacity-35"
                >
                  <circle
                    cx="120"
                    cy="145"
                    r="86"
                    fill="none"
                    stroke="#E5C890"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                    strokeDasharray="3 9"
                  />
                </svg>

                {/* Breathing Tanjiro image — black background blends cleanly into glowing aura */}
                <img
                  src={profile.photoUrl}
                  alt={profile.photoAlt}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="animate-photo-breathe relative z-10 h-full w-full object-contain object-center p-1 mix-blend-lighten drop-shadow-[0_0_16px_rgba(94,234,212,0.25)]"
                />

                {/* Rising anime embers & firefly sparks inside the frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  {PHOTO_SPARKS.map((sp, i) => (
                    <span
                      key={i}
                      className="animate-photo-spark absolute rounded-full"
                      style={
                        {
                          left: sp.left,
                          bottom: sp.bottom,
                          width: sp.size,
                          height: sp.size,
                          backgroundColor: sp.color,
                          boxShadow: `0 0 10px ${sp.color}`,
                          '--spark-x': sp.dx,
                          '--spark-dur': sp.dur,
                          animationDelay: sp.delay,
                        } as CSSProperties
                      }
                    />
                  ))}
                </div>

                {/* Periodic soft diagonal glass sheen sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  <div className="animate-glass-sheen absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFF6E0]/28 to-transparent" />
                </div>

                {/* Mouse-tracking spotlight glare */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
                  style={{
                    opacity: isHoveringPhoto ? 1 : 0,
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,245,220,0.22) 0%, transparent 56%)`,
                  }}
                />
              </div>
            </figure>
          </div>
        </div>

        {/* Ruled college notebook stationery letter */}
        <article
          className="notebook-paper animate-letter-rise relative overflow-hidden rounded-xl border border-[#DFD4BC] px-6 py-9 text-[#1F1A36] shadow-[0_32px_78px_rgba(0,0,0,0.58)] sm:px-11 sm:py-12 lg:col-span-8"
          style={{ animationDelay: '100ms' }}
        >
          {/* Subtle drifting light sweep across stationery edge */}
          <div
            aria-hidden="true"
            className="animate-card-shimmer pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#FFF4DC]/35 to-transparent"
          />

          <PaperPlaneSketch className="animate-plane-glide pointer-events-none absolute right-5 top-5 hidden h-9 w-11 text-[#2A224F]/30 sm:block" />
          <div
            className="animate-doodle-float pointer-events-none absolute bottom-5 right-6 hidden text-[#2A224F]/22 sm:block"
            style={{ '--doodle-rot': '8deg', animationDelay: '1.2s' } as CSSProperties}
          >
            <NotebookSketch className="h-10 w-10" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-7 hidden w-[1px] bg-[#C9A668]/35 sm:block"
          />

          <header className="relative mb-7 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2A224F]/15 pb-3.5 sm:pl-4">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-[#5C517A]">
              <FourPointStar className="animate-twinkle h-3.5 w-3.5 text-[#B8924C]" />
              <span>New Year 2027</span>
            </div>
            <span className="text-xs tabular-nums text-[#695F84]">
              January 1, 2027
            </span>
          </header>

          <div className="relative space-y-4.5 text-[15.5px] leading-[1.85] text-[#241E3B] sm:pl-4 sm:text-[16.5px]">
            {profile.letterParagraphs.map((paragraph, index) => {
              const isGreeting = index === 0;
              const isHolidayLine =
                paragraph.toLowerCase().includes('happy new year');

              return (
                <p
                  key={`${profile.id}-${index}`}
                  className={`animate-letter-rise ${
                    isGreeting
                      ? 'font-serif text-3xl font-semibold text-[#1E1A3A]'
                      : isHolidayLine
                        ? 'relative block w-fit pt-2 font-serif text-2xl font-semibold text-[#2A224F]'
                        : 'max-w-[65ch]'
                  }`}
                  style={{
                    animationDelay: `${Math.min(140 + index * 75, 920)}ms`,
                  }}
                >
                  {paragraph}
                  {isHolidayLine && (
                    <span
                      aria-hidden="true"
                      className="animate-underline-draw mt-0.5 block h-[2px] w-full rounded-full bg-gradient-to-r from-[#C9A668] via-[#E5C890] to-transparent"
                      style={{ animationDelay: '900ms' }}
                    />
                  )}
                </p>
              );
            })}

            <div
              className="animate-letter-rise pt-5"
              style={{
                animationDelay: `${Math.min(
                  140 + profile.letterParagraphs.length * 75,
                  1000,
                )}ms`,
              }}
            >
              <p className="text-[15px] text-[#4B436B]">
                {profile.signOffGreeting}
              </p>
              <p className="relative mt-1 inline-flex items-center gap-1.5 font-serif text-3xl font-semibold text-[#1E1A3A]">
                <span>{profile.signOffName}</span>
                <span aria-hidden="true" className="text-base leading-none">
                  😊
                </span>
                <span
                  aria-hidden="true"
                  className="animate-underline-draw absolute -bottom-0.5 left-0 block h-[1.5px] w-full rounded-full bg-[#C9A668]/70"
                  style={{ animationDelay: '1080ms' }}
                />
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Crisp, glowing closing quote finale */}
      <figure
        className="animate-letter-rise relative z-10 mt-16 px-2 pt-4 text-center"
        style={{ animationDelay: '480ms' }}
      >
        <div className="mx-auto mb-6 flex max-w-md items-center justify-center gap-4">
          <span
            aria-hidden="true"
            className="animate-underline-draw h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#E5C890]/65"
            style={{ transformOrigin: 'right center', animationDelay: '580ms' }}
          />
          <FourPointStar className="animate-twinkle h-5 w-5 text-[#F5DCAB] drop-shadow-[0_0_10px_#F5DCAB]" />
          <span
            aria-hidden="true"
            className="animate-underline-draw h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#E5C890]/65"
            style={{ transformOrigin: 'left center', animationDelay: '580ms' }}
          />
        </div>
        <blockquote className="animate-quote-glow mx-auto max-w-3xl font-serif text-2xl font-medium italic leading-[1.42] text-[#FFF4E0] [text-wrap:balance] sm:text-3xl">
          &ldquo;{profile.finalQuote}&rdquo;
        </blockquote>
      </figure>
    </section>
  );
}
