import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * A slim progress bar fixed to the top of the viewport that fills
 * as the reader descends through the story.
 */
export function ScrollProgress() {
  const raw = useMotionValue(0);
  const smoothed = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      raw.set(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [raw]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothed, originX: 0, opacity: smoothed }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full bg-gradient-to-r from-rose-400 via-blush-400 to-gold-300 shadow-[0_0_18px_rgba(214,90,74,0.7)]"
    />
  );
}
