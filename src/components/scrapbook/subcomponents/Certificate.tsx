import { Heart, Award } from 'lucide-react';

export function Certificate() {
  const scrollToNext = () => {
    const nextSection = document.getElementById('finale-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="certificate-section"
      className="relative w-[100vw] h-[100vh] bg-hearts flex items-center justify-center overflow-hidden z-20"
    >
      
      {/* Certificate Container */}
      <div className="relative bg-white w-[80vw] md:w-[70vw] lg:w-[60vw] max-w-4xl p-2 border-[4px] border-double border-black shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-20">
        <div className="w-full h-full border-[6px] border-crimson p-10 flex flex-col items-center text-center relative">
          
          {/* Ribbon Graphic */}
          <div className="absolute -top-6 -left-6 flex items-center z-30">
            <div className="bg-crimson text-white px-4 py-2 shadow-lg flex items-center gap-2">
              <Award size={24} />
              <span className="font-sans font-bold text-sm tracking-wider">YOU'RE SIMPLY THE BEST</span>
            </div>
            {/* Ribbon tail */}
            <div className="w-0 h-0 border-t-[10px] border-t-red-900 border-l-[10px] border-l-transparent absolute top-full left-0"></div>
          </div>

          {/* Tag Graphic */}
          <div className="absolute -top-4 -right-4 bg-[#ffb5a7] text-charcoal px-3 py-1 shadow-md rotate-[5deg] z-30">
            <span className="font-cursive text-xl">made with love, just for you</span>
          </div>

          {/* Header Text */}
          <h1 className="text-crimson mb-4 flex flex-col items-center">
            <span className="font-sans font-black text-4xl md:text-5xl uppercase tracking-wide">BEST GIRLFRIEND</span>
            <span className="font-cursive text-5xl md:text-6xl -mt-4">Award</span>
          </h1>

          <div className="flex gap-2 text-crimson mb-6">
            <Heart size={16} fill="currentColor" />
            <Heart size={16} fill="currentColor" />
            <Heart size={16} fill="currentColor" />
            <Heart size={16} fill="currentColor" />
            <Heart size={16} fill="currentColor" />
          </div>

          <p className="font-sans text-xs tracking-[0.3em] text-gray-500 mb-6">
            THIS CERTIFICATE IS PROUDLY PRESENTED TO
          </p>

          {/* Input Field */}
          <div className="bg-[#fff0f3] border-b-2 border-crimson px-10 py-3 mb-8 rounded-t-md min-w-[300px]">
             <span className="font-mono text-gray-400">(enter name)</span>
          </div>

          {/* Body Paragraph */}
          <p className="font-mono text-black text-lg max-w-2xl leading-relaxed mb-16">
            For being the most amazing, loving, caring, supportive and absolutely irreplaceable. You make every day brighter and every moment better.
          </p>

          {/* Footer Elements */}
          <div className="w-full flex justify-between items-end px-4 mt-auto">
            <div className="flex flex-col items-center w-[150px]">
              <div className="w-full border-b border-black mb-2"></div>
              <span className="font-sans text-xs tracking-widest text-gray-600">DATE</span>
            </div>
            
            <div className="text-4xl -mb-2">🧸</div>
            
            <div className="flex flex-col items-center w-[150px]">
              <div className="w-full border-b border-black mb-2 font-cursive text-2xl text-crimson pb-1 -mt-6">Your Name</div>
              <span className="font-sans text-xs tracking-widest text-gray-600">SIGNATURE</span>
            </div>
          </div>
          
        </div>
      </div>

      {/* Next Button */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-[5%] left-[5%] font-mono text-charcoal hover:text-crimson transition-colors z-30"
      >
        next &gt;&gt;
      </button>

    </section>
  );
}
