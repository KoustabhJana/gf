import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * A soft glow that follows the cursor on desktop, plus click ripples.
 * Disabled on touch devices and when reduced motion is requested.
 *
 * Two separate effects are used deliberately:
 *   Effect 1 — detects pointer capability and sets `enabled`
 *   Effect 2 — runs AFTER re-render (so refs are mounted) to wire listeners
 */
export function CursorGlow() {
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Effect 1: capability check — runs once, sets enabled flag
  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (fine) {
      setEnabled(true);
      document.body.classList.add('custom-cursor');
    }
    return () => {
      document.body.classList.remove('custom-cursor');
    };
  }, [reduced]);

  // Effect 2: wire up listeners — only after enabled=true causes a re-render
  // so dotRef / ringRef are guaranteed non-null
  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      const target = e.target as HTMLElement | null;
      setHovering(
        !!target?.closest('a, button, [data-cursor="hover"], input, [role="button"]'),
      );
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    const spawnRipple = (e: PointerEvent) => {
      const r = document.createElement('div');
      r.className =
        'pointer-events-none fixed z-[9998] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose-400/60';
      r.style.left = `${e.clientX}px`;
      r.style.top = `${e.clientY}px`;
      r.style.transition = 'transform 700ms cubic-bezier(.2,.8,.2,1), opacity 700ms ease';
      document.body.appendChild(r);
      requestAnimationFrame(() => {
        r.style.transform = 'translate(-50%, -50%) scale(14)';
        r.style.opacity = '0';
      });
      setTimeout(() => r.remove(), 750);
    };

    loop();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', spawnRipple, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', spawnRipple);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-rose-200 mix-blend-screen"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border transition-[width,height,border-color,background-color] duration-300"
        style={{
          width: hovering ? 56 : 34,
          height: hovering ? 56 : 34,
          borderColor: hovering
            ? 'rgba(223,189,108,0.7)'
            : 'rgba(243,176,164,0.45)',
          backgroundColor: hovering
            ? 'rgba(223,189,108,0.08)'
            : 'transparent',
        }}
      />
    </>
  );
}
