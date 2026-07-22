"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, FileSignature, Home, BellRing, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPremium() {
  const services = [
    {
      id: "01",
      title: "1-on-1 Expert Counseling",
      desc: "Personalized strategy based on your CUET score. We help you rank colleges and choose the exact course to maximize your admission chances.",
      icon: <Compass size={32} strokeWidth={1.5} />,
      link: "/counseling",
    },
    {
      id: "02",
      title: "CSAS Form & Documents",
      desc: "We handle your preference sheets and verify all necessary documents to ensure zero rejections during the critical CSAS portal phases.",
      icon: <FileSignature size={32} strokeWidth={1.5} />,
      link: "/form-support",
    },
    {
      id: "03",
      title: "Real-time Alerts & Updates",
      desc: "Never miss a deadline. Get instant WhatsApp alerts for cutoff drops, vacant seats, and physical verification dates right on your phone.",
      icon: <BellRing size={32} strokeWidth={1.5} />,
      link: "/alerts",
    },
    {
      id: "04",
      title: "Premium PG & Hostel Hunt",
      desc: "Finding safe accommodation is tough. We connect you with verified PGs and trusted flatmates near North and South Campus before the rush.",
      icon: <Home size={32} strokeWidth={1.5} />,
      link: "/accommodation",
    },
  ];

  // Framer Motion variants for stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full py-28 px-6 bg-[#03050a] overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#E6B964] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.03] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500 rounded-full mix-blend-screen filter blur-[150px] opacity-[0.02] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Minimal Premium Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-[#E6B964]"></div>
              <span className="text-[#E6B964] text-sm font-medium tracking-[0.2em] uppercase">
                Our Expertise
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
              End-to-End <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E6B964] to-[#f4d08a]">Support</span>
            </h2>
          </div>
          
          <p className="text-gray-400 text-base md:text-lg max-w-md font-light leading-relaxed">
            From your first CUET mock test to your first day in a DU classroom, we ensure a seamless and stress-free journey.
          </p>
        </div>

        {/* 2x2 Clean Grid layout with Framer Motion */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              variants={cardVariants}
              className="group relative p-10 md:p-12 rounded-[2rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-[#E6B964]/30 transition-all duration-500 backdrop-blur-xl overflow-hidden cursor-pointer"
            >
              {/* Subtle hover gradient inside the card */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#E6B964]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10 flex flex-col h-full justify-between">
                
                {/* Top Row: Icon & ID */}
                <div className="flex justify-between items-start mb-12">
                  <div className="w-16 h-16 rounded-2xl bg-[#0a0f1c] border border-white/10 flex items-center justify-center text-[#E6B964] group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(230,185,100,0.2)] transition-all duration-500">
                    {service.icon}
                  </div>
                  <span className="text-5xl font-serif font-bold text-white/[0.03] group-hover:text-white/[0.1] transition-colors duration-500">
                    {service.id}
                  </span>
                </div>

                {/* Bottom Row: Text & Link */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-wide group-hover:text-[#E6B964] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 font-light leading-relaxed mb-8">
                    {service.desc}
                  </p>
                  
                  <Link href={service.link} className="inline-flex items-center gap-3 text-sm font-medium text-white uppercase tracking-widest group-hover:text-[#E6B964] transition-colors">
                    Discover More 
                    <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#E6B964] group-hover:translate-x-2 transition-all duration-300">
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}