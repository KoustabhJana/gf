import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, X, Sparkles } from 'lucide-react';
import { couple, ending } from '@/data/data';
import { Reveal } from '@/components/primitives/Reveal';
import { SplitText } from '@/components/primitives/SplitText';
import { Divider } from '@/components/primitives/Divider';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import confetti from 'canvas-confetti';

/**
 * The closing surprise — a wrapped gift that bursts into confetti
 * and reveals the final, personal message.
 */
export function Surprise() {
  const [opened, setOpened] = useState(false);
  const [burst, setBurst] = useState(false);
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const open = () => {
    if (opened) return;
    setOpened(true);
    if (reduced) return;
    setBurst(true);
    const colors = ['#d65a4a', '#dfbd6c', '#f3b0a4', '#fefcf9', '#e88a7a'];
    const origin = { y: 0.6 };
    confetti({ particleCount: 160, spread: 100, origin, colors, disableForReducedMotion: true });
    setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0, y: 0.6 }, colors }), 200);
    setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1, y: 0.6 }, colors }), 360);
    setTimeout(() => confetti({ particleCount: 50, spread: 120, startVelocity: 45, origin: { y: 0.5 }, colors, scalar: 1.2 }), 500);
    setTimeout(() => setBurst(false), 2000);
  };

  const signature = ending.signature.replace('{one}', couple.nameOne);

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="text-center">
          <p className="eyebrow">One last thing</p>
          <SplitText
            as="h2"
            text="A Surprise"
            className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl"
          />
        </Reveal>

        <Divider />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="gift"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7, filter: 'blur(10px)' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <motion.button
                  onClick={open}
                  data-cursor="hover"
                  whileHover={reduced ? undefined : { scale: 1.05, y: -4 }}
                  whileTap={reduced ? undefined : { scale: 0.95 }}
                  className="relative grid h-40 w-40 place-items-center rounded-full border border-gold-400/30 bg-gradient-to-br from-rose-500/15 to-gold-400/10 backdrop-blur-xl"
                  aria-label="Open the surprise"
                >
                  {!reduced && (
                    <>
                      <motion.span
                        className="absolute inset-0 rounded-full border border-rose-400/30"
                        animate={{ scale: [1, 1.25], opacity: [0.6, 0] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                      />
                      <motion.span
                        className="absolute inset-0 rounded-full bg-rose-500/20 blur-2xl"
                        animate={{ opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    </>
                  )}
                  <motion.div
                    animate={reduced ? undefined : { rotate: [-3, 3, -3], y: [0, -6, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Gift className="h-16 w-16 text-gold-200" strokeWidth={1.3} />
                  </motion.div>
                </motion.button>

                <p className="mt-8 font-serif text-lg italic text-cream-100/70">
                  Tap to open what I have been keeping for you.
                </p>
                <p className="mt-2 font-sans text-xs uppercase tracking-[0.28em] text-gold-200/60">
                  Go on — it is yours.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="message"
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full"
              >
                <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-rose-500/15 via-gold-400/10 to-transparent blur-3xl" />
                <div className="glass-card relative overflow-hidden p-8 sm:p-12">
                  <div className="ambient-grain absolute inset-0 opacity-50" />

                  <motion.div
                    initial={reduced ? false : { scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
                    className="mx-auto mb-6 grid h-12 w-12 place-items-center rounded-full bg-rose-500/15"
                  >
                    <Heart className="h-6 w-6 text-rose-300" fill="currentColor" />
                  </motion.div>

                  <p className="font-serif text-lg italic text-gold-200/80">{ending.preface}</p>
                  <SplitText
                    as="h3"
                    text={ending.title}
                    delay={0.3}
                    stagger={0.025}
                    className="mt-4 font-display text-3xl text-cream-50 sm:text-4xl"
                  />
                  <p className="mx-auto mt-6 max-w-xl font-serif text-lg leading-[1.75] text-cream-100/80 text-pretty">
                    {ending.body}
                  </p>
                  <p className="mt-8 font-serif text-lg italic text-gold-200/80">
                    {signature.split('\n').map((line, i) => (
                      <span key={i} className="block">{line}</span>
                    ))}
                  </p>

                  <button
                    onClick={() => setOpened(false)}
                    className="mt-8 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.24em] text-cream-100/50 transition-colors hover:text-cream-50"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Wrap it back up
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* burst overlay indicator */}
      <AnimatePresence>
        {burst && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[110] grid place-items-center"
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.4, 1], opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="text-rose-300"
            >
              <X className="h-0 w-0" />
              <Heart className="h-24 w-24 fill-rose-400/30" strokeWidth={1.2} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
