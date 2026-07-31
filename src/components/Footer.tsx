import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import { couple, meta } from '@/data/data';
import { Reveal } from '@/components/primitives/Reveal';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * The closing footer — names, a soft sign-off, and a return-to-top.
 */
export function Footer() {
  const reduced = usePrefersReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/5 py-16">
      <div className="ambient-grain absolute inset-0 opacity-40" />
      <div className="container-lux relative">
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <motion.div
            animate={reduced ? undefined : { scale: [1, 1.1, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="grid h-12 w-12 place-items-center rounded-full border border-rose-400/20 bg-rose-500/5"
          >
            <Heart className="h-5 w-5 text-rose-400" fill="rgba(214,90,74,0.3)" strokeWidth={1.5} />
          </motion.div>

          <div>
            <p className="font-display text-2xl text-cream-50">
              {couple.nameOne} <span className="text-rose-400">&amp;</span> {couple.nameTwo}
            </p>
            <p className="mt-2 font-serif text-base italic text-cream-100/55">
              {meta.tagline}
            </p>
          </div>

          <p className="max-w-md font-serif text-sm italic leading-relaxed text-cream-100/40">
            Made with light, patience, and a little code — for the one who makes
            the ordinary glow.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
            data-cursor="hover"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-sans text-xs uppercase tracking-[0.24em] text-cream-100/60 transition-colors hover:border-rose-400/30 hover:text-cream-50"
          >
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            Back to the top
          </button>

          <p className="font-sans text-[11px] tracking-wider text-cream-100/25">
            © {year} · {meta.siteTitle}
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
