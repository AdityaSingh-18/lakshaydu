import React from "react";

export default function SingleAboutStats() {
  return (
    <section className="w-full py-24 px-6 flex justify-center items-center bg-white">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        
        <span className="text-[#F3C657] text-sm md:text-base font-semibold tracking-widest uppercase mb-4 block">
          Our Commitment
        </span>
        
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
          Enhancing Your <span className="text-[#F3C657]">Student Experience</span>
        </h2>
        
        <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
          We believe that a great academic journey is supported by the right environment. 
          Our range of curated facilities—from comfortable accommodations to modern 
          study spaces—is designed to provide you with a seamless, safe, and productive 
          living experience, ensuring you stay focused on what truly matters: your success.
        </p>

        <div className="w-16 h-[2px] bg-[#F3C657]/50 mt-8 rounded-full"></div>
        
      </div>
    </section>
  );
}