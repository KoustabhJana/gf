import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { gallery, type GalleryImage } from '@/data/data';
import { Reveal } from '@/components/primitives/Reveal';
import { SplitText } from '@/components/primitives/SplitText';
import { Divider } from '@/components/primitives/Divider';
import { SmartImage } from '@/components/primitives/SmartImage';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const spanClass: Record<NonNullable<GalleryImage['span']>, string> = {
  tall: 'row-span-2',
  wide: 'sm:col-span-2',
  square: '',
};

/**
 * A masonry-style gallery with hover zoom, blur-up images, a lightbox,
 * keyboard navigation, and swipe support on touch devices.
 */
export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % gallery.length)),
    [],
  );
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length)),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close, next, prev]);

  // swipe
  useEffect(() => {
    if (active === null) return;
    let startX = 0;
    const onStart = (e: TouchEvent) => (startX = e.touches[0].clientX);
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx < -40) next();
      else if (dx > 40) prev();
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [active, next, prev]);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-lux">
        <Reveal className="text-center">
          <p className="eyebrow">Frozen in light</p>
          <SplitText
            as="h2"
            text="Our Gallery"
            className="mt-4 font-display text-4xl text-cream-50 sm:text-5xl"
          />
        </Reveal>

        <Divider />

        <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {gallery.map((img, i) => (
            <GalleryTile
              key={i}
              img={img}
              index={i}
              onOpen={() => setActive(i)}
              reduced={reduced}
            />
          ))}
        </div>
      </div>

      <Lightbox active={active} onClose={close} onNext={next} onPrev={prev} reduced={reduced} />
    </section>
  );
}

function GalleryTile({
  img,
  index,
  onOpen,
  reduced,
}: {
  img: GalleryImage;
  index: number;
  onOpen: () => void;
  reduced: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-cursor="hover"
      initial={reduced ? false : { opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduced ? undefined : { y: -5 }}
      className={`group relative overflow-hidden rounded-2xl border border-white/5 ${
        img.span ? spanClass[img.span] : ''
      }`}
      aria-label={`Open photo: ${img.caption}`}
    >
      <SmartImage
        src={img.src}
        alt={img.caption}
        className="h-full w-full"
        imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 transition-opacity duration-500 group-hover:ring-rose-300/30" />

      <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="font-serif text-sm italic leading-snug text-cream-50 text-pretty">
          {img.caption}
        </p>
      </div>

      <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-ink-950/40 text-cream-50 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
        <Expand className="h-4 w-4" />
      </span>
    </motion.button>
  );
}

function Lightbox({
  active,
  onClose,
  onNext,
  onPrev,
  reduced,
}: {
  active: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  reduced: boolean;
}) {
  const open = active !== null;
  const img = open ? gallery[active!] : null;

  return (
    <AnimatePresence>
      {open && img && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[120] grid place-items-center bg-ink-950/90 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-cream-50 transition-colors hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            aria-label="Previous"
            className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-white/5 text-cream-50 transition-colors hover:bg-white/10 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            aria-label="Next"
            className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-white/5 text-cream-50 transition-colors hover:bg-white/10 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <motion.div
            key={active}
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-h-[85vh] max-w-4xl px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <SmartImage
              src={img.src}
              alt={img.caption}
              className="max-h-[78vh] rounded-2xl border border-white/10 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
            />
            <p className="mt-4 text-center font-serif text-base italic text-cream-100/80">
              {img.caption}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
