import { useRef } from 'react';
import { heroData } from '../../data/data';
import { Pin, Star, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Magnetic } from '../primitives/Magnetic';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToNext = () => {
    const nextSection = document.getElementById('favorite-person-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef}
      id="hero-section"
      className="relative w-[100vw] h-[100vh] flex items-center justify-center overflow-hidden z-10 bg-cover bg-center"
      style={{ backgroundImage: 'url(/hero_background.jpg)' }}
    >

      {/* Center Card Container (Transparent) */}
      <motion.div 
        initial={{ opacity: 0, y: 50, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-transparent w-[85vw] md:w-[70vw] h-[75vh] flex flex-col items-center justify-center rounded-sm transform transition-all duration-700 hover:rotate-0"
      >
        
        {/* Tape on top corners */}
        <div className="absolute -top-3 -left-5 w-[90px] h-[28px] bg-white/70 backdrop-blur-sm shadow-sm rotate-[-12deg] z-20" style={{ clipPath: 'polygon(0 0, 100% 5%, 95% 100%, 5% 95%)' }}></div>
        <div className="absolute -top-3 -right-5 w-[90px] h-[28px] bg-white/70 backdrop-blur-sm shadow-sm rotate-[12deg] z-20" style={{ clipPath: 'polygon(5% 0, 95% 5%, 100% 100%, 0 95%)' }}></div>

        {/* Main Typography */}
        <h1 className="text-crimson font-cursive text-[4.5rem] md:text-[6.5rem] lg:text-[7.5rem] leading-[1.1] text-center z-10 drop-shadow-sm px-8">
          Happy <br />
          Girlfriend's Day, <br />
          my love
        </h1>

        {/* Left Photo Booth Strip */}
        <motion.div 
          initial={{ opacity: 0, x: -50, rotate: -15 }}
          whileInView={{ opacity: 1, x: 0, rotate: -6 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="group absolute -left-[5%] md:-left-[6%] top-[15%] md:top-[10%] flex flex-col w-[150px] md:w-[210px] bg-[#fcfbf9] p-2 md:p-3 pb-8 md:pb-10 gap-2 md:gap-3 drop-shadow-[0_15px_25px_rgba(0,0,0,0.15)] z-20 hover:scale-105 hover:rotate-[-2deg] hover:z-40 transition-all duration-500 cursor-pointer border border-[#eaeaea]"
        >
          {/* Masking Tape */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[70px] h-[24px] bg-[#e3dac9]/95 backdrop-blur-sm shadow-sm rotate-[-3deg] z-30" style={{ clipPath: 'polygon(0 5%, 100% 0, 95% 95%, 5% 100%)' }}></div>
          
          {heroData.leftStrip.slice(0, 3).map((src, i) => (
            <div key={i} className="overflow-hidden shadow-[inset_0_0_4px_rgba(0,0,0,0.1)]">
              <img src={src} className="w-full h-[130px] md:h-[186px] object-fill sepia-[0.25] contrast-[1.1] group-hover:sepia-0 transition-all duration-500 hover:scale-110 cursor-pointer" alt="" />
            </div>
          ))}
          
          {/* Cute scribble at bottom */}
          <div className="absolute bottom-3 left-0 w-full flex justify-center opacity-80">
             <Heart fill="#d90429" color="#d90429" size={18} className="drop-shadow-sm" />
          </div>
        </motion.div>

        {/* Right Photo Booth Strip */}
        <motion.div 
          initial={{ opacity: 0, x: 50, rotate: 15 }}
          whileInView={{ opacity: 1, x: 0, rotate: 7 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="group absolute -right-[5%] md:-right-[6%] top-[8%] md:top-[5%] flex flex-col w-[150px] md:w-[210px] bg-[#fcfbf9] p-2 md:p-3 pb-8 md:pb-10 gap-2 md:gap-3 drop-shadow-[0_15px_25px_rgba(0,0,0,0.15)] z-20 hover:scale-105 hover:rotate-[2deg] hover:z-40 transition-all duration-500 cursor-pointer border border-[#eaeaea]"
        >
          {/* Masking Tape */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[65px] h-[24px] bg-[#e3dac9]/95 backdrop-blur-sm shadow-sm rotate-[4deg] z-30" style={{ clipPath: 'polygon(5% 0, 95% 5%, 100% 100%, 0 95%)' }}></div>
          
          {heroData.rightStrip.slice(0, 3).map((src, i) => (
            <div key={i} className="overflow-hidden shadow-[inset_0_0_4px_rgba(0,0,0,0.1)]">
              <img src={src} className="w-full h-[130px] md:h-[186px] object-fill sepia-[0.25] contrast-[1.1] group-hover:sepia-0 transition-all duration-500 hover:scale-110 cursor-pointer" alt="" />
            </div>
          ))}

          {/* Cute text at bottom */}
          <div className="absolute bottom-2 left-0 w-full flex justify-center opacity-80">
             <span className="font-cursive text-[#d90429] text-xl drop-shadow-sm">us.</span>
          </div>
        </motion.div>

        {/* P.S. Sticker */}
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.95, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="absolute top-[8%] md:top-[12%] right-[2%] md:right-[15%] rotate-[-6deg] z-30 scale-75 md:scale-100"
        >
          <Magnetic intensity={0.4}>
            <div className="bg-[#f4ebd8] px-5 py-2 drop-shadow-[0_5px_15px_rgba(0,0,0,0.15)] border-l-4 border-r-4 border-[#e3d5bb] hover:rotate-[6deg] hover:scale-110 transition-transform duration-500 cursor-pointer">
              <span className="font-marker text-charcoal text-xl tracking-wide"><b>I love u</b></span>
            </div>
          </Magnetic>
        </motion.div>

        {/* Favorite Person Sticker */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="absolute bottom-[20%] md:bottom-[16%] right-[2%] md:right-[10%] rotate-[8deg] z-30 scale-75 md:scale-100"
        >
          <Magnetic intensity={0.3}>
            <div className="bg-white/95 backdrop-blur-sm px-6 py-4 rounded-3xl border border-gray-100 drop-shadow-[0_10px_20px_rgba(0,0,0,0.1)] flex flex-col items-center hover:-translate-y-2 hover:rotate-[-4deg] transition-transform duration-500 cursor-pointer">
              <Heart fill="#ff4d6d" color="#ff4d6d" size={28} className="mb-2 drop-shadow-sm animate-pulse" />
              <span className="font-sans text-charcoal font-semibold tracking-wide">my favorite person</span>
            </div>
          </Magnetic>
        </motion.div>

        {/* Star Sticker */}
        <motion.div 
          initial={{ opacity: 0, rotate: -45, scale: 0 }}
          whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="absolute bottom-[15%] md:bottom-[12%] left-[2%] md:left-[15%] text-[#ff2a55] z-30 animate-float scale-75 md:scale-100"
        >
          <Magnetic intensity={0.6}>
            <div className="hover:scale-125 hover:rotate-[45deg] transition-all duration-500 cursor-pointer">
              <Star fill="currentColor" size={56} className="drop-shadow-[0_5px_15px_rgba(255,42,85,0.4)]" />
            </div>
          </Magnetic>
        </motion.div>

        {/* Next Button */}
        <motion.button 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.5 }}
          onClick={scrollToNext}
          className="absolute bottom-[6%] left-1/2 -translate-x-1/2 font-mono text-gray-500 hover:text-crimson transition-colors z-30 hover:-translate-y-1 duration-300 flex items-center gap-2"
        >
          next &gt;&gt;
        </motion.button>

      </motion.div>
    </section>
  );
}
