import { useRef } from 'react';
import { favoritePersonData } from '../../data/data';
import { CornerRightDown, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Magnetic } from '../primitives/Magnetic';

const backgroundStickers = [
  { id: 1, emoji: '🎀', top: '15%', left: '10%', rotate: '-15deg', size: 'text-4xl md:text-6xl' },
  { id: 2, emoji: '🌸', top: '25%', left: '85%', rotate: '20deg', size: 'text-3xl md:text-5xl' },
  { id: 3, emoji: '🦋', top: '65%', left: '15%', rotate: '-10deg', size: 'text-3xl md:text-5xl' },
  { id: 4, emoji: '✨', top: '10%', left: '75%', rotate: '5deg', size: 'text-2xl md:text-4xl' },
  { id: 5, emoji: '🍓', top: '80%', left: '20%', rotate: '-25deg', size: 'text-3xl md:text-5xl' },
  { id: 6, emoji: '💖', top: '45%', left: '8%', rotate: '15deg', size: 'text-4xl md:text-6xl' },
  { id: 7, emoji: '🧁', top: '75%', left: '82%', rotate: '12deg', size: 'text-4xl md:text-6xl' },
  { id: 8, emoji: '💄', top: '35%', left: '22%', rotate: '-18deg', size: 'text-3xl md:text-5xl' },
  { id: 9, emoji: '💅', top: '12%', left: '35%', rotate: '25deg', size: 'text-3xl md:text-5xl' },
  { id: 10, emoji: '🧸', top: '85%', left: '65%', rotate: '-15deg', size: 'text-4xl md:text-6xl' },
  { id: 11, emoji: '💌', top: '55%', left: '90%', rotate: '10deg', size: 'text-3xl md:text-5xl' },
  { id: 12, emoji: '🛍️', top: '22%', left: '60%', rotate: '-5deg', size: 'text-4xl md:text-6xl' },
  { id: 13, emoji: '💍', top: '88%', left: '40%', rotate: '15deg', size: 'text-3xl md:text-5xl' },
  { id: 14, emoji: '🌺', top: '48%', left: '25%', rotate: '-20deg', size: 'text-4xl md:text-6xl' },
  { id: 15, emoji: '🍒', top: '32%', left: '72%', rotate: '22deg', size: 'text-3xl md:text-5xl' },
];

export function FavoritePerson() {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToNext = () => {
    const nextSection = document.getElementById('interactive-bouquets-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef} 
      id="favorite-person-section"
      className="relative w-[100vw] h-[100vh] bg-gingham flex items-center justify-center overflow-hidden z-20"
    >
      
      {/* Background Stickers */}
      {backgroundStickers.map((sticker) => (
        <div 
          key={sticker.id}
          className="absolute z-10 pointer-events-none gsap-parallax"
          style={{ top: sticker.top, left: sticker.left, width: 0, height: 0 }}
          data-speed={(Math.random() * 0.15 + 0.05).toFixed(2)}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 0.85, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: sticker.id * 0.05 }}
            className={`absolute ${sticker.size} drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)]`}
            style={{ transformOrigin: 'center center' }}
          >
            <div className="animate-float" style={{ transform: `rotate(${sticker.rotate})`, animationDelay: `${sticker.id * 0.3}s` }}>
              {sticker.emoji}
            </div>
          </motion.div>
        </div>
      ))}

      {/* Central Image Container (Polaroid) */}
      <motion.div 
        initial={{ opacity: 0, y: 80, rotate: -3 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="relative bg-white p-4 pb-16 md:p-6 md:pb-24 w-[90vw] md:w-[650px] lg:w-[750px] shadow-[0_10px_30px_rgba(0,0,0,0.25)] z-20 flex flex-col items-center"
      >
        
        {/* Top Label Sticker */}
        <div className="absolute -top-[70px] flex items-end gap-2 text-crimson z-30">
          <span className="font-cursive text-5xl md:text-6xl tracking-wide">Favorite person</span>
          <CornerRightDown size={40} strokeWidth={2} className="mb-2 -ml-2" />
        </div>

        {/* Top Masking Tape */}
        <div className="absolute -top-4 w-[120px] h-[35px] bg-[#e3dac9] opacity-90 shadow-sm border-l border-r border-[#d3cabc] rotate-[2deg] z-30" style={{ clipPath: 'polygon(2% 0, 98% 2%, 100% 98%, 0 100%)' }}></div>

        {/* Photo */}
        <img 
          src={favoritePersonData.photo} 
          alt="Favorite Person"
          className="w-full h-auto bg-gray-100 border border-gray-200"
        />
        
        {/* Bottom Left Proper Sticker */}
        <motion.div 
          initial={{ opacity: 0, scale: 0, rotate: -45 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="absolute -bottom-[30px] md:-bottom-[40px] -left-[20px] md:-left-[40px] z-[35] scale-75 md:scale-110 origin-bottom-left"
        >
          <Magnetic intensity={0.4}>
            <div className="bg-white p-2 rounded-3xl border-[3px] border-white drop-shadow-[0_8px_16px_rgba(0,0,0,0.25)] flex items-center justify-center transform preserve-3d hover:rotate-[-8deg] hover:scale-110 transition-transform duration-500 cursor-pointer">
              <img 
                src="/red_bow.jpg" 
                alt="Red Bow Sticker" 
                className="w-[90px] md:w-[120px] h-[90px] md:h-[120px] object-contain drop-shadow-sm mix-blend-multiply"
              />
            </div>
          </Magnetic>
        </motion.div>

        {/* Bottom Right Sticker */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -5 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="absolute -bottom-[10px] md:-bottom-[15px] -right-[15px] md:-right-[30px] z-30 scale-75 md:scale-125 origin-bottom-right"
        >
          <Magnetic intensity={0.5}>
            <div className="flex flex-col items-center hover:rotate-[8deg] hover:scale-110 transition-transform duration-500 cursor-pointer">
              {/* Torn Paper Text */}
              <div className="bg-white px-4 py-2 shadow-md border border-gray-100 transform -skew-x-2">
                <span className="font-mono text-charcoal font-bold text-lg md:text-xl">"You're mine"</span>
              </div>
              {/* Heart & Kiss */}
              <div className="relative mt-2">
                <Heart size={56} stroke="#ff4d6d" strokeWidth={1.5} fill="transparent" className="drop-shadow-sm" />
                <span className="absolute top-[30%] left-[20%] text-crimson text-4xl rotate-[20deg] drop-shadow-md">💋</span>
              </div>
            </div>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Next Button */}
      <button 
        onClick={scrollToNext}
        className="absolute right-[10%] font-mono text-charcoal hover:text-crimson transition-colors z-30 text-lg"
      >
        next &gt;&gt;
      </button>

    </section>
  );
}
