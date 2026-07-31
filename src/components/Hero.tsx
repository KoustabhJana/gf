import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Heart } from 'lucide-react';
import { couple, hero } from '@/data/data';
import { SmartImage } from '@/components/primitives/SmartImage';
import { SplitText } from '@/components/primitives/SplitText';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useRef } from 'react';

/**
 * The opening hero — a cinematic full-bleed image with parallax,
 * an animated title reveal, and a soft scroll cue.
 */
export function Hero({ onEnter }: { onEnter: () => void }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const subtitle = hero.subtitle
    .replace('{one}', couple.nameOne)
    .replace('{two}', couple.nameTwo);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
    >
      {/* parallax background */}
      <motion.div
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0"
      >
        <SmartImage
          src={hero.background}
          alt="A couple silhouetted against a golden sunset by the sea"
          className="h-full w-full"
          imgClassName="scale-105"
          eager
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/55 via-ink-950/35 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
        <div className="vignette absolute inset-0" />
      </motion.div>

      {/* content */}
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="eyebrow"
        >
          {hero.eyebrow}
        </motion.p>

        <div className="mt-6">
          <SplitText
            as="h1"
            text={hero.title}
            delay={0.7}
            stagger={0.045}
            className="font-display text-[clamp(2.75rem,9vw,7rem)] leading-[1.05] text-cream-50 drop-shadow-[0_8px_40px_rgba(0,0,0,0.6)]"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-6 max-w-xl font-serif text-lg italic leading-relaxed text-cream-100/75 text-pretty"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-10 flex items-center gap-4"
        >
          <button onClick={onEnter} className="btn-lux group" data-cursor="hover">
            <Heart className="h-4 w-4 fill-current" />
            <span>Begin our story</span>
            <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-700 group-hover:translate-x-full" />
          </button>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-cream-100/50"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
