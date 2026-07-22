"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ChevronLeft, ChevronRight, MapPin, ArrowRight,
  Grid, Train, Coffee, ShoppingBag, HeartPulse, Landmark, MoreHorizontal,
  Bus, CreditCard, ShieldPlus
} from "lucide-react";

export default function NearbyFacilities({ collegeId }: { collegeId: number }) {
  const [facilities, setFacilities] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState("All");
  const itemsPerPage = 8;

  // 1. DATA FETCHING FROM API
  useEffect(() => {
    if (collegeId) {
      fetch(`/api/nearby-places?college_id=${collegeId}`)
        .then(res => res.json())
        .then(data => setFacilities(data))
        .catch(err => console.error("Error loading facilities:", err));
    }
  }, [collegeId]);

  // Categories list dynamic banana
  const categories = [
    { name: "All", icon: Grid },
    { name: "Transport", icon: Train },
    { name: "Food & Cafe", icon: Coffee },
    { name: "Shopping", icon: ShoppingBag },
    { name: "Healthcare", icon: HeartPulse },
    { name: "Services", icon: Landmark },
    { name: "Others", icon: MoreHorizontal },
  ];

  // Logic: Active category ke hisaab se filter
  const filteredFacilities = activeCategory === "All" 
    ? facilities 
    : facilities.filter(f => f.category === activeCategory);

  const totalPages = Math.ceil(filteredFacilities.length / itemsPerPage);
  const currentFacilities = filteredFacilities.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  return (
    <section className="w-full bg-[#060b19] py-20 px-6 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="text-center mb-10">
          <div className="text-[#E6B964] text-xs font-bold tracking-[0.2em] uppercase mb-4">Nearby Facilities</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">All the important places near you within easy reach.</h2>
          <div className="w-16 h-1 bg-[#E6B964] mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => handleCategoryChange(cat.name)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeCategory === cat.name
                  ? "bg-[#E6B964] text-black shadow-[0_0_15px_rgba(230,185,100,0.4)]"
                  : "bg-transparent border border-white/10 text-white hover:border-[#E6B964]/50 hover:bg-white/5"
              }`}
            >
              <cat.icon size={16} />
              {cat.name}
            </button>
          ))}
        </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {currentFacilities.length > 0 ? (
    currentFacilities.map((f) => (
      /* Yahan <div> ki jagah <Link> ka use karo */
      <Link href={`/pg/${f.id}`} key={f.id} className="block h-full group">
        <div className="bg-[#0b1329]/80 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden relative hover:border-[#E6B964] transition-all duration-300 flex flex-col h-full cursor-pointer shadow-lg">
          
          <div className="relative h-44 w-full">
            <Image 
              src={f.cover_image || "/placeholder.jpg"} 
              alt={f.name} 
              fill 
              sizes="(max-width: 768px) 100vw, 25vw" 
              className="object-cover" 
            />
            <div className="absolute top-3 left-3 px-3 py-1 text-[10px] font-bold uppercase text-white rounded-md tracking-wider bg-blue-600">
              {f.category}
            </div>
          </div>

          <div className="p-4 flex items-center justify-between gap-3 bg-[#0b1329]">
            <div className="w-10 h-10 rounded-full bg-[#060b19] border border-white/10 flex items-center justify-center text-[#E6B964] shrink-0 group-hover:scale-110 transition-transform">
              <MapPin size={18} />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-white text-sm truncate group-hover:text-[#E6B964] transition-colors">{f.name}</h3>
              <div className="text-gray-400 text-xs flex items-center gap-1 mt-1 truncate">
                <MapPin size={12} /> 
                <span>{f.distance}</span>
              </div>
            </div>

            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 group-hover:bg-[#E6B964] group-hover:text-black group-hover:border-[#E6B964] transition-all shrink-0">
              <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </Link>
    ))
  ) : (
    <div className="col-span-full text-center py-12 text-gray-400">No facilities found.</div>
  )}
</div>
      </div>
    </section>
  );
}