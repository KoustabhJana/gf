import { bouquetsData } from '../../data/data';

export function InteractiveBouquets() {
  const scrollToNext = () => {
    const nextSection = document.getElementById('love-letter-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="interactive-bouquets-section"
      className="relative w-[100vw] h-[100vh] bg-stripes flex items-center justify-center overflow-hidden z-20 cursor-pointer"
      onClick={scrollToNext}
    >
      {/* Center Card Container */}
      <div className="relative bg-cream w-[65vw] h-[75vh] shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex flex-col items-center justify-between p-12">
        
        {/* Header Typography */}
        <h2 className="font-cursive text-[4rem] text-crimson text-center">
          {bouquetsData.title}
        </h2>

        {/* Bouquet Graphics */}
        <div className="flex-1 w-full flex items-center justify-between px-8">
          <img src={bouquetsData.bouquetImage} alt="Bouquet 1" className="w-[120px] md:w-[180px] drop-shadow-xl hover:scale-110 transition-transform" />
          <img src={bouquetsData.bouquetImage} alt="Bouquet 2" className="w-[120px] md:w-[180px] drop-shadow-xl hover:scale-110 transition-transform" />
          <img src={bouquetsData.bouquetImage} alt="Bouquet 3" className="w-[120px] md:w-[180px] drop-shadow-xl hover:scale-110 transition-transform" />
        </div>
      </div>
    </section>
  );
}
