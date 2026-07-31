import { useState, useCallback } from 'react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { LoadingScreen } from '@/components/LoadingScreen';
import { LockScreen } from '@/components/LockScreen';
import { Hero } from '@/components/Hero';
import { Counter } from '@/components/Counter';
import { Timeline } from '@/components/Timeline';
import { Gallery } from '@/components/Gallery';
import { LoveLetter } from '@/components/LoveLetter';
import { MemoryWall } from '@/components/MemoryWall';
import { Reasons } from '@/components/Reasons';
import { Surprise } from '@/components/Surprise';
import { Footer } from '@/components/Footer';
import { MusicPlayer } from '@/components/MusicPlayer';
import { ParticleField } from '@/components/ambient/ParticleField';
import { FloatingPetals } from '@/components/ambient/FloatingPetals';
import { CursorGlow } from '@/components/ambient/CursorGlow';
import { ScrollProgress } from '@/components/ambient/ScrollProgress';

type Phase = 'loading' | 'locked' | 'unlocked';

export default function App() {
  const [phase, setPhase] = useState<Phase>('loading');

  const finishLoading = useCallback(() => setPhase('locked'), []);
  const unlock = useCallback(() => setPhase('unlocked'), []);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen bg-ink-950 text-cream-100 antialiased">
        {/* ambient layers — present throughout */}
        <div className="ambient-grain pointer-events-none fixed inset-0 z-0" />
        <ParticleField />
        <FloatingPetals count={12} />
        <CursorGlow />
        <ScrollProgress />

        <LoadingScreen onDone={finishLoading} />

        {phase === 'locked' && <LockScreen onUnlock={unlock} />}

        {phase === 'unlocked' && (
          <main className="relative z-10">
            <Hero
              onEnter={() =>
                document
                  .getElementById('story')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            />
            <div id="story">
              <Counter />
              <Timeline />
              <Gallery />
              <LoveLetter />
              <MemoryWall />
              <Reasons />
              <Surprise />
            </div>
            <Footer />
          </main>
        )}

        {phase === 'unlocked' && <MusicPlayer />}
      </div>
    </ErrorBoundary>
  );
}
