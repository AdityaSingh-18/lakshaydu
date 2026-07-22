"use client"; // Swiper aur auto-play ke liye Next.js mein client component zaroori hai

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { GraduationCap, BookOpen, Users, Trophy, Landmark, Map, ArrowRight, Building2 } from "lucide-react";

// Swiper Carousel Imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function DelhiUniversityPremium() {
  // --- REAL API DATA STATE ---
  const [campuses, setCampuses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // FETCH CAMPUSES FROM DATABASE
  useEffect(() => {
    const fetchCampuses = async () => {
      try {
        const res = await fetch('/api/campuses');
        const result = await res.json();
        if (res.ok) {
          setCampuses(result.data);
        }
      } catch (error) {
        console.error("Error fetching campuses:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCampuses();
  }, []);

  // Statistics Data (Ye static rahega)
  const stats = [
    {
      id: 1,
      icon: <GraduationCap size={28} className="text-[#E6B964]" strokeWidth={1.5} />,
      value: "90+",
      label: "Colleges",
      desc: "Across North, South Campus & Off Campus",
    },
    {
      id: 2,
      icon: <BookOpen size={28} className="text-[#E6B964]" strokeWidth={1.5} />,
      value: "700+",
      label: "Courses",
      desc: "Arts, Commerce, Science, Law, Management & more",
    },
    {
      id: 3,
      icon: <Users size={28} className="text-[#E6B964]" strokeWidth={1.5} />,
      value: "3.5 Lakh+",
      label: "Students",
      desc: "A diverse community from across India",
    },
    {
      id: 4,
      icon: <Trophy size={28} className="text-[#E6B964]" strokeWidth={1.5} />,
      value: "100+ Years",
      label: "Legacy",
      desc: "Excellence in education since 1922",
    },
  ];

  return (
    // Main Container with Dark Blue Background
    <section className="relative w-full bg-[#060b19] py-16 md:py-24 overflow-hidden min-h-screen flex items-center">
      
      {/* Right Side Curved Image (Visible on Large Screens) */}
      <div className="hidden lg:block absolute top-0 right-0 w-[45%] h-full z-0">
        <div className="w-full h-full rounded-l-[300px] border-l-[5px] border-[#E6B964] overflow-hidden relative shadow-2xl">
          <Image 
            src="/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png" // Reference image wali laal building ki photo
            alt="Delhi University Campus"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 w-full">
        
        {/* TOP SECTION (Text + Stats) */}
        <div className="lg:w-[55%] flex flex-col items-center lg:items-center text-center">
          
          {/* Header Text */}
          <span className="text-[#E6B964] text-xs md:text-sm font-semibold tracking-widest uppercase mb-3">
            DELHI UNIVERSITY
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
            India's Premier University
          </h2>
          <p className="text-gray-300 text-sm md:text-base max-w-md mx-auto mb-10 font-light leading-relaxed">
            A prestigious institution with a rich legacy, world-class faculty, diverse courses and endless opportunities.
          </p>

          {/* 4 Stats Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {stats.map((stat) => (
              <div 
                key={stat.id} 
                className="bg-[#0b1329]/80 backdrop-blur-sm border border-white/10 rounded-xl p-5 flex flex-col items-center text-center hover:border-[#E6B964]/50 transition-colors"
              >
                <div className="mb-3">{stat.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                <h4 className="text-sm font-medium text-gray-200 mb-2">{stat.label}</h4>
                <p className="text-[10px] md:text-[11px] text-gray-400 leading-tight">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 relative z-20">
          
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#060b19] border border-[#E6B964]/30 rounded-full px-6 py-2 z-30 shadow-lg">
            <span className="text-white text-sm font-medium">Our Campuses</span>
          </div>

          <div className="bg-[#0b1329]/50 p-6 md:p-8 rounded-3xl border border-white/5 backdrop-blur-sm overflow-hidden">
            
            {isLoading ? (
               <div className="flex justify-center items-center py-10">
                 <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#E6B964]"></div>
               </div>
            ) : campuses.length === 0 ? (
               <div className="text-center py-8 text-gray-400">No campuses added yet.</div>
            ) : (
              
              <Swiper
                modules={[Autoplay]}
                spaceBetween={24} 
                slidesPerView={1}
                loop={campuses.length > 3} 
                autoplay={{
                  delay: 2500, 
                  disableOnInteraction: false, 
                }}
                breakpoints={{
                  768: {
                    slidesPerView: 2, 
                  },
                  1024: {
                    slidesPerView: 3, 
                  },
                }}
                className="w-full"
              >
                {campuses.map((campus, index) => {
  
                  const icons = [<Landmark size={24} className="text-[#E6B964]" />, <BookOpen size={24} className="text-[#E6B964]" />, <Map size={24} className="text-[#E6B964]" />, <Building2 size={24} className="text-[#E6B964]" />];
                  const randomIcon = icons[index % icons.length];

                  return (
                    <SwiperSlide key={campus.id}>
                      <div className="relative h-[130px] rounded-2xl overflow-hidden group cursor-pointer border border-white/10 hover:border-[#E6B964]/50 transition-all w-full">
                        
                        {/* Background Image - Standard img tag to support external AWS URLs */}
                        <img 
                          src={campus.image || "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png"} // Database image ya fallback
                          alt={campus.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40"></div>
                        
                        <div className="absolute inset-0 flex items-center p-4 gap-4">
                          
                          <div className="w-12 h-12 rounded-full border border-[#E6B964] flex items-center justify-center bg-black/40 flex-shrink-0">
                            {randomIcon}
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="text-white font-semibold text-lg mb-0.5 line-clamp-1">{campus.name}</h3>
                            <p className="text-gray-300 text-xs line-clamp-2 leading-relaxed">
                              {campus.description || "Explore this beautiful campus"}
                            </p>
                          </div>

                          <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center bg-white/5 flex-shrink-0 group-hover:bg-[#E6B964] group-hover:border-[#E6B964] transition-colors">
                            <ArrowRight size={14} className="text-white group-hover:text-black transition-colors" />
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            )}
            
          </div>
        </div>

      </div>
    </section>
  );
}