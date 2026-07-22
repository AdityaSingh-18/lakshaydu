"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { UserSearch, BookOpen, Building2, FileCheck2, CheckCircle } from "lucide-react";

export default function RoadmapTimeline() {
  // Scroll track karne ke liye ref
  const containerRef = useRef(null);

  // Framer motion hook to track scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"], 
  });

  // Scale Y for the golden line
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const steps = [
    {
      id: 1,
      title: "Career Counselling",
      desc: "Understand student profile, strengths, and long-term career goals.",
      icon: <UserSearch size={24} />,
    },
    {
      id: 2,
      title: "Course Selection",
      desc: "Choose the best course and backup options based on your CUET expected scores.",
      icon: <BookOpen size={24} />,
    },
    {
      id: 3,
      title: "College Preference",
      desc: "Create a personalized preference sheet for DU CSAS portal to maximize your chances.",
      icon: <Building2 size={24} />,
    },
    {
      id: 4,
      title: "Document Verification",
      desc: "Complete document checking and form filling without any errors.",
      icon: <FileCheck2 size={24} />,
    },
    {
      id: 5,
      title: "Admission Confirmation",
      desc: "Secure your seat in the best possible college and pay the fees.",
      icon: <CheckCircle size={24} />,
    },
  ];

  return (
    // Background light gray diya hai taaki white cards alag se highlight hon
    <section className="w-full py-24 px-6 bg-gray-50 relative overflow-hidden" ref={containerRef}>
      
      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center mb-20 relative z-10">
        <span className="text-[#E6B964] text-sm md:text-base font-semibold tracking-widest uppercase mb-3 block">
          Step-by-Step Guide
        </span>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
          Your Journey to <span className="text-[#E6B964]">Delhi University</span>
        </h2>
        <p className="text-gray-600 text-base md:text-lg font-light">
          We simplify the complex admission process into 5 easy steps. Scroll down to see how we help you secure your seat.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="max-w-4xl mx-auto relative">
        
        {/* 1. The Dashed Background Line (Inactive) - Ab gray-300 kar diya h light mode ke liye */}
        <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-transparent border-l-2 border-dashed border-gray-300 md:-translate-x-1/2 z-0"></div>

        {/* 2. The Solid Golden Animated Line (Active on Scroll) */}
        <motion.div 
          className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[3px] bg-[#E6B964] md:-translate-x-[1.5px] z-0 origin-top shadow-[0_0_10px_#E6B964]"
          style={{ scaleY }}
        ></motion.div>

        {/* Timeline Items */}
        <div className="relative z-10 flex flex-col gap-12 md:gap-24">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;

            return (
              <div 
                key={step.id} 
                className={`flex flex-col md:flex-row items-start md:items-center w-full ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                
                {/* Desktop Empty Space for alignment */}
                <div className="hidden md:block w-1/2"></div>

                {/* Center Icon & Mobile alignment */}
                <div className="absolute left-6 md:static md:left-auto flex items-center justify-center w-20 h-20 md:mx-8 shrink-0">
                  {/* Icon ka background white kar diya hai light theme ke liye */}
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-[#E6B964] flex items-center justify-center text-[#E6B964] shadow-md z-10 relative">
                    <div className="absolute inset-0 bg-[#E6B964] opacity-[0.08] rounded-full"></div>
                    {step.icon}
                  </div>
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    // Card ko white background aur soft shadow diya hai
                    className="bg-white border border-gray-100 shadow-lg p-6 rounded-2xl hover:border-[#E6B964]/60 hover:shadow-xl transition-all"
                  >
                    <span className="text-[#E6B964] font-bold text-xl mb-1 block opacity-80">0{step.id}</span>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm md:text-base font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}