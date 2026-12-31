import { useEffect, useRef, useState } from 'react';
import { VolumeX } from 'lucide-react';

// Gentle warm midnight music-box progression (Cmaj7 / Am7 / Fmaj7 / Gsus)
const CHIME_SEQUENCE = [
  523.25, 659.25, 783.99, 987.77,
  440.0, 523.25, 659.25, 783.99,
  349.23, 440.0, 523.25, 659.25,
  392.0, 523.25, 587.33, 783.99,
];

export function AmbientMusicButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playChimeNote = (ctx: AudioContext, freq: number) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.009, now + 0.05);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.5);
    overtone.stop(now + 1.2);
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        await audioCtxRef.current.suspend().catch(() => {});
      }
      setIsPlaying(false);
      return;
    }

    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextCtor();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      playChimeNote(ctx, CHIME_SEQUENCE[stepRef.current % CHIME_SEQUENCE.length]);
      stepRef.current += 1;

      timerRef.current = window.setInterval(() => {
        if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
          playChimeNote(
            audioCtxRef.current,
            CHIME_SEQUENCE[stepRef.current % CHIME_SEQUENCE.length],
          );
          stepRef.current += 1;
        }
      }, 950);

      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
      className="fixed right-5 top-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#E5C890]/25 bg-[#0C1424]/75 px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#E9D7B7] backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 hover:scale-[1.03] hover:border-[#E5C890]/60 hover:bg-[#132036]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C890]"
    >
      {isPlaying ? (
        <span
          aria-hidden="true"
          className="flex h-3.5 items-end gap-[2px]"
        >
          <span
            className="animate-wave-bar h-3 w-[2px] rounded-full bg-[#E5C890]"
            style={{ animationDelay: '0s' }}
          />
          <span
            className="animate-wave-bar h-3.5 w-[2px] rounded-full bg-[#E5C890]"
            style={{ animationDelay: '0.2s' }}
          />
          <span
            className="animate-wave-bar h-2.5 w-[2px] rounded-full bg-[#E5C890]"
            style={{ animationDelay: '0.4s' }}
          />
        </span>
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#E5C890]/80" />
      )}
      <span className="whitespace-nowrap">
        {isPlaying ? 'PAUSE MUSIC' : 'PLAY MUSIC'}
      </span>
    </button>
  );
}
