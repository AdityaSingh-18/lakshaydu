"use client";

import React, { useState, useEffect } from "react";
import { Star, ArrowRight, Building2, Search, MapPin } from "lucide-react";
import LoginModal from "../LoginModal"; // Apna sahi path check kar lena

const ExploreCampuses: React.FC = () => {
    // States
    const [campuses, setCampuses] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    // Fetch data
    useEffect(() => {
        const fetchCampuses = async () => {
            setIsLoading(true);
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

    // Filter campuses
    const filteredCampuses = campuses.filter((campus) =>
        campus.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        campus.city.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <section className="w-full bg-gray-50 py-24 px-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-50/50 to-transparent pointer-events-none" />
            
            <div className="max-w-[1400px] mx-auto relative z-10">

                {/* Centralized Header Section */}
                <div className="flex flex-col items-center text-center mb-16 gap-6">
                    <div className="max-w-2xl flex flex-col items-center">
                        <div className="flex items-center gap-2 mb-4 bg-white px-4 py-1.5 rounded-full shadow-sm border border-gray-100">
                            <Star size={14} className="fill-indigo-600 text-indigo-600" />
                            <span className="text-indigo-600 text-xs font-bold tracking-[0.15em] uppercase">Our Campuses</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif font-extrabold text-gray-900 mb-6 tracking-tight">
                            Explore Our Campuses
                        </h2>
                        <p className="text-gray-500 text-lg mb-8 max-w-xl">
                            Discover world-class infrastructure, vibrant student life, and excellence across our diverse locations.
                        </p>
                    </div>

                    {/* Enhanced Centered Search Bar */}
                    <div className="relative w-full max-w-lg mx-auto group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="text-gray-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search campus or city..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border border-gray-200 shadow-sm rounded-2xl py-4 pl-12 pr-4 text-gray-900 font-medium focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder-gray-400 text-base"
                        />
                    </div>
                </div>

                {/* Loading State */}
                {isLoading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
                    </div>
                ) : filteredCampuses.length === 0 ? (
                    /* Empty State */
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Building2 size={32} className="text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Campuses Found</h3>
                        <p className="text-gray-500">We couldn't find any campus matching your search.</p>
                    </div>
                ) : (
                    /* Grid Layout for Real Data */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {filteredCampuses.map((campus) => (
                            <div 
                                key={campus.id} 
                                className="group relative bg-white rounded-[2rem] border border-gray-100 overflow-hidden flex flex-col hover:border-indigo-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(79,70,229,0.12)] transition-all duration-500 hover:-translate-y-2"
                            >
                                {/* Image Container */}
                                <div className="relative w-full h-56 bg-gray-100 overflow-visible">
                                    <div className="w-full h-full overflow-hidden rounded-t-[2rem]">
                                        {campus.image ? (
                                            <img 
                                                src={campus.image} 
                                                alt={campus.name} 
                                                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                                <Building2 size={48} className="text-gray-300" />
                                            </div>
                                        )}
                                    </div>
                                    
                                    {/* Centralized Floating Icon */}
                                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full border border-gray-100 flex items-center justify-center text-indigo-600 shadow-md z-20 group-hover:scale-110 group-hover:border-indigo-100 group-hover:bg-indigo-50 transition-all duration-500">
                                        <Building2 size={26} />
                                    </div>
                                </div>

                                {/* Centralized Content Section */}
                                <div className="p-6 pt-12 flex flex-col flex-1 relative z-10 items-center text-center">
                                    
                                    {/* Location Badge */}
                                    <div className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-100/50 px-3 py-1.5 rounded-full w-max mb-4">
                                        <MapPin size={9} className="text-indigo-600" />
                                        <span className="text-indigo-700 text-[9px] font-semibold tracking-wide truncate">
                                            {campus.location}, {campus.city}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-md font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-1">
                                        {campus.name}
                                    </h3>

                                    Description
                                    <p className="text-gray-500 text-sm leading-relaxed mb-8 font-medium flex-1 line-clamp-2 px-2">
                                        {campus.description || "Explore our beautiful campus equipped with state-of-the-art facilities and infrastructure."}
                                    </p>

                                    {/* High-Impact CTA Button */}
                                    <button
                                        onClick={() => {
                                            const slug = campus.name
                                              .trim()
                                              .replace(/\//g, '-')     // replace slash
                                              .replace(/&/g, 'and')    // replace &
                                              .replace(/\s+/g, '-')    // spaces to -
                                              .replace(/-+/g, '-');    // remove duplicate -
                                            window.location.href = `/campus/${slug}`;
                                        }}
                                        className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-gray-50 hover:bg-indigo-600 text-gray-700 hover:text-white py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-300 group/btn border border-gray-200 hover:border-indigo-600"
                                    >
                                        Explore Campus 
                                        <ArrowRight size={18} className="transform group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>

            {/* Modal Render */}
            {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} />}
        </section>
    );
};

export default ExploreCampuses;