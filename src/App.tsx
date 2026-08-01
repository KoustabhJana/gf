import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { HeroSection } from './components/scrapbook/HeroSection';
import { FavoritePerson } from './components/scrapbook/FavoritePerson';
import { InteractiveBouquets } from './components/scrapbook/InteractiveBouquets';
import { LoveLetter } from './components/scrapbook/subcomponents/LoveLetter';
import { PolaroidCollage } from './components/scrapbook/subcomponents/PolaroidCollage';
import { Certificate } from './components/scrapbook/subcomponents/Certificate';
import { FinaleSection } from './components/scrapbook/FinaleSection';
import { ImageEditorModal } from './components/primitives/ImageEditorModal';
import { CinematicOverlay } from './components/primitives/CinematicOverlay';
import { Volume2, VolumeX } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [globalEditingImage, setGlobalEditingImage] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStartedPlaying, setHasStartedPlaying] = useState(false);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'img') {
        const img = target as HTMLImageElement;
        // Do not trigger if clicking an image inside the modal itself or if it has no-editor class
        if (!target.closest('.memory-editor-modal') && !target.closest('.no-editor')) {
           setGlobalEditingImage(img.src);
        }
      }
    };
    
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  // Global Audio Autoplay Handler
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!hasStartedPlaying) {
        const audio = document.getElementById('bg-audio') as HTMLAudioElement;
        if (audio) {
          audio.volume = 0.5; // Start at 50% volume for pleasant entry
          audio.play().then(() => {
            setHasStartedPlaying(true);
          }).catch(err => console.log("Audio autoplay failed:", err));
        }
      }
    };

    // Attach to common first-interaction events
    document.addEventListener('click', handleFirstInteraction, { once: true });
    document.addEventListener('touchstart', handleFirstInteraction, { once: true });
    document.addEventListener('scroll', handleFirstInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
      document.removeEventListener('scroll', handleFirstInteraction);
    };
  }, [hasStartedPlaying]);

  const toggleMute = () => {
    const audio = document.getElementById('bg-audio') as HTMLAudioElement;
    if (audio) {
      audio.muted = !audio.muted;
      setIsMuted(audio.muted);
    }
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // GSAP Global Parallax Engine
  useEffect(() => {
    const parallaxElements = document.querySelectorAll('.gsap-parallax');
    
    parallaxElements.forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-speed') || '0.5');
      
      gsap.to(el, {
        y: (i, target) => -ScrollTrigger.maxScroll(window) * target.dataset.speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="w-full bg-cream text-charcoal font-sans overflow-x-hidden">
      
      {/* Global Cinematic Dust & Leaks */}
      <CinematicOverlay />
      
      {/* Global Background Audio */}
      <audio id="bg-audio" src="/enna_sona.m4a" loop preload="auto" />

      {/* Floating Audio Controls */}
      <button 
        onClick={toggleMute}
        className={`fixed bottom-6 right-6 z-[100] p-3 rounded-full backdrop-blur-md border border-white/20 shadow-lg transition-all duration-300 ${hasStartedPlaying ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${isMuted ? 'bg-red-500/80 text-white' : 'bg-white/80 text-charcoal'}`}
        aria-label="Toggle Mute"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      <HeroSection />
      <FavoritePerson />
      <InteractiveBouquets />
      <LoveLetter />
      <PolaroidCollage />
      <Certificate />
      <FinaleSection />
      
      {/* Global Image Editor */}
      <ImageEditorModal 
        isOpen={!!globalEditingImage} 
        imageUrl={globalEditingImage} 
        onClose={() => setGlobalEditingImage(null)} 
      />

      <style>{`
        img:not(.memory-editor-modal img) {
          cursor: pointer;
          transition: transform 0.2s ease;
        }
      `}</style>
    </div>
  );
}
