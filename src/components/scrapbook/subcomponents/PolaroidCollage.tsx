import { polaroidCollageData } from '../../../data/data';
import { Heart, Play, SkipBack, SkipForward, Pause } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export function PolaroidCollage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLyric, setActiveLyric] = useState("");

  // Scroll visibility observer
  useEffect(() => {
    const section = document.getElementById('polaroid-collage-section');
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsPlaying(entry.isIntersecting);
        });
      },
      { threshold: 0.5 } // Play when 50% of the section is visible
    );

    observer.observe(section);

    return () => {
      observer.unobserve(section);
    };
  }, []);

  // Sync lyrics with the global audio element
  useEffect(() => {
    let animationFrameId: number;
    const updateLyrics = () => {
      const audio = document.getElementById('bg-audio') as HTMLAudioElement;
      if (audio) {
        const currentLyric = polaroidCollageData.lyrics.slice().reverse().find(l => audio.currentTime >= l.time);
        if (currentLyric && currentLyric.text !== activeLyric) {
          setActiveLyric(currentLyric.text);
        }
      }
      animationFrameId = requestAnimationFrame(updateLyrics);
    };

    if (isPlaying) {
      animationFrameId = requestAnimationFrame(updateLyrics);
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, activeLyric]);

  const scrollToPrev = () => {
    const prevSection = document.getElementById('love-letter-section');
    if (prevSection) {
      prevSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="polaroid-collage-section"
      className="relative w-[100vw] h-[100vh] overflow-hidden z-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/ps_background.jpg)' }}
    >


      {/* Synchronized Lyrics (Center Background) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="max-w-lg md:max-w-xl lg:max-w-2xl px-6">
          <p className="font-cursive text-black/80 text-4xl md:text-6xl lg:text-7xl text-center leading-[1.3] drop-shadow-sm transition-opacity duration-700 mix-blend-multiply">
            {activeLyric}
          </p>
        </div>
      </div>
      
      {/* Polaroid 1 (Top left) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0, rotate: -30 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="absolute top-[15%] md:top-[8%] left-[2%] md:left-[8%] z-10" 
      >
        <div className="animate-float" style={{ animationDelay: '0s' }}>
          <div className="group bg-[#f4ebd8]/95 backdrop-blur-[2px] p-2 md:p-4 pb-10 md:pb-14 drop-shadow-[0_15px_25px_rgba(90,40,30,0.3)] shadow-[inset_0_0_20px_rgba(139,115,85,0.15)] w-[140px] md:w-[240px] transform rotate-[-8deg] hover:scale-110 hover:rotate-[-2deg] transition-all duration-500 cursor-pointer border border-[#e8dfcf]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[80px] h-[25px] bg-[#d2ba96]/60 backdrop-blur-sm shadow-sm rotate-[-3deg] z-20 mix-blend-multiply" style={{ clipPath: 'polygon(0 0, 100% 5%, 95% 100%, 5% 95%)' }}></div>
            <div className="overflow-hidden shadow-[inset_0_0_8px_rgba(0,0,0,0.2)] bg-gray-200">
              <motion.img 
                initial={{ filter: 'brightness(2.5) contrast(0.5) sepia(0.5)' }}
                whileInView={{ filter: 'brightness(1) contrast(1.1) sepia(0.15)' }}
                transition={{ duration: 3, ease: 'easeOut', delay: 0.5 }}
                viewport={{ once: true }}
                src={polaroidCollageData.photos[0]} 
                alt="" 
                className="w-full aspect-square object-cover group-hover:sepia-0 transition-transform duration-500" 
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Polaroid 2 (Center left) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0, rotate: 30 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="absolute top-[40%] md:top-[42%] left-[2%] md:left-[12%] z-10" 
      >
        <div className="animate-float" style={{ animationDelay: '1s' }}>
          <div className="group bg-[#f4ebd8]/95 backdrop-blur-[2px] p-2 md:p-4 pb-10 md:pb-14 drop-shadow-[0_15px_25px_rgba(90,40,30,0.3)] shadow-[inset_0_0_20px_rgba(139,115,85,0.15)] w-[140px] md:w-[240px] transform rotate-[6deg] hover:scale-110 hover:rotate-[2deg] transition-all duration-500 cursor-pointer border border-[#e8dfcf]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[90px] h-[28px] bg-[#d2ba96]/60 backdrop-blur-sm shadow-sm rotate-[4deg] z-20 mix-blend-multiply" style={{ clipPath: 'polygon(5% 0, 95% 5%, 100% 100%, 0 95%)' }}></div>
            <div className="overflow-hidden shadow-[inset_0_0_8px_rgba(0,0,0,0.2)] bg-gray-200">
              <motion.img 
                initial={{ filter: 'brightness(2.5) contrast(0.5) sepia(0.5)' }}
                whileInView={{ filter: 'brightness(1) contrast(1.1) sepia(0.15)' }}
                transition={{ duration: 3, ease: 'easeOut', delay: 0.9 }}
                viewport={{ once: true }}
                src={polaroidCollageData.photos[1]} 
                alt="" 
                className="w-full aspect-square object-cover group-hover:sepia-0 transition-transform duration-500" 
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Polaroid 3 (Top right) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0, rotate: 30 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute top-[15%] md:top-[12%] right-[2%] md:right-[10%] z-10" 
      >
        <div className="animate-float" style={{ animationDelay: '0.5s' }}>
          <div className="group bg-[#f4ebd8]/95 backdrop-blur-[2px] p-2 md:p-4 pb-10 md:pb-14 drop-shadow-[0_15px_25px_rgba(90,40,30,0.3)] shadow-[inset_0_0_20px_rgba(139,115,85,0.15)] w-[140px] md:w-[240px] transform rotate-[10deg] hover:scale-110 hover:rotate-[4deg] transition-all duration-500 cursor-pointer border border-[#e8dfcf]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[70px] h-[25px] bg-[#d2ba96]/60 backdrop-blur-sm shadow-sm rotate-[-2deg] z-20 mix-blend-multiply" style={{ clipPath: 'polygon(0 5%, 100% 0, 95% 95%, 5% 100%)' }}></div>
            <div className="overflow-hidden shadow-[inset_0_0_8px_rgba(0,0,0,0.2)] bg-gray-200">
              <motion.img 
                initial={{ filter: 'brightness(2.5) contrast(0.5) sepia(0.5)' }}
                whileInView={{ filter: 'brightness(1) contrast(1.1) sepia(0.15)' }}
                transition={{ duration: 3, ease: 'easeOut', delay: 0.7 }}
                viewport={{ once: true }}
                src={polaroidCollageData.photos[2]} 
                alt="" 
                className="w-full aspect-square object-cover group-hover:sepia-0 transition-transform duration-500" 
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Polaroid 4 (Center right) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0, rotate: -30 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        className="absolute top-[45%] md:top-[48%] right-[2%] md:right-[8%] z-10" 
      >
        <div className="animate-float" style={{ animationDelay: '1.5s' }}>
          <div className="relative group bg-[#f4ebd8]/95 backdrop-blur-[2px] p-2 md:p-4 pb-12 md:pb-16 drop-shadow-[0_15px_25px_rgba(90,40,30,0.3)] shadow-[inset_0_0_20px_rgba(139,115,85,0.15)] w-[140px] md:w-[240px] transform rotate-[-6deg] hover:scale-110 hover:rotate-[-2deg] transition-all duration-500 cursor-pointer border border-[#e8dfcf]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[85px] h-[26px] bg-[#d2ba96]/60 backdrop-blur-sm shadow-sm rotate-[3deg] z-20 mix-blend-multiply" style={{ clipPath: 'polygon(2% 2%, 98% 0, 100% 98%, 0 100%)' }}></div>
            <div className="overflow-hidden shadow-[inset_0_0_8px_rgba(0,0,0,0.2)] bg-gray-200">
              <motion.img 
                initial={{ filter: 'brightness(2.5) contrast(0.5) sepia(0.5)' }}
                whileInView={{ filter: 'brightness(1) contrast(1.1) sepia(0.15)' }}
                transition={{ duration: 3, ease: 'easeOut', delay: 1.1 }}
                viewport={{ once: true }}
                src={polaroidCollageData.photos[3]} 
                alt="" 
                className="w-full aspect-square object-cover group-hover:sepia-0 transition-transform duration-500" 
              />
            </div>
            <span className="absolute bottom-4 left-0 w-full text-center font-cursive text-[#2b2d42]/90 text-xl md:text-2xl mix-blend-multiply opacity-80 rotate-[-2deg]">
              You mean the world to me &lt;3
            </span>
          </div>
        </div>
      </motion.div>




      {/* Back Button */}
      <button 
        onClick={scrollToPrev}
        className="absolute bottom-[6%] left-[6%] font-mono text-white/80 hover:text-white transition-colors z-40 flex items-center gap-2 hover:-translate-x-1 duration-300"
      >
        &lt;&lt; back
      </button>

    </section>
  );
}
