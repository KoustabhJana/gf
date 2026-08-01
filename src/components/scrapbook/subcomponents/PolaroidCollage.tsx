import { polaroidCollageData } from '../../../data/data';
import { Heart, Play, SkipBack, SkipForward } from 'lucide-react';

export function PolaroidCollage() {
  const scrollToPrev = () => {
    const prevSection = document.getElementById('love-letter-section');
    if (prevSection) {
      prevSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="polaroid-collage-section"
      className="relative w-[100vw] h-[100vh] bg-[#ff4d6d] overflow-hidden z-20"
    >
      
      {/* Polaroid 1 (Top left) */}
      <div className="absolute top-[5%] left-[5%] bg-white p-3 pb-12 shadow-xl rotate-[-10deg] w-[180px] md:w-[220px] z-10 hover:scale-105 transition-transform">
        <img src={polaroidCollageData.photos[0]} alt="" className="w-full aspect-square object-cover" />
      </div>

      {/* Polaroid 2 (Center left) */}
      <div className="absolute top-[40%] left-[10%] bg-white p-3 pb-12 shadow-xl rotate-[8deg] w-[180px] md:w-[220px] z-10 hover:scale-105 transition-transform">
        <img src={polaroidCollageData.photos[1]} alt="" className="w-full aspect-square object-cover" />
      </div>

      {/* Polaroid 3 (Top right) */}
      <div className="absolute top-[10%] right-[10%] bg-white p-3 pb-12 shadow-xl rotate-[12deg] w-[180px] md:w-[220px] z-10 hover:scale-105 transition-transform">
        <img src={polaroidCollageData.photos[2]} alt="" className="w-full aspect-square object-cover" />
      </div>

      {/* Polaroid 4 (Center right) */}
      <div className="absolute top-[45%] right-[5%] bg-white p-3 pb-12 shadow-xl rotate-[-5deg] w-[180px] md:w-[220px] z-10 hover:scale-105 transition-transform">
        <img src={polaroidCollageData.photos[3]} alt="" className="w-full aspect-square object-cover" />
      </div>

      {/* Text Bubble (Top left) */}
      <div className="absolute top-[25%] left-[25%] bg-white px-5 py-3 rounded-[30px] rounded-bl-sm shadow-md z-20">
        <span className="font-sans text-charcoal font-medium">Damn I like me better when I'm with you</span>
      </div>

      {/* P.S. Tag (Top center) */}
      <div className="absolute top-[5%] left-[45%] bg-[#e3dac9] px-4 py-1 shadow-sm border-l-2 border-r-2 border-[#d3cabc] rotate-[3deg] z-20">
        <span className="font-mono text-charcoal">p.s. i love u</span>
      </div>

      {/* Heart Sticker (Top right) */}
      <div className="absolute top-[30%] right-[25%] flex flex-col items-center rotate-[-8deg] z-20">
        <Heart fill="#b90000" color="#b90000" size={40} className="drop-shadow-md" />
        <span className="font-cursive text-white text-2xl mt-1 drop-shadow-md">You mean the world to me &lt;3</span>
      </div>

      {/* Spotify Widget 1 (Bottom left) */}
      <div className="absolute bottom-[10%] left-[10%] bg-[#282828] text-white p-4 rounded-xl flex items-center gap-4 shadow-lg w-[280px] z-20">
        <img src={polaroidCollageData.photos[4]} className="w-12 h-12 rounded-sm object-cover" alt="Album Art" />
        <div className="flex-1 overflow-hidden">
          <p className="font-sans text-sm font-bold truncate">{polaroidCollageData.songTitle}</p>
          <p className="font-sans text-xs text-gray-400 truncate">{polaroidCollageData.songArtist}</p>
        </div>
        <div className="flex gap-2 text-gray-300">
           <SkipBack size={16} fill="currentColor" />
           <Play size={16} fill="currentColor" />
           <SkipForward size={16} fill="currentColor" />
        </div>
      </div>

      {/* Spotify Widget 2 (Center bottom) */}
      <div className="absolute bottom-[5%] left-[45%] bg-[#121212] p-4 rounded-md shadow-2xl flex flex-col items-center z-20 w-[140px]">
        <img src={polaroidCollageData.photos[0]} className="w-full aspect-square object-cover mb-3" alt="Album Cover UI" />
        <div className="w-full h-1 bg-gray-600 rounded-full mb-2"><div className="w-1/3 h-full bg-white rounded-full"></div></div>
        <div className="w-full flex justify-between text-[10px] text-gray-400 font-sans">
          <span>1:04</span>
          <span>3:17</span>
        </div>
      </div>

      {/* Chat Bubble (Bottom right) */}
      <div className="absolute bottom-[15%] right-[10%] bg-[#ff7b93] text-white px-5 py-3 rounded-[20px] rounded-br-sm shadow-md z-20 border border-[#ff4d6d]">
        <span className="font-sans font-medium">Dumb conversations are my fav with you...</span>
      </div>

      {/* Back Button */}
      <button 
        onClick={scrollToPrev}
        className="absolute bottom-[5%] left-[5%] font-mono text-white hover:text-gray-200 transition-colors z-30"
      >
        &lt;&lt; back
      </button>

    </section>
  );
}
