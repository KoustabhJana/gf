import { useState } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/**
 * Image with blur-up loading and a skeleton shimmer placeholder.
 * Lazily fades from blurred to sharp once decoded.
 */
export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const reduced = usePrefersReducedMotion();

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && <div className="img-skeleton absolute inset-0" aria-hidden="true" />}

      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        initial={reduced ? false : { opacity: 0, scale: 1.08, filter: 'blur(18px)' }}
        animate={
          reduced
            ? undefined
            : loaded
              ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
              : undefined
        }
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
