

import React from "react";

export default function AboutSection() {
  return (
    <section className="w-full py-24 px-6  flex justify-center items-center">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        
        <span className="text-[#F3C657] text-sm md:text-base font-semibold tracking-widest uppercase mb-4 block">
          About Lakseraj
        </span>
        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
          Guiding Your Path to <span className="text-[#F3C657]">Delhi University</span>
        </h2>
        <p className="text-black-300 text-base md:text-lg leading-relaxed font-light">
          Lakseraj is your most trusted companion for Delhi University admissions. 
          We simplify the complex admission process by providing expert counseling, 
          personalized college selection, and end-to-end guidance. From form filling 
          to finding the perfect PG and campus life, we are here to help you achieve 
          your dream college.
        </p>

        <div className="w-16 h-[2px] bg-[#F3C657]/50 mt-8 rounded-full"></div>
        
      </div>
    </section>
  );
}