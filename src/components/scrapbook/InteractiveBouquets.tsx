import { bouquetsData } from '../../data/data';
import { motion } from 'framer-motion';

export function InteractiveBouquets() {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="interactive-bouquets-section"
      className="relative w-[100vw] h-[100vh] bg-stripes flex items-center justify-center overflow-hidden z-20"
    >
      {/* Center Card Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-cream w-[90vw] md:w-[65vw] h-[80vh] md:h-[75vh] shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex flex-col items-center justify-between p-6 md:p-12"
      >
        
        {/* Header Typography */}
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="font-cursive text-5xl md:text-[4rem] text-crimson text-center leading-tight mt-4 md:mt-0"
        >
          {bouquetsData.title}
        </motion.h2>

        {/* Bouquet Graphics */}
        <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-center md:justify-between gap-6 md:gap-0 px-2 md:px-16">
          <motion.img 
            initial={{ opacity: 0, y: 50, rotate: -15 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            whileHover={{ scale: 1.25, y: -24, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            src="/bouquet_sticker.png" 
            alt="Bouquet" 
            className="w-[90px] sm:w-[110px] md:w-[200px] h-auto drop-shadow-xl transition-shadow duration-300 preserve-3d cursor-pointer select-none no-editor z-10 hover:z-30 relative" 
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onClick={() => scrollToSection('love-letter-section')}
          />
          <motion.img 
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.25, y: -24, rotate: 8 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            src="/bouquet_sticker.png" 
            alt="Bouquet" 
            className="w-[90px] sm:w-[110px] md:w-[200px] h-auto drop-shadow-xl transition-shadow duration-300 preserve-3d cursor-pointer select-none no-editor z-10 hover:z-30 relative" 
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onClick={() => scrollToSection('polaroid-collage-section')}
          />
          <motion.img 
            initial={{ opacity: 0, y: 50, rotate: 15 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            whileHover={{ scale: 1.25, y: -24, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            src="/bouquet_sticker.png" 
            alt="Bouquet" 
            className="w-[90px] sm:w-[110px] md:w-[200px] h-auto drop-shadow-xl transition-shadow duration-300 preserve-3d cursor-pointer select-none no-editor z-10 hover:z-30 relative" 
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onClick={() => scrollToSection('certificate-section')}
          />
        </div>
      </motion.div>
    </section>
  );
}
