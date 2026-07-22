"use client";

import React from "react";
import Image from "next/image";
import { Search, MapPin, BookOpen, GraduationCap, Bookmark, Star, ArrowRight, Users, CheckCircle2 } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function CollegeExplorer() {
  const colleges = [
    {
      id: 1,
      name: "Shri Ram College of Commerce",
      campus: "North Campus",
      rating: "4.8/5",
      students: "11,000+",
      placement: "95%",
      tags: ["B.Com (H)", "B.A. (Econ)", "M.Com"],
      image: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png", // Replace with real image
      logo: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",     // Replace with real logo
      isTopRated: false,
    },
    {
      id: 2,
      name: "Hindu College",
      campus: "North Campus",
      rating: "4.7/5",
      students: "8,500+",
      placement: "94%",
      tags: ["B.A. (Hons)", "B.Sc (Hons)", "B.Com"],
      image: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",
      logo: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",
      isTopRated: false,
    },
    {
      id: 3,
      name: "Hansraj College",
      campus: "North Campus",
      rating: "4.6/5",
      students: "9,000+",
      placement: "93%",
      tags: ["B.A. (Hons)", "B.Sc (Hons)", "B.Com"],
      image: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",
      logo: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",
      isTopRated: true, // This will show the golden TOP RATED badge
    },
    {
      id: 4,
      name: "Miranda House",
      campus: "North Campus (Women)",
      rating: "4.8/5",
      students: "7,500+",
      placement: "95%",
      tags: ["B.A. (Hons)", "B.Sc (Hons)", "B.Com"],
      image: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",
      logo: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",
      isTopRated: false,
    },
    {
      id: 5,
      name: "Ramjas College",
      campus: "North Campus",
      rating: "4.5/5",
      students: "6,500+",
      placement: "92%",
      tags: ["B.A. (Hons)", "B.Sc (Hons)", "B.Com"],
      image: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",
      logo: "/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png",
      isTopRated: false,
    },
  ];

  return (
    // Main Container with Dark Blue Background (Matching your theme)
    <section className="w-full bg-[#060b19] py-20 relative overflow-hidden">
      
      {/* ================= HEADER AREA ================= */}
      
      {/* 1. LEFT SIDE: Person Image with Golden Curve (Swapped from Right) */}
      <div className="absolute top-0 left-0 w-[35%] lg:w-[28%] h-[400px] z-0 hidden md:block">
        <div className="w-full h-full rounded-r-[250px] border-r-[6px] border-[#E6B964] overflow-hidden relative shadow-[10px_0_30px_rgba(230,185,100,0.1)] bg-[#0b1329]">
          <Image 
            src="/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png" 
            alt="Lakseraj Expert"
            fill
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* 2. RIGHT SIDE: Faded Building Watermark */}
      <div className="absolute top-0 right-0 w-[40%] h-[400px] z-0 opacity-[0.40] pointer-events-none hidden md:block" 
           style={{ maskImage: 'linear-gradient(to left, black, transparent)' }}>
        <Image 
          src="/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png" // Faded building img
          alt="DU Heritage"
          fill
          className="object-cover"
        />
      </div>

      {/* 3. CENTER: Header Content (Dark Theme Text) */}
      <div className="relative z-10 max-w-4xl mx-auto text-center pt-8 pb-20 px-6">
        
        {/* Top small badge */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-12 h-[1px] bg-[#E6B964]"></div>
          <div className="text-[#E6B964] text-xs font-bold tracking-[0.2em] uppercase flex items-center gap-2">
            <Star size={14} className="fill-[#E6B964]" /> College Explorer
          </div>
          <div className="w-12 h-[1px] bg-[#E6B964]"></div>
        </div>

        {/* Main Headings */}
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
          Explore Top Colleges of <br />
          <span className="text-[#E6B964]">Delhi University</span>
        </h2>
        
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto font-light mb-8">
          Discover top-ranked colleges, courses, fees, cut-offs and placements. <br className="hidden md:block" />
          Find the perfect college for your future.
        </p>
      </div>

     

      {/* ================= COLLEGE CARDS CAROUSEL (Dark Cards) ================= */}
      <div className="max-w-[1400px] mx-auto px-6 relative z-10 pb-10">
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          navigation
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 }, // 4 cards visible
          }}
          className="w-full px-4 py-6 "
        >
          {colleges.map((college) => (
            <SwiperSlide key={college.id}>
              {/* College Card with Dark Theme Colors */}
              <div className={`bg-[#0b1329]/60 backdrop-blur-sm rounded-2xl border ${college.isTopRated ? 'border-[#E6B964] shadow-[0_0_20px_rgba(230,185,100,0.15)]' : 'border-white/10'} overflow-hidden relative group hover:border-[#E6B964]/50 hover:bg-[#0b1329]/80 transition-all duration-300 h-full flex flex-col`}>
                
                {/* Image Section */}
                <div className="relative h-44 w-full">
                  <Image 
                    src={college.image}
                    alt={college.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  
                  {/* Top Rated Badge */}
                  {college.isTopRated && (
                    <div className="absolute top-3 left-3 bg-[#E6B964] text-black text-[10px] font-bold px-3 py-1 rounded-md shadow-lg z-10 uppercase tracking-wide">
                      Top Rated
                    </div>
                  )}

                  {/* Bookmark Icon (Dark Mode adjusted) */}
                  <div className="absolute top-3 right-3 w-8 h-8 bg-black/40 backdrop-blur-md rounded-md border border-white/20 flex items-center justify-center cursor-pointer hover:bg-[#E6B964] hover:border-[#E6B964] text-white transition-all z-10 shadow-sm">
                    <Bookmark size={16} />
                  </div>

                  {/* Floating Circular Logo */}
                  <div className="absolute -bottom-6 left-4 w-12 h-12 rounded-full border-4 border-[#0b1329] overflow-hidden bg-white z-10">
                    <Image src={college.logo} alt="logo" fill className="object-contain p-1" />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 pt-8 flex flex-col flex-grow">
                  <h3 className="font-bold text-white text-lg leading-tight mb-1 group-hover:text-[#E6B964] transition-colors">
                    {college.name}
                  </h3>
                  <div className="flex items-center gap-1 text-gray-400 text-xs mb-4">
                    <MapPin size={12} className="text-[#E6B964]" /> {college.campus}
                  </div>

                  {/* Stats Row */}
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-gray-300 mb-5">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-[#E6B964] text-[#E6B964]" /> {college.rating}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} className="text-gray-400" /> {college.students}
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 size={14} className="text-[#E6B964]" /> {college.placement}
                    </div>
                  </div>

                  {/* Course Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {college.tags.map((tag, i) => (
                      <span key={i} className="px-2.5 py-1 bg-white/5 border border-white/10 text-gray-300 rounded text-[10px] font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer / Button */}
                  <div className="mt-auto pt-4 border-t border-white/10">
                    <button className="flex items-center gap-2 text-[#E6B964] font-bold text-sm hover:text-white transition-colors">
                      Explore College <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
                
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </section>
  );
}