import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { couple } from '@/data/data';
import { useCountdown } from '@/hooks/useCountdown';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { Reveal } from '@/components/primitives/Reveal';
import { Divider } from '@/components/primitives/Divider';

/**
 * A live counter of the time since the relationship began,
 * broken into years, months, days, hours, minutes, seconds.
 */
export function Counter() {
  const compute = useCountdown(couple.startDate);
  const [time, setTime] = useState(compute());
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>();

  useEffect(() => {
    const id = setInterval(() => setTime(compute()), 1000);
    return () => clearInterval(id);
  }, [compute]);

  const units: { label: string; value: number }[] = [
    { label: 'Years', value: time.years },
    { label: 'Months', value: time.months },
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="text-center">
          <p className="eyebrow">Every second since</p>
          <h2 className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl">
            We have been <span className="text-gradient-rose">us</span> for
          </h2>
        </Reveal>

        <Divider />

        <div
          ref={ref}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6"
        >
          {units.map((u, i) => (
            <motion.div
              key={u.label}
              initial={reduced ? false : { opacity: 0, y: 32, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduced ? undefined : { y: -4 }}
              className="glass-card group relative overflow-hidden px-4 py-7 text-center"
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-rose-400/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <motion.span
                key={u.value}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="block font-display text-3xl text-cream-50 tabular-nums sm:text-4xl"
              >
                {String(u.value).padStart(2, '0')}
              </motion.span>
              <span className="mt-2 block font-sans text-[10px] uppercase tracking-[0.28em] text-gold-200/70">
                {u.label}
              </span>
            </motion.div>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <p className="font-serif text-lg italic text-cream-100/60">
            and not one of them has been enough.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
