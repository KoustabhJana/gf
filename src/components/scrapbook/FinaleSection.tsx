import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export function FinaleSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      id="finale-section"
      className="relative w-[100vw] h-[100vh] flex flex-col items-center justify-center overflow-hidden z-20 bg-cover bg-center"
      style={{ backgroundImage: 'url(/finale_background.jpg)' }}
    >
      {/* 3D Playing Card Container */}
      <motion.div 
        initial={{ opacity: 0, y: 100, rotate: -5 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="group relative w-[260px] sm:w-[280px] md:w-[320px] h-[370px] sm:h-[400px] md:h-[450px] [perspective:1200px] cursor-pointer"
      >
        
        {/* Flipping Inner Wrapper */}
        <div className="relative w-full h-full transition-transform duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-[0_20px_40px_rgba(0,0,0,0.3)] rounded-[20px]">
          
          {/* Card Back (Initially Visible Collage) */}
          <div 
            className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-[20px] bg-cover bg-center border-[12px] border-white flex items-center justify-center"
            style={{ backgroundImage: 'url(/card_front.jpg)' }}
          >
            {/* Subtle inner shadow to give depth to the white border */}
            <div className="absolute inset-0 shadow-[inset_0_0_10px_rgba(0,0,0,0.2)] rounded-lg pointer-events-none z-0"></div>
            
            {/* "Guess What's Inside" Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 rotate-[-4deg] flex flex-col items-center justify-center transform hover:scale-105 transition-transform duration-300 w-full px-4 pointer-events-none">
              <span className="font-cursive text-4xl md:text-[4rem] text-black text-center leading-[1.2] mix-blend-multiply opacity-90 drop-shadow-[0_2px_10px_rgba(255,255,255,0.6)]">
                Guess<br/>what's<br/>inside...
              </span>
            </div>
          </div>

          {/* Card Front (Revealed on Flip - The Lucky Card) */}
          <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[#fdfbf7] rounded-[20px] flex items-center justify-center border border-gray-200 shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]">
            {/* Top Left Details */}
            <div className="absolute top-4 left-4 flex flex-col items-center text-crimson drop-shadow-sm">
              <span className="font-serif text-3xl md:text-4xl font-bold leading-none">A</span>
              <Heart size={20} fill="currentColor" className="mt-1" />
            </div>

            {/* Bottom Right Details (Inverted) */}
            <div className="absolute bottom-4 right-4 flex flex-col items-center text-crimson rotate-180 drop-shadow-sm">
              <span className="font-serif text-3xl md:text-4xl font-bold leading-none">A</span>
              <Heart size={20} fill="currentColor" className="mt-1" />
            </div>

            {/* Card Overlay Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center rotate-[-15deg] w-[220px]">
              <span className="font-cursive text-charcoal text-4xl text-center leading-tight drop-shadow-sm">you are my lucky card</span>
              <svg className="w-12 h-12 mt-2 drop-shadow-sm" viewBox="0 0 100 100" fill="none" stroke="#2b2d42" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M50 85C50 85 15 60 15 40C15 25 35 15 50 35C65 15 85 25 85 40C85 60 50 85 50 85Z" />
              </svg>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Restart Button */}
      <motion.button 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        onClick={scrollToTop}
        className="absolute bottom-[10%] left-1/2 -translate-x-1/2 font-mono text-charcoal hover:text-crimson transition-colors text-lg drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)] bg-white/40 px-4 py-1 rounded backdrop-blur-sm"
      >
        &lt;restart&gt;
      </motion.button>

    </section>
  );
}
