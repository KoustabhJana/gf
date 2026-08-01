export function NavBar() {
  return (
    <nav className="fixed top-0 left-0 w-[100vw] h-[40px] bg-[#f8f9fa] flex justify-end items-center px-[30px] gap-[20px] z-[999]" id="global-navbar">
      <a href="#hero-section" className="text-charcoal font-sans text-[12px] hover:underline">Home</a>
      <a href="#favorite-person-section" className="text-charcoal font-sans text-[12px] hover:underline">Fav</a>
      <a href="#interactive-bouquets-section" className="text-charcoal font-sans text-[12px] hover:underline">Surprise</a>
      <a href="#love-letter-section" className="text-charcoal font-sans text-[12px] hover:underline">Letter</a>
      <a href="#polaroid-collage-section" className="text-charcoal font-sans text-[12px] hover:underline">Polaroids</a>
      <a href="#certificate-section" className="text-charcoal font-sans text-[12px] hover:underline">Best...</a>
    </nav>
  );
}
