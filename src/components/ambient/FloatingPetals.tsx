import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Petal {
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
  rotate: number;
  rotateSpeed: number;
  opacity: number;
}

/**
 * Floating flower petals + hearts drifting down the screen.
 * Purely decorative, respects reduced motion.
 */
export function FloatingPetals({ count = 14 }: { count?: number }) {
  const reduced = usePrefersReducedMotion();

  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 14 + Math.random() * 12,
        size: 8 + Math.random() * 14,
        drift: (Math.random() - 0.5) * 160,
        rotate: Math.random() * 360,
        rotateSpeed: (Math.random() - 0.5) * 240,
        opacity: 0.25 + Math.random() * 0.4,
      })),
    [count],
  );

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
    >
      {petals.map((p, i) => (
        <motion.div
          key={i}
          className="absolute top-[-40px]"
          style={{ left: `${p.left}%` }}
          initial={{ y: -40, x: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, p.drift, 0],
            opacity: [0, p.opacity, p.opacity, 0],
            rotate: [p.rotate, p.rotate + p.rotateSpeed],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <PetalShape size={p.size} heart={i % 3 === 0} />
        </motion.div>
      ))}
    </div>
  );
}

function PetalShape({ size, heart }: { size: number; heart: boolean }) {
  if (heart) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 21s-7.5-4.6-10-9.2C.6 8.4 2.4 5 5.8 5c2 0 3.4 1.2 4.2 2.6C10.8 6.2 12.2 5 14.2 5 17.6 5 19.4 8.4 18 11.8 15.5 16.4 12 21 12 21z"
          fill="rgba(214,90,74,0.55)"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size * 0.66} viewBox="0 0 24 16" fill="none">
      <path
        d="M12 0C8 4 2 6 0 8c2 2 8 4 12 8 4-4 10-6 12-8-2-2-8-4-12-8z"
        fill="rgba(223,189,108,0.4)"
      />
    </svg>
  );
}
