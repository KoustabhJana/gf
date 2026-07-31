import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Delete, Sparkles } from 'lucide-react';
import { couple } from '@/data/data';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import confetti from 'canvas-confetti';

/**
 * The passcode gate. Enter the four-digit code to unlock the story.
 * On success a burst of confetti clears the way to the experience.
 */
export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [entry, setEntry] = useState('');
  const [error, setError] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const reduced = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const press = (digit: string) => {
    if (entry.length >= 4 || unlocking) return;
    const next = entry + digit;
    setEntry(next);
    setError(false);
    if (next.length === 4) {
      if (next === couple.passcode) {
        succeed();
      } else {
        setTimeout(() => {
          setError(true);
          setEntry('');
        }, 250);
      }
    }
  };

  const succeed = () => {
    setUnlocking(true);
    if (!reduced) {
      const colors = ['#d65a4a', '#dfbd6c', '#f3b0a4', '#fefcf9'];
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.5 },
        colors,
        disableForReducedMotion: true,
      });
      setTimeout(() => confetti({ particleCount: 60, angle: 60, spread: 55, origin: { x: 0, y: 0.6 }, colors }), 180);
      setTimeout(() => confetti({ particleCount: 60, angle: 120, spread: 55, origin: { x: 1, y: 0.6 }, colors }), 320);
    }
    setTimeout(onUnlock, 900);
  };

  // keyboard support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (unlocking) return;
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') setEntry((p) => p.slice(0, -1));
      else if (e.key === 'Enter' && entry.length === 4 && entry === couple.passcode) succeed();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <AnimatePresence>
      {!unlocking && (
        <motion.div
          ref={containerRef}
          className="fixed inset-0 z-[150] grid place-items-center overflow-hidden bg-ink-950"
          exit={{ opacity: 0, scale: 1.06, filter: 'blur(14px)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="ambient-grain absolute inset-0" />
          <div className="vignette absolute inset-0" />

          {/* faint photo backdrop */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url(${couple.nameOne ? '' : ''})`,
            }}
          />

          <div className="relative z-10 flex w-full max-w-sm flex-col items-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8"
            >
              <motion.div
                animate={reduced ? undefined : { scale: [1, 1.08, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-rose-400/25 bg-rose-500/5"
              >
                <Heart className="h-6 w-6 text-rose-400" strokeWidth={1.5} fill="rgba(214,90,74,0.25)" />
              </motion.div>
              <p className="eyebrow mt-6">A private little world</p>
              <h1 className="mt-3 font-display text-3xl text-cream-50">
                For {couple.nameTwo}
                <span className="block font-serif text-base italic text-gold-200/70">
                  from {couple.nameOne}
                </span>
              </h1>
              <p className="mt-4 max-w-xs font-serif text-base italic leading-relaxed text-cream-100/55">
                Some things are meant for one set of eyes. Enter our number to come inside.
              </p>
            </motion.div>

            {/* dots */}
            <div className="mb-8 flex items-center gap-4" aria-live="polite">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={error ? { x: [0, -6, 6, -4, 4, 0] } : undefined}
                  transition={{ duration: 0.4 }}
                  className={`h-3.5 w-3.5 rounded-full border transition-colors duration-300 ${
                    entry.length > i
                      ? 'border-rose-400 bg-rose-400 shadow-[0_0_12px_rgba(214,90,74,0.8)]'
                      : 'border-white/25 bg-transparent'
                  }`}
                />
              ))}
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mb-4 font-sans text-xs tracking-wide text-rose-300/80"
                >
                  Not quite. Try again, my love.
                </motion.p>
              )}
            </AnimatePresence>

            {/* keypad */}
            <div className="grid w-full max-w-[260px] grid-cols-3 gap-3">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <KeypadButton key={d} onClick={() => press(d)} label={d} aria={d} />
              ))}
              <KeypadButton onClick={() => setEntry((p) => p.slice(0, -1))} icon={<Delete className="h-5 w-5" />} aria="Delete" />
              <KeypadButton onClick={() => press('0')} label="0" aria="0" />
              <KeypadButton
                onClick={() => entry.length === 4 && succeed()}
                icon={<Sparkles className="h-5 w-5" />}
                aria="Unlock"
                accent
                disabled={entry.length !== 4}
              />
            </div>

            <p className="mt-8 font-sans text-[11px] tracking-wider text-cream-100/35">
              Hint: the day we began.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function KeypadButton({
  onClick,
  label,
  icon,
  aria,
  accent,
  disabled,
}: {
  onClick: () => void;
  label?: string;
  icon?: React.ReactNode;
  aria: string;
  accent?: boolean;
  disabled?: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={aria}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.04 }}
      className={`relative grid h-16 w-full place-items-center rounded-2xl border font-sans text-xl transition-colors duration-300 disabled:opacity-30 ${
        accent
          ? 'border-gold-400/30 bg-gold-400/10 text-gold-200'
          : 'border-white/10 bg-white/[0.03] text-cream-50 hover:border-white/20 hover:bg-white/[0.06]'
      }`}
    >
      {icon ?? label}
    </motion.button>
  );
}
