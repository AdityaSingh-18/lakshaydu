"use client";

import React from "react";
import { MapPin, Navigation, Footprints, Car, Train, Share2 } from "lucide-react";

export default function LocationSection({ locationData }: { locationData?: any }) {
    // locationData se address aur map_url nikal rahe hain
    const address = locationData?.address || "Address not specified";
    const mapUrl = locationData?.map_url || "";
    const transport = locationData?.transport || { walking: "N/A", auto: "N/A", metro: "N/A" };

    return (
        <section className="w-full py-20 px-6 bg-white">
            <div className="max-w-[1200px] mx-auto">

                <div className="text-center mb-16">
                    <span className="text-[#E6B964] text-sm font-bold tracking-[0.2em] uppercase mb-4 block">
                        LOCATION
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#060b19] mb-4">
                        Location
                    </h2>
                    <p className="text-gray-500">Easy to reach, well connected, right in the heart of the city.</p>
                    <div className="w-24 h-[2px] bg-[#F3C657] mx-auto mt-6"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Left Side: Details */}
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <MapPin className="text-[#F3C657] shrink-0 mt-1" size={24} />
                            <div>
                                <h3 className="font-bold text-lg text-[#060b19]">Location Details</h3>
                                <p className="text-gray-600">{address}</p>
                            </div>
                        </div>

                        <div className="space-y-4 border-t border-gray-100 pt-8">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3 text-gray-600"><Footprints size={20} /> Walking Time</div>
                                <span className="font-bold">{transport.walking}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3 text-gray-600"><Car size={20} /> By Auto</div>
                                <span className="font-bold">{transport.auto}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3 text-gray-600"><Train size={20} /> Nearest Metro</div>
                                <span className="font-bold">{transport.metro}</span>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            {mapUrl && (
                                <a href={mapUrl} target="_blank" rel="noreferrer" className="bg-[#060b19] text-white px-6 py-3 rounded-md flex items-center gap-2 hover:bg-[#1a2238] transition-all">
                                    <Navigation size={18} /> Get Directions
                                </a>
                            )}
                            <button className="border border-gray-300 px-6 py-3 rounded-md flex items-center gap-2 hover:bg-gray-50 transition-all">
                                <Share2 size={18} /> Share Location
                            </button>
                        </div>
                    </div>

                    {/* Right Side: Map */}
                    <div className="w-full h-[400px] bg-gray-100 rounded-2xl overflow-hidden shadow-inner border border-gray-200">
                        {mapUrl ? (
                            <iframe
                                src={mapUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                Map not available
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}