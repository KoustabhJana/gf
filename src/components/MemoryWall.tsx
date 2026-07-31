import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { memories } from '@/data/data';
import { Reveal } from '@/components/primitives/Reveal';
import { SplitText } from '@/components/primitives/SplitText';
import { Divider } from '@/components/primitives/Divider';
import { SmartImage } from '@/components/primitives/SmartImage';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * A horizontal, parallax-scrolling wall of polaroid memories.
 * Scroll-driven on desktop; track-pad/trackball-friendly.
 */
export function MemoryWall() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['4%', '-58%']);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="text-center">
          <p className="eyebrow">Pinned to the heart</p>
          <SplitText
            as="h2"
            text="Memory Wall"
            className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl"
          />
        </Reveal>
        <Divider />
      </div>

      <div ref={trackRef} className="relative mt-6 h-[420px] sm:h-[460px]">
        <motion.div
          style={reduced ? undefined : { x }}
          className="absolute left-0 top-0 flex gap-6 px-6 sm:gap-8 sm:px-12"
        >
          {memories.map((m, i) => (
            <Polaroid key={i} caption={m.caption} photo={m.photo} index={i} reduced={reduced} />
          ))}
          {/* trailing spacer */}
          <div className="w-1 shrink-0" aria-hidden="true" />
        </motion.div>

        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      </div>

      <div className="container-lux mt-8">
        <Reveal className="text-center">
          <p className="font-serif text-lg italic text-cream-100/55">
            each one a small forever.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Polaroid({
  caption,
  photo,
  index,
  reduced,
}: {
  caption: string;
  photo: string;
  index: number;
  reduced: boolean;
}) {
  const tilt = (index % 3) - 1; // -1, 0, 1
  return (
    <motion.figure
      initial={reduced ? false : { opacity: 0, y: 40, rotate: tilt * 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduced ? undefined : { y: -10, rotate: 0, scale: 1.03 }}
      className="group relative w-[240px] shrink-0 rounded-sm bg-cream-50 p-3 pb-12 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:w-[280px]"
      data-cursor="hover"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
        <SmartImage
          src={photo}
          alt={caption}
          className="h-full w-full"
          imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
      </div>
      <figcaption className="absolute inset-x-0 bottom-3 px-4 text-center font-serif text-sm italic text-ink-700">
        {caption}
      </figcaption>
      {/* tape */}
      <span className="absolute -top-2 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-2deg] rounded-sm bg-gold-200/40 backdrop-blur-sm" />
    </motion.figure>
  );
}
