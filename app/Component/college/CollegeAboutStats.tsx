import React from "react";

export default function CollegeAboutStats() {
  return (
    <section className="w-full py-24 px-6 flex justify-center items-center bg-white">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        
        <span className="text-[#F3C657] text-sm md:text-base font-semibold tracking-widest uppercase mb-4 block">
          About The College
        </span>
        
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
          A Legacy of Excellence at <span className="text-[#F3C657]">Delhi University</span>
        </h2>
        
        {/* Invalid Tailwind class text-black-300 ko text-gray-600 me fix kar diya */}
        <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
          Established as one of the most prestigious institutions, the college is renowned for its academic brilliance, distinguished faculty, and vibrant student life. We foster an environment of intellectual growth, cultural diversity, and innovation, preparing students not just for outstanding careers, but to become the global leaders of tomorrow.
        </p>

        <div className="w-16 h-[2px] bg-[#F3C657]/50 mt-8 rounded-full"></div>
        
      </div>
    </section>
  );
}