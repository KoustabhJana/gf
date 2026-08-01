import { useRef } from 'react';
import { favoritePersonData } from '../../data/data';
import { CornerRightDown, Heart } from 'lucide-react';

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
      
      {/* Central Image Container (Polaroid) */}
      <div className="relative bg-white p-4 pb-20 w-[450px] shadow-[0_10px_25px_rgba(0,0,0,0.2)] z-20 flex flex-col items-center">
        
        {/* Top Label Sticker */}
        <div className="absolute -top-[70px] flex items-end gap-2 text-crimson z-30">
          <span className="font-cursive text-5xl tracking-wide">Favorite person</span>
          <CornerRightDown size={36} strokeWidth={2} className="mb-2 -ml-2" />
        </div>

        {/* Top Masking Tape */}
        <div className="absolute -top-4 w-[120px] h-[35px] bg-[#e3dac9] opacity-90 shadow-sm border-l border-r border-[#d3cabc] rotate-[2deg] z-30" style={{ clipPath: 'polygon(2% 0, 98% 2%, 100% 98%, 0 100%)' }}></div>

        {/* Photo */}
        <img 
          src={favoritePersonData.photo} 
          alt="Favorite Person"
          className="w-full aspect-[4/5] object-cover bg-gray-100 border border-gray-200"
        />
        
        {/* Bottom Left Teddy Sticker */}
        <div className="absolute -bottom-[40px] -left-[60px] text-[80px] drop-shadow-xl z-[5] rotate-[-10deg]">
          🧸💐
        </div>

        {/* Bottom Right Sticker */}
        <div className="absolute -bottom-[30px] -right-[50px] rotate-[-5deg] flex flex-col items-center z-30">
          {/* Torn Paper Text */}
          <div className="bg-white px-4 py-2 shadow-md border border-gray-100 transform -skew-x-2">
            <span className="font-mono text-charcoal font-bold text-lg">"You're mine"</span>
          </div>
          {/* Heart & Kiss */}
          <div className="relative mt-2">
            <Heart size={48} stroke="#ff4d6d" strokeWidth={1.5} fill="transparent" className="drop-shadow-sm" />
            <span className="absolute top-[30%] left-[20%] text-crimson text-3xl rotate-[20deg] drop-shadow-md">💋</span>
          </div>
        </div>
      </div>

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
