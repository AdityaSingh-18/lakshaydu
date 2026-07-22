"use client";

import React from "react";
import { Wifi, BookOpen, Activity, Coffee, Presentation, FlaskConical, Users, ShieldCheck, Star } from "lucide-react";

export default function Amenities({ amenitiesData }: { amenitiesData?: any }) {

  // 1. DATA PARSING - Ye double stringify ko bhi theek kar dega
  let dbAmenities: string[] = [];
  try {
    if (Array.isArray(amenitiesData)) {
      dbAmenities = amenitiesData;
    } else if (typeof amenitiesData === 'string') {
      let parsed = JSON.parse(amenitiesData);
      if (typeof parsed === 'string') {
        parsed = JSON.parse(parsed); // Agar DB ne 2 baar string bana diya ho
      }
      if (Array.isArray(parsed)) {
        dbAmenities = parsed;
      }
    }
  } catch (error) {
    console.error("Amenities parse error:", error);
  }

  // AGAR COLLEGE ME AMENITIES NULL HAI TOH SECTION HIDE KAR DO (No Red Box)
  if (!dbAmenities || dbAmenities.length === 0) {
    return null;
  }

  // 2. SMART ICON LOGIC
  const getIconAndDesc = (text: string) => {
    const t = text.toLowerCase();
    if (t.includes("wi-fi") || t.includes("wifi") || t.includes("internet")) return { icon: Wifi, desc: "High-speed internet access" };
    if (t.includes("librar") || t.includes("book")) return { icon: BookOpen, desc: "Vast collection of resources" };
    if (t.includes("sport") || t.includes("game") || t.includes("play") || t.includes("ground")) return { icon: Activity, desc: "Indoor & outdoor sports" };
    if (t.includes("cafe") || t.includes("food") || t.includes("canteen")) return { icon: Coffee, desc: "Hygienic and affordable food" };
    if (t.includes("audi") || t.includes("seminar") || t.includes("hall") || t.includes("event")) return { icon: Presentation, desc: "Modern event spaces" };
    if (t.includes("lab") || t.includes("research") || t.includes("science")) return { icon: FlaskConical, desc: "Well-equipped facilities" };
    if (t.includes("support") || t.includes("counsel") || t.includes("student")) return { icon: Users, desc: "Guidance and counseling" };
    if (t.includes("secur") || t.includes("cctv") || t.includes("safe")) return { icon: ShieldCheck, desc: "24/7 safe campus" };
    return { icon: Star, desc: "Campus facility" };
  };

  return (
    <section className="w-full bg-[#fcfcfc] py-20 px-6">
      <div className="max-w-[1400px] mx-auto">

        {/* GOLDEN HEADER */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-[#F3C657]"></div>
            <span className="text-[#F3C657] text-sm md:text-base font-semibold tracking-widest uppercase block">
              Amenities
            </span>
            <div className="w-12 h-[2px] bg-[#F3C657]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#1e1b4b] mb-4">
            World-Class <span className="text-[#F3C657]">Facilities</span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg">
            Everything for a better learning and living experience
          </p>
        </div>

        {/* DATA MAPPING */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dbAmenities.map((item, index) => {
            const { icon: Icon, desc } = getIconAndDesc(item);

            return (
              <div
                key={index}
                className="bg-white border border-gray-200/80 rounded-2xl p-6 flex items-start gap-5 hover:border-[#F3C657]/50 hover:shadow-[0_8px_30px_rgba(243,198,87,0.15)] transition-all duration-300 group cursor-pointer"
              >
                <div className="w-14 h-14 shrink-0 rounded-full bg-[#F3C657]/10 flex items-center justify-center text-[#F3C657] group-hover:bg-[#F3C657] group-hover:text-white transition-colors duration-300">
                  <Icon size={24} strokeWidth={2} />
                </div>
                <div className="flex flex-col pt-1">
                  <h3 className="text-[#1e1b4b] font-bold text-base mb-1.5 group-hover:text-[#F3C657] transition-colors">
                    {item}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}