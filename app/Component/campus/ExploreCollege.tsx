"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Search, MapPin, BookOpen, GraduationCap, Bookmark, Star, ArrowRight, Users, CheckCircle2, ChevronLeft, ChevronRight, Building2 } from "lucide-react";

// Hum is component mein 'selectedCampusName' as a prop le rahe hain
interface CollegeExplorerProps {
  selectedCampusName?: string | null;
}

export default function CollegeExplorer({ selectedCampusName }: CollegeExplorerProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [colleges, setColleges] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Database se saare colleges fetch karna
  useEffect(() => {
    const fetchColleges = async () => {
      setIsLoading(true);
      try {
        const url = selectedCampusName
          ? `/api/colleges?campus=${encodeURIComponent(selectedCampusName)}`
          : "/api/colleges";

        const res = await fetch(url);
        const result = await res.json();
        if (res.ok) {
          setColleges(result.data);
        }
      } catch (error) {
        console.error("Error fetching colleges:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchColleges();
  }, []);

  return (
    <section id="colleges" className="w-full  bg-white py-20 relative overflow-hidden">

      {/* Header Graphics */}
      <div className="absolute top-0 left-0 w-[35%] lg:w-[28%] h-[400px] z-0 hidden md:block">
        <div className="w-full h-full rounded-r-[250px] border-r-[6px] border-[#E6B964] overflow-hidden relative shadow-[10px_0_30px_rgba(230,185,100,0.1)] bg-[#0b1329]">
          <img src="/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png" alt="Lakseraj Expert" className="w-full h-full object-cover object-top" />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center pt-8 pb-20 px-6">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-12 h-[1px] bg-[#E6B964]"></div>
          <div className="text-[#E6B964] text-xs font-bold tracking-[0.2em] uppercase flex items-center gap-2">
            <Star size={14} className="fill-[#E6B964]" /> College Explorer
          </div>
          <div className="w-12 h-[1px] bg-[#E6B964]"></div>
        </div>

        {/* Dynamic Heading based on Selection */}
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-black mb-6 leading-tight">
          Explore Colleges of <br />
          <span className="text-[#E6B964]">{selectedCampusName ? selectedCampusName : "Delhi University"}</span>
        </h2>
        <p className="text-black text-sm md:text-base max-w-2xl mx-auto font-light mb-8">
          Discover prestigious colleges, courses, and records within {selectedCampusName ? `the ${selectedCampusName}` : "our campuses"}.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="max-w-[1400px] mx-auto px-6 relative z-10 pb-10">

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#E6B964]"></div>
          </div>
        ) : colleges.length === 0 ? (
          <div className="text-center py-20">
            <Building2 size={48} className="mx-auto text-gray-600 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Colleges Found</h3>
            <p className="text-gray-400">There are no colleges listed under this campus yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {colleges.map((college) => (
              <div
                key={college.id}
                className="group relative bg-white rounded-[2rem] border border-gray-100 overflow-hidden flex flex-col hover:border-indigo-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(79,70,229,0.12)] transition-all duration-500 hover:-translate-y-2 h-full"
              >
                {/* Image Container */}
                <div className="relative h-44 w-full bg-gray-100 overflow-visible">
                  <div className="w-full h-full overflow-hidden rounded-t-[2rem]">
                    {college.image ? (
                      <img
                        src={college.image}
                        alt={college.name}
                        className="w-full h-full scale-110 object-cover transform group-hover:scale-120 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex justify-center items-center bg-gray-100">
                        <Building2 size={40} className="text-gray-300" />
                      </div>
                    )}
                  </div>

                  {/* Modern Glassmorphic Bookmark Icon */}
                  <div className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-md rounded-full border border-gray-200 flex items-center justify-center text-gray-400 shadow-sm cursor-pointer hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all duration-300 z-10">
                    <Bookmark size={16} />
                  </div>

                </div>

                {/* Centralized Content Section */}
                <div className="p-6 flex flex-col flex-grow items-center text-center relative z-10">

                  {/* Location Badge */}
                  <div className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-100/50 px-3 py-1.5 rounded-full w-max mb-4">
                    <MapPin size={12} className="text-indigo-600" />
                    <span className="text-indigo-700 text-xs font-semibold tracking-wide truncate">
                      {college.campus_name}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-gray-900 text-lg leading-tight mb-4 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-2">
                    {college.name}
                  </h3>

                  {/* Mock Stats - Beautifully Centralized */}
                  <div className="flex items-center justify-center gap-3 text-[13px] font-medium text-gray-500 mb-6 w-full">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-amber-400 text-amber-400" /> 4.5
                    </div>
                    <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                    <div className="flex items-center gap-1">
                      <Users size={14} className="text-indigo-400" /> 5k+
                    </div>
                    <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 size={14} className="text-emerald-500" /> 90%
                    </div>
                  </div>



                  {/* High-Impact Full Width CTA Button (Replaces naked text link) */}
                  <Link
                    href={`/college/${college.name.trim().replace(/\s+/g, '-').toLowerCase()}`}
                    className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-gray-50 hover:bg-indigo-600 text-gray-700 hover:text-white py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-300 group/btn border border-gray-200 hover:border-indigo-600"
                  >
                    Explore College
                    <ArrowRight size={16} className="transform group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination Section */}
        {/* {filteredColleges.length > 0 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button onClick={() => setCurrentPage(1)} className="w-10 h-10 rounded-md border border-white/10 flex items-center justify-center text-white hover:border-[#E6B964]"><ChevronLeft size={20} /></button>
            <button className="w-10 h-10 rounded-md bg-[#E6B964] text-black font-bold">1</button>
            <button onClick={() => setCurrentPage(2)} className="w-10 h-10 rounded-md border border-white/10 flex items-center justify-center text-white hover:border-[#E6B964]"><ChevronRight size={20} /></button>
          </div>
        )} */}
      </div>
    </section>
  );
}