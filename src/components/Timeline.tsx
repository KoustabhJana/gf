import { motion } from 'framer-motion';
import {
  Sparkles,
  Heart,
  MapPin,
  Music,
  Cake,
  Gift,
  Star,
  Moon,
  type LucideIcon,
} from 'lucide-react';
import { timeline, type TimelineEvent } from '@/data/data';
import { Reveal } from '@/components/primitives/Reveal';
import { SplitText } from '@/components/primitives/SplitText';
import { Divider } from '@/components/primitives/Divider';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const ICONS: Record<TimelineEvent['icon'], LucideIcon> = {
  sparkles: Sparkles,
  heart: Heart,
  mapPin: MapPin,
  music: Music,
  cake: Cake,
  gift: Gift,
  star: Star,
  moon: Moon,
};

/**
 * A vertical timeline of our story. Each milestone slides in from
 * alternating sides as it enters the viewport, with a glowing node.
 */
export function Timeline() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="text-center">
          <p className="eyebrow">The chapters so far</p>
          <SplitText
            as="h2"
            text="Our Timeline"
            className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl"
          />
        </Reveal>

        <Divider />

        <div className="relative mx-auto max-w-3xl">
          {/* central line */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold-400/30 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10 sm:space-y-16">
            {timeline.map((event, i) => {
              const Icon = ICONS[event.icon];
              const left = i % 2 === 0;
              return (
                <TimelineNode
                  key={event.title}
                  event={event}
                  icon={Icon}
                  left={left}
                  index={i}
                  reduced={reduced}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineNode({
  event,
  icon: Icon,
  left,
  index,
  reduced,
}: {
  event: TimelineEvent;
  icon: LucideIcon;
  left: boolean;
  index: number;
  reduced: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, x: left ? -40 : 40, y: 20 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : undefined}
      transition={{ duration: 0.8, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex items-start gap-5 sm:gap-0 ${
        left ? 'sm:flex-row' : 'sm:flex-row-reverse'
      }`}
    >
      {/* node */}
      <div className="absolute left-4 top-1 z-10 -translate-x-1/2 sm:left-1/2">
        <motion.div
          initial={reduced ? false : { scale: 0 }}
          animate={inView ? { scale: 1 } : undefined}
          transition={{ duration: 0.6, delay: 0.15 + 0.05 * index, ease: 'backOut' }}
          className="relative grid h-8 w-8 place-items-center rounded-full border border-gold-400/40 bg-ink-900 shadow-[0_0_24px_-4px_rgba(223,189,108,0.6)]"
        >
          <span className="absolute inset-0 rounded-full bg-gold-400/10 blur-md" />
          <Icon className="relative h-4 w-4 text-gold-300" strokeWidth={1.5} />
        </motion.div>
      </div>

      {/* card */}
      <div className={`ml-12 w-full sm:ml-0 sm:w-[calc(50%-2.5rem)] ${left ? 'sm:pr-8 sm:text-right' : 'sm:pl-8'}`}>
        <motion.div
          whileHover={reduced ? undefined : { y: -4, rotate: left ? -0.8 : 0.8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="glass-card group p-6"
        >
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-gold-200/70">
            {event.date}
          </p>
          <h3 className="mt-3 font-display text-xl text-cream-50">{event.title}</h3>
          <p className="mt-3 font-serif text-base italic leading-relaxed text-cream-100/65 text-pretty">
            {event.description}
          </p>
          <span className="mt-4 block h-px w-10 bg-gradient-to-r from-rose-400/50 to-transparent opacity-60 transition-all duration-500 group-hover:w-20" />
        </motion.div>
      </div>
    </motion.div>
  );
}
