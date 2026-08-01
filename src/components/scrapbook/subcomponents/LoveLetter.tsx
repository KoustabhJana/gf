import { loveLetterData } from '../../../data/data';
import { Quote } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function LoveLetter() {
  const [isVinylSpinning, setIsVinylSpinning] = useState(false);

  useEffect(() => {
    const section = document.getElementById('love-letter-section');
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVinylSpinning(entry.isIntersecting);
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(section);
    return () => observer.unobserve(section);
  }, []);
  const scrollToNext = () => {
    const nextSection = document.getElementById('polaroid-collage-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const paragraphs = loveLetterData.text.split('\n\n');

  return (
    <section 
      id="love-letter-section"
      className="relative w-[100vw] min-h-[100vh] flex flex-col md:flex-row items-center justify-center overflow-x-hidden z-20 py-20 md:py-0"
      style={{ backgroundImage: 'url(/gingham_red.png)', backgroundSize: '400px 400px', backgroundRepeat: 'repeat' }}
    >
      {/* Background Ambience Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <span className="absolute top-[15%] left-[5%] text-5xl opacity-10 animate-float" style={{ animationDelay: '0s' }}>🎵</span>
        <span className="absolute bottom-[20%] left-[45%] text-6xl opacity-10 animate-float" style={{ animationDelay: '1.5s' }}>🎶</span>
        <span className="absolute top-[25%] right-[8%] text-5xl opacity-10 animate-float" style={{ animationDelay: '3s' }}>✨</span>
        <span className="absolute bottom-[10%] right-[30%] text-4xl opacity-[0.08] animate-float" style={{ animationDelay: '2s' }}>💖</span>
        <span className="absolute top-[60%] left-[3%] text-3xl opacity-10 animate-float" style={{ animationDelay: '4s' }}>✨</span>
      </div>

      {/* Left Column (Graphics - 40%) */}
      <div className="w-full md:w-[40%] min-h-[60vh] md:min-h-full flex items-center justify-center relative mb-12 md:mb-0">
        <div className="relative w-[360px] h-[360px] transform scale-75 md:scale-100">
          
          {/* Vinyl Record Wrapper */}
          <motion.div 
            initial={{ opacity: 0, x: -100, rotate: -90 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="absolute top-[10px] left-[10px] w-[340px] h-[340px] z-10 flex items-center justify-center"
          >
            
            {/* The Spinning Record */}
            <div className={`absolute inset-0 bg-[#111] rounded-full border border-gray-800 shadow-[5px_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center ${isVinylSpinning ? 'animate-[spin_3s_linear_infinite]' : ''}`}>
              {/* Grooves */}
              <div className="absolute w-[320px] h-[320px] rounded-full border border-gray-700/30"></div>
              <div className="absolute w-[290px] h-[290px] rounded-full border border-gray-700/20"></div>
              <div className="absolute w-[260px] h-[260px] rounded-full border border-gray-700/30"></div>
              <div className="absolute w-[230px] h-[230px] rounded-full border border-gray-700/20"></div>
              <div className="absolute w-[200px] h-[200px] rounded-full border border-gray-700/30"></div>
              <div className="absolute w-[170px] h-[170px] rounded-full border border-gray-700/20"></div>
              
              {/* Asymmetrical Track Marker (makes spinning obvious) */}
              <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] border-t-2 border-l-2 border-gray-600/10 rounded-full blur-[1px]"></div>
              
              {/* Center Label */}
              <div className="w-[110px] h-[110px] bg-[#d90429] rounded-full flex flex-col items-center justify-center relative shadow-inner overflow-hidden border border-red-900">
                <span className="text-[10px] text-white/80 font-sans tracking-[0.4em] mt-1">VOL. 1</span>
                <div className="w-[20px] h-[20px] bg-cream rounded-full border border-black/20 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] mt-2"></div>
              </div>
            </div>

            {/* Stationary Vinyl Gloss / Lighting Reflection */}
            <div 
              className="absolute inset-0 rounded-full pointer-events-none mix-blend-screen opacity-70" 
              style={{ background: 'conic-gradient(from 20deg, transparent 0deg, rgba(255,255,255,0.2) 30deg, transparent 60deg, transparent 180deg, rgba(255,255,255,0.2) 210deg, transparent 240deg)' }}
            ></div>
          </motion.div>

          {/* Top Left Polaroid */}
          <motion.div 
            initial={{ opacity: 0, scale: 0, rotate: -40 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="absolute -top-[15%] -left-[15%] z-30" 
          >
            <div className="animate-float" style={{ animationDelay: '0s' }}>
            <div className="w-[200px] bg-[#fdfbf7] p-4 pb-12 rotate-[-12deg] drop-shadow-[0_15px_25px_rgba(0,0,0,0.3)] hover:scale-110 hover:rotate-[-5deg] hover:z-40 transition-all duration-500 cursor-pointer overflow-hidden">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[70px] h-[22px] bg-[#e3dac9]/90 backdrop-blur-sm shadow-sm rotate-[-4deg] z-20" style={{ clipPath: 'polygon(0 0, 100% 5%, 95% 100%, 5% 95%)' }}></div>
              <motion.img 
                initial={{ filter: 'brightness(2.5) contrast(0.5) sepia(0.5)' }}
                whileInView={{ filter: 'brightness(1) contrast(1.1) sepia(0.1)' }}
                transition={{ duration: 3, ease: 'easeOut', delay: 0.8 }}
                viewport={{ once: true }}
                src={loveLetterData.photos[0]} 
                alt="" 
                className="w-full aspect-square object-cover" 
              />
            </div>
            </div>
          </motion.div>

          {/* Bottom Right Polaroid */}
          <motion.div 
            initial={{ opacity: 0, scale: 0, rotate: 40 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="absolute -bottom-[15%] -right-[10%] z-30" 
          >
            <div className="animate-float" style={{ animationDelay: '1s' }}>
            <div className="w-[210px] bg-[#fdfbf7] p-4 pb-12 rotate-[8deg] drop-shadow-[0_15px_25px_rgba(0,0,0,0.3)] hover:scale-110 hover:rotate-[2deg] hover:z-40 transition-all duration-500 cursor-pointer overflow-hidden">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[80px] h-[25px] bg-[#e3dac9]/90 backdrop-blur-sm shadow-sm rotate-[5deg] z-20" style={{ clipPath: 'polygon(5% 0, 95% 5%, 100% 100%, 0 95%)' }}></div>
              <motion.img 
                initial={{ filter: 'brightness(2.5) contrast(0.5) sepia(0.5)' }}
                whileInView={{ filter: 'brightness(1) contrast(1.1) sepia(0.1)' }}
                transition={{ duration: 3, ease: 'easeOut', delay: 1 }}
                viewport={{ once: true }}
                src={loveLetterData.photos[1]} 
                alt="" 
                className="w-full aspect-square object-cover" 
              />
            </div>
            </div>
          </motion.div>
          
        </div>
      </div>

      {/* Right Column (Text - 60%) */}
      <div className="w-full md:w-[60%] min-h-[50vh] md:min-h-full flex flex-col items-center justify-center px-4 sm:px-10 md:px-20 relative py-12" style={{ perspective: '1200px' }}>
        
        {/* 3D Floating Wrapper */}
        <motion.div 
          initial={{ opacity: 0, y: 150 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative z-10 w-full max-w-xl" 
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="animate-float">
          
          {/* 3D Tilted Paper Body */}
          <div className="w-full transform [transform:rotateX(8deg)_rotateY(-12deg)_rotateZ(2deg)] hover:[transform:rotateX(2deg)_rotateY(-2deg)_rotateZ(0deg)_scale(1.03)] transition-all duration-700 ease-out drop-shadow-[0_25px_35px_rgba(0,0,0,0.4)] hover:drop-shadow-[0_35px_45px_rgba(0,0,0,0.3)] cursor-pointer">
            
            {/* Top Tape */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-[140px] h-[40px] bg-[#e3dac9]/80 backdrop-blur-[2px] shadow-sm rotate-[-2deg] z-20 mix-blend-multiply" style={{ clipPath: 'polygon(0 0, 100% 5%, 95% 100%, 5% 95%)' }}></div>

            {/* Top Spikes */}
            <div 
              className="w-full h-[15px] drop-shadow-sm"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='15'%3E%3Cpolygon points='0,15 15,0 30,15' fill='%23e6d5b8'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'repeat-x'
              }}
            ></div>

            {/* Paper Body */}
            <div className="bg-[#e6d5b8] px-6 py-6 sm:px-8 md:px-12 md:py-8 relative overflow-hidden shadow-[inset_0_0_60px_rgba(139,115,85,0.2)]">
              
              {/* Realistic Paper Texture (Wrinkles/Noise) */}
              <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/crumpled-paper.png')] mix-blend-multiply pointer-events-none"></div>
              
              {/* Subtle lighting gradient to simulate bent paper */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-black/5 pointer-events-none"></div>

              {/* Background Quote Icon */}
              <div className="absolute top-2 left-4 text-[#d2ba96] z-0 opacity-40 mix-blend-multiply">
                <Quote size={100} fill="currentColor" className="rotate-180" />
              </div>

              {/* Text Content */}
              <div className="relative z-10 mix-blend-multiply">
                <p className="font-cursive text-[#0f2c75] text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6 drop-shadow-[0_1px_1px_rgba(255,255,255,0.5)] tracking-wide mt-2 opacity-90">
                  Happy Girlfriend's Day to the most amazing girl I know...
                </p>
                <div className="font-marker text-[#1c3a87] text-sm sm:text-base md:text-[1.2rem] leading-[1.6] md:leading-[1.8] flex flex-col gap-3 md:gap-4 drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)] opacity-90">
                  {paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Subtle Coffee Ring / Stain */}
              <div className="absolute -bottom-10 -right-10 w-[150px] h-[150px] border-[6px] border-[#8b5a2b] rounded-full opacity-[0.08] mix-blend-multiply filter blur-[2px] pointer-events-none"></div>
            </div>

            {/* Bottom Spikes */}
            <div 
              className="w-full h-[15px] drop-shadow-sm"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='15'%3E%3Cpolygon points='0,0 15,15 30,0' fill='%23e6d5b8'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'repeat-x'
              }}
            ></div>
          </div>
          </div>
        </motion.div>

        {/* Next Button */}
        <button 
          onClick={scrollToNext}
          className="absolute bottom-[5%] right-[5%] font-mono text-charcoal hover:text-crimson transition-colors z-30"
        >
          next &gt;&gt;
        </button>
      </div>
    </section>
  );
}
