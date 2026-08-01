import { Heart } from 'lucide-react';

export function FinaleSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      id="finale-section"
      className="relative w-[100vw] h-[100vh] bg-stripes flex flex-col items-center justify-center overflow-hidden z-20"
    >
      {/* Playing Card Element */}
      <div className="relative bg-white w-[280px] h-[400px] md:w-[320px] md:h-[450px] rounded-[20px] shadow-[0_20px_40px_rgba(0,0,0,0.25)] flex items-center justify-center border border-gray-200">
        
        {/* Top Left Details */}
        <div className="absolute top-4 left-4 flex flex-col items-center text-crimson">
          <span className="font-serif text-3xl md:text-4xl font-bold leading-none">A</span>
          <Heart size={20} fill="currentColor" className="mt-1" />
        </div>

        {/* Bottom Right Details (Inverted) */}
        <div className="absolute bottom-4 right-4 flex flex-col items-center text-crimson rotate-180">
          <span className="font-serif text-3xl md:text-4xl font-bold leading-none">A</span>
          <Heart size={20} fill="currentColor" className="mt-1" />
        </div>

        {/* Card Overlay Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center rotate-[-15deg] w-[200px]">
          <span className="font-cursive text-black text-4xl text-center leading-tight">you are my lucky card</span>
          <svg className="w-12 h-12 mt-2" viewBox="0 0 100 100" fill="none" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 85C50 85 15 60 15 40C15 25 35 15 50 35C65 15 85 25 85 40C85 60 50 85 50 85Z" />
          </svg>
        </div>

      </div>

      {/* Restart Button */}
      <button 
        onClick={scrollToTop}
        className="absolute bottom-[10%] left-1/2 -translate-x-1/2 font-mono text-charcoal hover:text-crimson transition-colors text-lg"
      >
        &lt;restart&gt;
      </button>

    </section>
  );
}
