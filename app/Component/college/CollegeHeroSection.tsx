"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// 1. Yahan humne props define kar diye jo hum Parent page se bhejenge
interface CollegeHeroProps {
  collegeName?: string | null;
  description?: string | null;
}

const CollegeHeroSection: React.FC<CollegeHeroProps> = ({ collegeName, description }) => {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden">
      
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png" 
          alt="College Campus Building"
          fill
          className="object-cover object-center"
          priority
        />
        
        <div className="absolute inset-0 bg-gradient-to-b from-[#02050f]/80 via-[#02050f]/40 to-[#02050f]/0"></div>
      </div>

      <div className="relative z-20 max-w-[1000px] mx-auto px-6 flex flex-col items-center text-center mt-12">
        
        {/* Sub-heading - College Establishment/Affiliation */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-8 md:w-16 h-[1px] bg-[#E6B964]/70"></div>
          <div className="w-2 h-2 rotate-45 border border-[#E6B964] bg-transparent"></div>
          
          <span className="text-[#E6B964] text-xs md:text-sm font-bold tracking-[0.25em] uppercase px-2">
            {/* Isko bhi thoda dynamic kar diya */}
            {collegeName ? `${collegeName.toUpperCase()} - DELHI UNIVERSITY` : "ESTD. 1926 - DELHI UNIVERSITY"}
          </span>
          
          <div className="w-2 h-2 rotate-45 border border-[#E6B964] bg-transparent"></div>
          <div className="w-8 md:w-16 h-[1px] bg-[#E6B964]/70"></div>
        </div>

        {/* 2. Main Heading - Dynamic College Name */}
        <h1 className="text-6xl md:text-[80px] lg:text-[100px] font-serif font-semibold text-white mb-6 tracking-wide drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] leading-tight capitalize">
          {collegeName || "Our College"}
        </h1>

        {/* 3. Description - Dynamic Description */}
        <p className="text-gray-200 text-lg md:text-xl lg:text-[22px] max-w-3xl font-light leading-relaxed mb-12 drop-shadow-md">
          {description || "A premier institution dedicated to excellence in education, shaping the future leaders of tomorrow with a legacy of outstanding placements."}
        </p>

        {/* Buttons - Adjusted for College Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
          <Link 
            href="#courses" 
            className="w-full sm:w-auto px-10 py-4 bg-[#E6B964] hover:bg-[#d4a853] text-black font-bold text-base rounded-md flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-[0_10px_30px_rgba(230,185,100,0.2)]"
          >
            Explore Courses <ArrowRight size={20} strokeWidth={2.5} />
          </Link>
          
          <Link 
            href="#placements" 
            className="w-full sm:w-auto px-10 py-4 border border-white/40 bg-white/5 backdrop-blur-sm text-white font-medium text-base rounded-md flex items-center justify-center hover:bg-white/10 hover:border-white transition-all duration-300"
          >
            Placement Records
          </Link>
        </div>

      </div>
    </section>
  );
};

export default CollegeHeroSection;