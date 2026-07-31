import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Music2, X } from 'lucide-react';
import { song } from '@/data/data';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * A floating, glass music control that sits over the story.
 * Expands to show the track title; collapses to a single pill.
 * Gracefully no-ops when no song file is configured.
 */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = usePrefersReducedMotion();

  const hasSong = Boolean(song.file);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !hasSong) return;
    const onReady = () => setReady(true);
    audio.addEventListener('canplay', onReady);
    audio.volume = 0.55;
    return () => audio.removeEventListener('canplay', onReady);
  }, [hasSong]);

  // Visual-only demo mode: when no song file is set, the control still
  // animates and toggles state, but no audio plays. Keeps the UI alive.
  const togglePlay = () => {
    if (!hasSong) {
      setPlaying((p) => !p);
      return;
    }
    const audio = audioRef.current!;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const toggleMute = () => {
    if (!hasSong) {
      setMuted((m) => !m);
      return;
    }
    const audio = audioRef.current!;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  return (
    <>
      {hasSong && <audio ref={audioRef} src={song.file} loop preload="auto" />}

      <div className="fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-3">
        <AnimatePresence>
          {expanded && hasSong && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card flex max-w-[240px] items-center gap-3 rounded-2xl px-4 py-3"
            >
              <motion.div
                animate={reduced || !playing ? undefined : { rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-rose-500/30 to-gold-400/20"
              >
                <Music2 className="h-4 w-4 text-rose-200" />
              </motion.div>
              <div className="min-w-0">
                <p className="truncate font-sans text-sm text-cream-50">{song.title}</p>
                <p className="truncate font-sans text-[11px] text-cream-100/50">{song.artist}</p>
              </div>
              <button
                onClick={() => setExpanded(false)}
                aria-label="Collapse player"
                className="ml-1 text-cream-100/40 transition-colors hover:text-cream-50"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="glass-card flex items-center gap-1 rounded-full p-1.5 pl-2"
        >
          <button
            onClick={togglePlay}
            aria-label={playing ? 'Pause' : 'Play'}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-blush-500 text-cream-50 shadow-[0_8px_24px_-8px_rgba(214,90,74,0.7)]"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
            {!reduced && playing && (
              <motion.span
                className="absolute inset-0 rounded-full border border-rose-300/50"
                animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
          </button>

          <button
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="grid h-9 w-9 place-items-center rounded-full text-cream-100/70 transition-colors hover:bg-white/5 hover:text-cream-50"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {hasSong && (
            <button
              onClick={() => setExpanded((e) => !e)}
              aria-label="Show track"
              className="grid h-9 w-9 place-items-center rounded-full text-cream-100/70 transition-colors hover:bg-white/5 hover:text-cream-50"
            >
              <Music2 className="h-4 w-4" />
            </button>
          )}
        </motion.div>
      </div>
    </>
  );
}
