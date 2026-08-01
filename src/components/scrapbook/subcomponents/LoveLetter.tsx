import { loveLetterData } from '../../../data/data';
import { Quote } from 'lucide-react';

export function LoveLetter() {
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
      className="relative w-[100vw] h-[100vh] bg-cream flex flex-col md:flex-row items-center justify-center overflow-hidden z-20"
    >
      {/* Left Column (Graphics - 40%) */}
      <div className="w-full md:w-[40%] h-full flex items-center justify-center relative">
        <div className="relative w-[280px] h-[280px]">
          {/* Vinyl Record */}
          <div className="absolute top-[10px] -right-[100px] w-[260px] h-[260px] bg-charcoal rounded-full border-4 border-gray-900 shadow-inner z-10 flex items-center justify-center">
            <div className="w-[80px] h-[80px] bg-crimson rounded-full border-2 border-black flex items-center justify-center">
              <div className="w-[15px] h-[15px] bg-cream rounded-full border border-black"></div>
            </div>
          </div>
          
          {/* Sleeve */}
          <div className="absolute inset-0 bg-crimson shadow-[5px_0_15px_rgba(0,0,0,0.3)] z-20 border-r border-red-800 flex items-center justify-center overflow-hidden">
             <div className="w-[200px] h-[200px] border border-red-700 rounded-full opacity-30"></div>
          </div>

          {/* Top Left Polaroid */}
          <div className="absolute -top-[15%] -left-[15%] w-[160px] bg-white p-3 pb-8 rotate-[-8deg] shadow-lg z-30">
            <img src={loveLetterData.photos[0]} alt="" className="w-full aspect-square object-cover border border-gray-200" />
          </div>

          {/* Bottom Right Polaroid */}
          <div className="absolute -bottom-[15%] -right-[5%] w-[160px] bg-white p-3 pb-8 rotate-[5deg] shadow-lg z-30">
            <img src={loveLetterData.photos[1]} alt="" className="w-full aspect-square object-cover border border-gray-200" />
          </div>
        </div>
      </div>

      {/* Right Column (Text - 60%) */}
      <div className="w-full md:w-[60%] h-full flex flex-col justify-center px-10 md:px-20 relative">
        <div className="absolute top-1/4 left-10 text-[#f5ebd6] z-0">
          <Quote size={120} fill="currentColor" className="rotate-180" />
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <p className="font-cursive text-crimson text-3xl md:text-4xl mb-6">
            Happy Girlfriend's Day to the most amazing girl I know...
          </p>
          <div className="font-mono text-crimson text-[1.2rem] leading-[1.8] flex flex-col gap-6">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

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
