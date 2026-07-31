import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { reasons } from '@/data/data';
import { Reveal } from '@/components/primitives/Reveal';
import { SplitText } from '@/components/primitives/SplitText';
import { Divider } from '@/components/primitives/Divider';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * A gently drifting grid of "reasons I love you" cards.
 * Each lifts and glows on hover; they stagger into view.
 */
export function Reasons() {
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="text-center">
          <p className="eyebrow">A list that will never end</p>
          <SplitText
            as="h2"
            text="Reasons I Love You"
            className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl"
          />
        </Reveal>

        <Divider />

        <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <motion.article
              key={r.title}
              initial={reduced ? false : { opacity: 0, y: 36, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={{
                duration: 0.8,
                delay: (i % 4) * 0.1 + Math.floor(i / 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                reduced
                  ? undefined
                  : { y: -6, rotate: (i % 2 ? 1 : -1) * 0.6, transition: { type: 'spring', stiffness: 300, damping: 18 } }
              }
              className="glass-card group relative overflow-hidden p-6"
              data-cursor="hover"
            >
              {/* number */}
              <span className="font-display text-5xl text-rose-400/15 transition-colors duration-500 group-hover:text-rose-400/30">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-400/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <h3 className="mt-2 font-display text-xl text-cream-50">{r.title}</h3>
              <p className="mt-3 font-serif text-base italic leading-relaxed text-cream-100/65 text-pretty">
                {r.detail}
              </p>

              <motion.span
                initial={reduced ? false : { opacity: 0, scale: 0 }}
                whileHover={reduced ? undefined : { opacity: 1, scale: 1 }}
                className="absolute bottom-4 right-4 text-rose-400/40"
              >
                <Heart className="h-4 w-4" fill="currentColor" />
              </motion.span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
