import Image from "next/image";
import { Play, ArrowRight, ShieldCheck, UserCheck, BadgeCheck, Headset, Landmark, Trophy } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
   
    <section className="relative w-full min-h-screen flex items-center pt-28 pb-12 overflow-hidden bg-[#0a0a0a]">
      
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png" 
          alt="DU Campus Background"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050914] via-[#050914]/90 to-transparent/20"></div>
      </div>

      <div className="relative z-100 max-w-[1400px] mx-auto px-6 md:px-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center h-full">
        
        <div className="w-full text-white pt-10 lg:pt-0">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#F3C657]/50 rounded-full mb-8 bg-black/20 backdrop-blur-sm w-max">
            <span className="text-[#F3C657] text-sm">★</span>
            <span className="text-xs md:text-sm font-medium text-gray-200">
              #1 Guidance Platform for Delhi University Aspirants
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-bold leading-[1.05] font-serif mb-6 tracking-tight">
            Your Dream.<br />
            <span className="text-[#F3C657]">Delhi University.</span>
          </h1>
          <p className="text-base md:text-[17px] text-gray-300 mb-10 max-w-lg leading-relaxed">
            Lakseraj is dedicated to helping students get the best guidance for admissions, colleges, PG, hostel & campus life at Delhi University.
          </p>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-4 mb-12 text-sm font-medium text-gray-200">
            <div className="flex items-center gap-2.5">
                <ShieldCheck size={18} className="text-[#F3C657]" /> Expert Guidance
            </div>
            <div className="flex items-center gap-2.5">
                <UserCheck size={18} className="text-[#F3C657]" /> Trusted Counselling
            </div>
            <div className="flex items-center gap-2.5">
                <BadgeCheck size={18} className="text-[#F3C657]" /> 100% Reliable
            </div>
            <div className="flex items-center gap-2.5">
                <Headset size={18} className="text-[#F3C657]" /> 24/7 Support
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-5 mb-10">
            <button className="w-full sm:w-auto px-8 py-3.5 bg-[#F3C657] hover:bg-[#e0b549] text-black font-semibold rounded-md flex items-center justify-center gap-2 transition-colors text-[15px]">
              Apply for Admission <ArrowRight size={18} strokeWidth={2.5} />
            </button>
            <Link href="/du" className="w-full sm:w-auto px-8 py-3.5 border border-gray-400 rounded-md text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2.5 text-[15px] bg-black/10 backdrop-blur-sm">
              <Landmark size={18} /> Explore Colleges
            </Link>
          </div>

          <div className="flex items-center gap-4 mt-8">
            <button className="w-14 h-14 rounded-full border border-gray-400/50 flex items-center justify-center hover:bg-white/10 transition-colors bg-white/5 backdrop-blur-sm">
              <Play size={22} className="text-[#F3C657] ml-1" fill="#F3C657" />
            </button>
            <div className="flex flex-col">
              <span className="font-semibold text-white text-[15px]">Watch Campus Tour</span>
              <span className="text-[13px] text-gray-400">See life at DU</span>
            </div>
           
            <div className="ml-2 w-16 h-8 relative opacity-90">
               <Image src="/img/curved-arrow.png" alt="arrow pointer" fill className="object-contain" />
            </div>
          </div>
        </div>
        <div className="relative w-full h-[550px] lg:h-[700px] mt-10 lg:mt-0 flex justify-end items-end">
          
          <div className="relative w-[90%] md:w-[80%] h-full z-10 flex justify-end">
            <Image
              src="/img/download.png" 
              alt="Admission Counselor"
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>

          <div className="absolute bottom-4 right-0 lg:-right-6 z-20 bg-[#0a192f] border border-white/20 rounded-xl p-5 shadow-2xl backdrop-blur-sm min-w-[260px]">

            <h3 className="text-white text-3xl mb-1 font-serif italic tracking-wider">Lakseraj</h3>
            <p className="text-gray-300 text-sm font-light">Delhi University Admission Guide</p>
          </div>

        </div>
      </div>
    </section>
  );
}