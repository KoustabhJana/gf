import { useRef } from 'react';
import { heroData } from '../../data/data';
import { Pin, Star, Heart } from 'lucide-react';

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
      className="relative w-[100vw] h-[100vh] bg-stripes flex items-center justify-center overflow-hidden z-10"
    >
      {/* Center Card Container */}
      <div className="relative bg-cream w-[65vw] h-[75vh] shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center">
        
        {/* Main Typography */}
        <h1 className="text-crimson font-cursive text-[6rem] leading-tight text-center z-10">
          Happy <br />
          Girlfriend's Day, <br />
          my love
        </h1>

        {/* Left Filmstrip */}
        <div className="absolute -left-[5%] top-[5%] flex flex-col w-[120px] bg-[#1a1a1a] p-2 gap-2 rotate-[-3deg] shadow-lg z-20">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-crimson">
            <Pin fill="currentColor" size={24} />
          </div>
          {heroData.leftStrip.slice(0, 4).map((src, i) => (
            <img key={i} src={src} className="w-full aspect-square object-cover bg-white" alt="" />
          ))}
        </div>

        {/* Right Filmstrip */}
        <div className="absolute -right-[5%] top-[10%] flex flex-col w-[120px] bg-[#1a1a1a] p-2 gap-2 rotate-[4deg] shadow-lg z-20">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-crimson">
            <Pin fill="currentColor" size={24} />
          </div>
          {heroData.rightStrip.slice(0, 4).map((src, i) => (
            <img key={i} src={src} className="w-full aspect-square object-cover bg-white" alt="" />
          ))}
        </div>

        {/* P.S. Sticker */}
        <div className="absolute top-[15%] right-[15%] rotate-[-5deg] bg-[#e3dac9] px-4 py-2 opacity-90 shadow-[1px_1px_3px_rgba(0,0,0,0.2)] border-l-2 border-r-2 border-[#d3cabc] z-20">
          <span className="font-mono text-charcoal text-lg">P.S. i love u</span>
        </div>

        {/* Favorite Person Sticker */}
        <div className="absolute bottom-[20%] right-[10%] rotate-[8deg] bg-white px-6 py-4 rounded-[20px] border-2 border-dashed border-gray-300 shadow-md flex flex-col items-center z-20">
          <Heart fill="#ff4d6d" color="#ff4d6d" size={24} className="mb-2" />
          <span className="font-sans text-charcoal font-semibold">my favorite person</span>
        </div>

        {/* Star Sticker */}
        <div className="absolute bottom-[15%] left-[15%] text-crimson z-20">
          <Star fill="currentColor" size={48} />
        </div>

        {/* Next Button */}
        <button 
          onClick={scrollToNext}
          className="absolute bottom-[5%] left-1/2 -translate-x-1/2 font-mono text-charcoal hover:text-crimson transition-colors z-30"
        >
          next &gt;&gt;
        </button>

      </div>
    </section>
  );
}
