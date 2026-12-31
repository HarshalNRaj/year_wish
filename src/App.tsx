import { useEffect, useRef, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { AmbientMusicButton } from './components/AmbientMusicButton';
import { AmbientStarfield } from './components/AmbientStarfield';
import { CountdownStage } from './components/CountdownStage';
import { EnvelopeStage, LetterPage } from './components/EnvelopeLetter';
import { CLASSMATE_PROFILE } from './data/profiles';

type PageView = 'envelope' | 'countdown' | 'letter';

interface MidnightCountdown {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  secondsNum: number;
  isUnlocked: boolean;
  progress: number;
}

// Local midnight tonight: January 1, 2027 at 12:00:00 AM
const TARGET_MIDNIGHT = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
const DAY_START = new Date(2026, 11, 31, 0, 0, 0, 0).getTime();

function computeMidnightCountdown(): MidnightCountdown {
  const now = Date.now();
  const diff = TARGET_MIDNIGHT - now;

  if (diff <= 0) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      secondsNum: 0,
      isUnlocked: true,
      progress: 100,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const span = Math.max(TARGET_MIDNIGHT - DAY_START, 1);
  const elapsed = Math.min(Math.max(now - DAY_START, 0), span);
  const progress = Math.round((elapsed / span) * 1000) / 10;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    secondsNum: seconds,
    isUnlocked: false,
    progress,
  };
}

export default function App() {
  const [countdown, setCountdown] = useState<MidnightCountdown>(() =>
    computeMidnightCountdown(),
  );
  const [view, setView] = useState<PageView>('envelope');
  const [isOpening, setIsOpening] = useState(false);
  const [count, setCount] = useState(3);
  const [shakeKey, setShakeKey] = useState(0);
  const [lockMessage, setLockMessage] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);
  const noticeTimerRef = useRef<number | null>(null);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Preload & decode Tanjiro image immediately so it renders with zero lag
  useEffect(() => {
    const img = new Image();
    img.src = CLASSMATE_PROFILE.photoUrl;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  }, []);

  // Tick live midnight countdown every second
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeMidnightCountdown());
    }, 1000);
    return () => {
      window.clearInterval(interval);
      clearAllTimers();
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  // Clear any lock notice once midnight arrives
  useEffect(() => {
    if (countdown.isUnlocked) {
      setLockMessage(null);
    }
  }, [countdown.isUnlocked]);

  const handleOpenEnvelope = () => {
    if (isOpening || view !== 'envelope') return;

    // Keep strictly locked until 12:00:00 AM tonight (Jan 1, 2027)
    if (Date.now() < TARGET_MIDNIGHT) {
      setShakeKey((k) => k + 1);
      setLockMessage('Sealed until 12:00 AM tonight. Come back at midnight.');
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
      noticeTimerRef.current = window.setTimeout(() => {
        setLockMessage(null);
      }, 3200);
      return;
    }

    clearAllTimers();
    setIsOpening(true);

    // 1. Let the 3D envelope flap + stardust burst play, then start 3-2-1 countdown
    timersRef.current.push(
      window.setTimeout(() => {
        setIsOpening(false);
        setCount(3);
        setView('countdown');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 760),
    );

    // 2. Tick 2
    timersRef.current.push(
      window.setTimeout(() => {
        setCount(2);
      }, 1620),
    );

    // 3. Tick 1
    timersRef.current.push(
      window.setTimeout(() => {
        setCount(1);
      }, 2480),
    );

    // 4. Reveal the separate letter page
    timersRef.current.push(
      window.setTimeout(() => {
        setView('letter');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 3340),
    );
  };

  const handleBackToEnvelope = () => {
    clearAllTimers();
    setView('envelope');
    setIsOpening(false);
    setCount(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060B16] text-[#F5EFE6]">
      <AmbientStarfield />
      <AmbientMusicButton />

      {view === 'envelope' && (
        <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6">
          <header className="flex flex-col items-center text-center">
            <p
              className="animate-letter-rise text-[11px] font-medium tracking-[0.26em] text-[#D8B67A]"
              style={{ animationDelay: '40ms' }}
            >
              THE 12:00 TIME CAPSULE
            </p>

            {/* Lock state label */}
            <p
              className="animate-letter-rise mt-2.5 inline-flex items-center gap-1.5 text-xs tracking-[0.04em] text-[#D2CCC4]/85"
              style={{ animationDelay: '80ms' }}
            >
              {countdown.isUnlocked ? (
                <>
                  <Unlock className="h-3.5 w-3.5 text-[#E5C890]" />
                  <span className="text-[#E9D2B0]">
                    Unlocked · Happy New Year 2027
                  </span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-[#D8B67A]" />
                  <span>Opens at 12:00 AM tonight · January 1, 2027</span>
                </>
              )}
            </p>

            {/* Sleek frosted live midnight countdown card with gentle shimmer */}
            <div
              aria-label="Countdown to 12:00 AM January 1, 2027"
              className="animate-letter-rise relative mt-4 overflow-hidden rounded-2xl border border-[#E5C890]/25 bg-[#0B1424]/78 px-6 py-4 backdrop-blur-md shadow-[0_18px_50px_rgba(0,0,0,0.5)] sm:px-8 sm:py-4.5"
              style={{ animationDelay: '120ms' }}
            >
              <div
                aria-hidden="true"
                className="animate-card-shimmer pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#F5DCAB]/14 to-transparent"
              />
              <div className="relative flex items-center gap-4 sm:gap-5">
                {[
                  { value: countdown.days, label: 'DAYS', animate: false },
                  { value: countdown.hours, label: 'HOURS', animate: false },
                  {
                    value: countdown.minutes,
                    label: 'MINUTES',
                    animate: false,
                  },
                  {
                    value: countdown.seconds,
                    label: 'SECONDS',
                    animate: !countdown.isUnlocked,
                  },
                ].map((unit, idx) => (
                  <div
                    key={unit.label}
                    className="flex items-center gap-4 sm:gap-5"
                  >
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="-mt-4 font-serif text-lg text-[#E5C890]/45"
                      >
                        :
                      </span>
                    )}
                    <div className="flex min-w-[44px] flex-col items-center">
                      <span
                        key={unit.animate ? countdown.secondsNum : unit.label}
                        className={`font-serif text-[28px] leading-none tabular-nums text-[#F5EFE6] sm:text-[34px] ${
                          unit.animate ? 'animate-digit-tick' : ''
                        }`}
                      >
                        {unit.value}
                      </span>
                      <span className="mt-1.5 text-[9px] font-medium tracking-[0.18em] text-[#C8C3BE]/65">
                        {unit.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delicate bottom progress hairline approaching midnight */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#E5C890]/10"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#C9A668] via-[#F2D6A2] to-[#E5C890] transition-all duration-1000 ease-linear"
                  style={{ width: `${countdown.progress}%` }}
                />
              </div>
            </div>

            <div
              className="animate-letter-rise mt-8 max-w-2xl"
              style={{ animationDelay: '180ms' }}
            >
              <h1 className="animate-quote-glow font-serif text-[clamp(2.25rem,5vw,3.95rem)] font-normal leading-[1.16] tracking-[-0.01em] text-[#FFF1DE] [text-wrap:balance]">
                Here&rsquo;s to a bright new year and the good memories ahead.
              </h1>
            </div>

            <div
              className="animate-letter-rise mt-5 flex items-center justify-center gap-4"
              style={{ animationDelay: '240ms' }}
            >
              <span
                aria-hidden="true"
                className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#E5C890]/60"
              />
              <p className="text-[12px] font-medium tracking-[0.22em] text-[#E9D2B0] uppercase">
                Ritun Jain
              </p>
              <span
                aria-hidden="true"
                className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#E5C890]/60"
              />
            </div>
          </header>

          <div
            className="animate-letter-rise mt-10 w-full max-w-xl"
            style={{ animationDelay: '300ms' }}
          >
            <EnvelopeStage
              profile={CLASSMATE_PROFILE}
              isLocked={!countdown.isUnlocked}
              isOpening={isOpening}
              shakeKey={shakeKey}
              lockMessage={lockMessage}
              onOpen={handleOpenEnvelope}
            />
          </div>
        </main>
      )}

      {view === 'countdown' && (
        <main className="relative z-10 flex min-h-screen flex-col items-center justify-center">
          <CountdownStage count={count} />
        </main>
      )}

      {view === 'letter' && (
        <main className="relative z-10 flex min-h-screen flex-col items-center px-4 pb-16 pt-20 sm:px-6 sm:pt-14">
          <LetterPage
            profile={CLASSMATE_PROFILE}
            onBack={handleBackToEnvelope}
          />
        </main>
      )}
    </div>
  );
}
