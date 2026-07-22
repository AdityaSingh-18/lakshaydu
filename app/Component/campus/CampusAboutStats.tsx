import React from "react";

const CampusAboutStats: React.FC = () => {
  return (
    <section className="w-full bg-white py-20 md:py-28 px-6 flex justify-center items-center">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* Top Kicker / Badge */}
        <span className="text-[#E6B964] text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-4 md:mb-6">
          About North Campus
        </span>
        
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-black mb-6 md:mb-8 leading-tight">
          The Cultural & Academic <br className="hidden sm:block" />
          <span className="text-[#E6B964]">Heart of DU</span>
        </h2>
        
        {/* Description Paragraph */}
        <p className="text-gray-800 text-base md:text-[18px] font-light leading-relaxed max-w-3xl mb-10 md:mb-12">
          North Campus is the historical foundation of the University of Delhi, serving as a hub for 
          some of India's most prestigious institutions. Renowned for its iconic architecture, 
          lush green landscapes, and a vibrant student community, it offers an unparalleled 
          academic environment that blends traditional values with modern aspirations.
        </p>

        {/* Bottom Golden Line Separator */}
        <div className="w-20 md:w-24 h-[2px] bg-[#E6B964]/60 rounded-full mt-2"></div>

      </div>
    </section>
  );
};

export default CampusAboutStats;