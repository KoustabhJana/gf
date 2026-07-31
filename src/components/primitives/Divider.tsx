import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

/**
 * Ornamental divider — a thin gold line with a breathing heart.
 */
export function Divider({ className = '' }: { className?: string }) {
  return (
    <div
      role="presentation"
      className={`divider-ornate my-12 select-none ${className}`}
    >
      <span className="gold-line h-px w-16 sm:w-28" />
      <motion.span
        animate={{ scale: [1, 1.18, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="text-rose-400"
      >
        <Heart className="h-3.5 w-3.5 fill-rose-400/40" strokeWidth={1.5} />
      </motion.span>
      <span className="gold-line h-px w-16 sm:w-28" />
    </div>
  );
}
