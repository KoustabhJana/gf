import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { NavBar } from './components/NavBar';
import { HeroSection } from './components/scrapbook/HeroSection';
import { FavoritePerson } from './components/scrapbook/FavoritePerson';
import { InteractiveBouquets } from './components/scrapbook/InteractiveBouquets';
import { LoveLetter } from './components/scrapbook/subcomponents/LoveLetter';
import { PolaroidCollage } from './components/scrapbook/subcomponents/PolaroidCollage';
import { Certificate } from './components/scrapbook/subcomponents/Certificate';
import { FinaleSection } from './components/scrapbook/FinaleSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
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

    const st = ScrollTrigger.create({
      trigger: "#finale-section",
      start: "top center",
      onEnter: () => gsap.to("#global-navbar", { autoAlpha: 0, duration: 0.3 }),
      onLeaveBack: () => gsap.to("#global-navbar", { autoAlpha: 1, duration: 0.3 })
    });

    return () => {
      lenis.destroy();
      st.kill();
    };
  }, []);

  return (
    <div className="w-full bg-cream text-charcoal font-sans overflow-hidden">
      <NavBar />
      <HeroSection />
      <FavoritePerson />
      <InteractiveBouquets />
      <LoveLetter />
      <PolaroidCollage />
      <Certificate />
      <FinaleSection />
    </div>
  );
}
