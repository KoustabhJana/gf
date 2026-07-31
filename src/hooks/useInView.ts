import { useEffect, useRef, useState } from 'react';

interface Options extends IntersectionObserverInit {
  /** Trigger only once, then stop observing. */
  once?: boolean;
}

/**
 * Observe an element and report when it enters the viewport.
 * Used to drive the scroll-reveal animations across every section.
 */
export function useInView<T extends Element = HTMLDivElement>({
  once = true,
  root = null,
  rootMargin = '0px 0px -12% 0px',
  threshold = 0.18,
}: Options = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setInView(false);
        }
      },
      { root, rootMargin, threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, root, rootMargin, threshold]);

  return { ref, inView };
}
