"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";

export default function Timings({ timingsData }: { timingsData?: any }) {
  
  // Backend se data JSON string format mein aa sakta hai, isliye parse kar rahe hain
  let timings = { open: "Not Specified", close: "Not Specified" };
  
  try {
    if (typeof timingsData === 'string') {
      timings = JSON.parse(timingsData);
    } else if (timingsData) {
      timings = timingsData;
    }
  } catch (e) {
    console.error("Error parsing timings", e);
  }

  return (
    <section className="w-full py-20 px-6 bg-[#060b19]">
      <div className="max-w-[1000px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#E6B964] text-sm font-bold tracking-[0.2em] uppercase mb-4 block">
            Timings
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Timings & Hours
          </h2>
          <p className="text-gray-400">We're open at times that suit your schedule.</p>
          <div className="w-24 h-[2px] bg-[#E6B964] mx-auto mt-6"></div>
        </div>

        {/* Timing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Opening Time */}
          <div className="bg-[#0b1329] border border-white/10 p-8 rounded-2xl flex items-center gap-6 hover:border-[#E6B964]/50 transition-all">
            <div className="w-16 h-16 rounded-full bg-[#E6B964]/10 flex items-center justify-center text-[#E6B964]">
              <Sun size={32} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Opening Time</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white">{timings.open}</h3>
            </div>
          </div>

          {/* Card 2: Closing Time */}
          <div className="bg-[#0b1329] border border-white/10 p-8 rounded-2xl flex items-center gap-6 hover:border-[#E6B964]/50 transition-all">
            <div className="w-16 h-16 rounded-full bg-[#E6B964]/10 flex items-center justify-center text-[#E6B964]">
              <Moon size={32} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Closing Time</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white">{timings.close}</h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}