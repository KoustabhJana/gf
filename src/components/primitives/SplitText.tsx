import { motion, type Variants } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Render as this HTML tag — always wraps in a div for animation tracking */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'p';
  byWord?: boolean;
}

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  span: motion.span,
  p: motion.p,
} as const;

const PLAIN_TAGS = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  span: 'span',
  p: 'p',
} as const;

/**
 * Character-by-character (or word-by-word) animated heading reveal.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.03,
  as = 'h2',
  byWord = false,
}: SplitTextProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    const Tag = PLAIN_TAGS[as];
    return (
      <Tag className={className} ref={ref as never}>
        {text}
      </Tag>
    );
  }

  const MotionTag = MOTION_TAGS[as];
  const units = byWord ? text.split(' ') : text.split('');

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: '0.4em', scale: 0.94 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      variants={container}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      aria-label={text}
    >
      {units.map((unit, i) => (
        <span key={i} className="inline-block" aria-hidden="true">
          <motion.span className="inline-block" variants={child}>
            {unit === ' ' ? '\u00A0' : unit}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
