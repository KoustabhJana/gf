import { motion } from 'framer-motion';
import { couple, loveLetter } from '@/data/data';
import { Reveal } from '@/components/primitives/Reveal';
import { SplitText } from '@/components/primitives/SplitText';
import { Divider } from '@/components/primitives/Divider';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * The love letter — a glass panel that reads like stationery,
 * with paragraphs that rise into view one after another.
 */
export function LoveLetter() {
  const reduced = usePrefersReducedMotion();
  const greeting = loveLetter.greeting.replace('{two}', couple.nameTwo);
  const signature = loveLetter.signature.replace('{one}', couple.nameOne);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="text-center">
          <p className="eyebrow">Written for you</p>
          <SplitText
            as="h2"
            text="A Love Letter"
            className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl"
          />
        </Reveal>

        <Divider />

        <Reveal scale={1} y={50} duration={1}>
          <div className="relative mx-auto max-w-2xl">
            {/* ambient glow */}
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-rose-500/10 via-transparent to-gold-400/10 blur-2xl" />

            <div className="glass-card relative overflow-hidden p-8 sm:p-12">
              {/* paper grain / corner ornament */}
              <div className="ambient-grain absolute inset-0 opacity-50" />
              <div className="pointer-events-none absolute right-6 top-6 h-24 w-24 rounded-full border border-gold-400/20" />
              <div className="pointer-events-none absolute left-6 bottom-6 h-16 w-16 rounded-full border border-rose-400/20" />

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-xl italic text-gold-200/90"
              >
                {greeting}
              </motion.p>

              <div className="mt-6 space-y-5">
                {loveLetter.body.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={reduced ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-8% 0px' }}
                    transition={{
                      duration: 0.9,
                      delay: i * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-serif text-lg leading-[1.75] text-cream-100/80 text-pretty"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 text-right"
              >
                <p className="font-serif text-lg italic leading-relaxed text-gold-200/80">
                  {signature.split('\n').map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
