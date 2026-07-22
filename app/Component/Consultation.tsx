"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, User, ShieldCheck, Clock, GraduationCap, Calendar, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Consultation() {
    const features = [
        {
            icon: <User size={20} className="text-[#E6B964]" />,
            title: "Personal Guidance",
            desc: "One-to-one counselling tailored just for you.",
        },
        {
            icon: <ShieldCheck size={20} className="text-[#E6B964]" />,
            title: "100% Transparent",
            desc: "No hidden charges, complete transparency.",
        },
        {
            icon: <Clock size={20} className="text-[#E6B964]" />,
            title: "Timely Support",
            desc: "Right information at the right time.",
        },
        {
            icon: <GraduationCap size={20} className="text-[#E6B964]" />,
            title: "Proven Results",
            desc: "5000+ students successfully guided.",
        },
    ];

    return (
        <section className="relative w-full bg-white py-20 lg:py-28 overflow-hidden flex items-center">

            <div className="max-w-[1400px] mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-16 lg:gap-8">

                {/* ================= LEFT SIDE (TEXT & CTA) ================= */}
                <div className="w-full lg:w-[60%] relative z-20">

                    {/* Top Badge */}
                    <div className="flex items-center gap-2 mb-4">
                        <Sparkles size={16} className="text-[#E6B964]" />
                        <span className="text-[#E6B964] text-xs font-bold tracking-[0.15em] uppercase">
                            Personal Consultation
                        </span>
                    </div>

                    {/* Headings */}
                    <h2 className="text-5xl md:text-6xl lg:text-[64px] font-serif font-bold text-gray-900 leading-[1.05] mb-5 tracking-tight">
                        Ready to Begin Your <br />
                        <span className="text-[#E6B964]">DU Journey?</span>
                    </h2>

                    <p className="text-gray-600 text-base md:text-lg max-w-xl font-light mb-8 leading-relaxed">
                        Get expert guidance from Lakseraj and take the first step towards your dream college. We simplify the entire admission process for you.
                    </p>

                    {/* Divider with Diamond */}
                    <div className="flex items-center gap-4 mb-10 w-max">
                        <div className="w-16 h-[1px] bg-gray-200"></div>
                        <div className="w-2 h-2 rotate-45 bg-[#E6B964]"></div>
                        <div className="w-16 h-[1px] bg-gray-200"></div>
                    </div>

                    {/* 4 Features Inline (Matching Image Layout) */}
                    <div className="flex flex-wrap lg:flex-nowrap items-start justify-between gap-6 lg:gap-4 mb-12">
                        {features.map((item, index) => (
                            <div key={index} className="flex flex-col items-center text-center w-[45%] lg:w-[23%]">
                                <div className="w-12 h-12 rounded-full border border-[#E6B964]/40 flex items-center justify-center mb-3 shadow-sm">
                                    {item.icon}
                                </div>
                                <h4 className="text-[#E6B964] font-bold text-sm mb-1.5">{item.title}</h4>
                                <p className="text-gray-500 text-[11px] leading-relaxed px-1">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center gap-5">
                        {/* Golden Primary Button */}
                        <Link
                            href="/book"
                            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#E6B964] to-[#f4d08a] text-black font-bold text-sm rounded-xl flex items-center justify-center gap-3 hover:scale-105 transition-transform duration-300 shadow-[0_10px_30px_rgba(230,185,100,0.3)]"
                        >
                            <Calendar size={18} />
                            Book Your Consultation Now
                            <ArrowRight size={18} />
                        </Link>

                        {/* WhatsApp Secondary Button */}
                        <Link
                            href="https://wa.me/919876543210"
                            className="w-full sm:w-auto px-8 py-3 border border-gray-300 text-gray-700 font-bold rounded-xl flex items-center justify-center gap-4 hover:border-[#25D366] hover:bg-[#25D366]/5 transition-all duration-300 group"
                        >
                            <div className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-[#25D366]">
                                <MessageCircle size={20} className="text-[#25D366]" />
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide">Chat on WhatsApp</span>
                                <span className="text-sm font-bold text-gray-900">+91 98765 43210</span>
                            </div>
                        </Link>
                    </div>
                </div>


                {/* ================= RIGHT SIDE (IMAGE & OVERLAYS) ================= */}
                <div className="w-full lg:w-[45%] h-[500px] lg:h-[700px] relative z-10 flex justify-center lg:justify-end items-end mt-12 lg:mt-0">

                    {/* Curved Background Shape (Light Golden/Gray for White Theme) */}
                    <div className="absolute top-0 right-[-10%] w-[110%] h-[90%]  rounded-l-[250px] border-l-[4px] border-[#E6B964]/50 shadow-inner overflow-hidden z-0">
                        
                        {/* Halftone Dot Pattern */}
                        <div className="absolute inset-y-0 right-0 w-full opacity-0" 
                             >
                        </div>

                        {/* Background Faded Building */}
                        <Image
                            src="/img/db2a14be-f7c9-4890-8adc-4a30017dd573.png"
                            alt="DU Background"
                            fill
                            className="object-cover "
                            
                        />
                    </div>

                    {/* Expert / Counselor Image */}
                    <div className="relative w-[85%] h-full z-10 flex justify-center items-end">
                        <Image
                            src="/img/download.png"
                            alt="Lakseraj Expert"
                            fill
                            className="object-contain object-bottom"
                            priority
                        />
                    </div>

                    {/* 10+ Years Experience Badge */}
                    <div className="absolute top-10 right-4 lg:right-10 w-24 h-24 lg:w-28 lg:h-28 bg-gray-900 rounded-full border-4 border-[#E6B964] flex flex-col items-center justify-center text-center shadow-2xl z-20">
                        <span className="text-[#E6B964] text-xs font-bold uppercase mb-0.5">👑</span>
                        <span className="text-[#E6B964] text-xl lg:text-2xl font-bold leading-none mb-1">10+</span>
                        <span className="text-white text-[9px] lg:text-[10px] tracking-widest uppercase px-2 leading-tight">Years of<br />Experience</span>
                    </div>

                    {/* Signature Overlay (Mid Left) */}
                    <div className="absolute top-1/2 left-0 lg:-left-12 -translate-y-1/2 z-20 hidden md:flex flex-col items-start bg-white/60 backdrop-blur-md p-4 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="text-3xl font-serif italic text-[#E6B964] tracking-wider mb-1">Lakseraj</h3>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] max-w-[120px]">
                            Delhi University Admission Expert
                        </p>
                    </div>

                    {/* Bottom Floating Card (Let's Talk) */}
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 bg-white rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 w-[90%] sm:w-[320px] text-center z-30">
                        <span className="text-[#E6B964] text-[10px] font-bold tracking-widest uppercase bg-[#E6B964]/10 px-3 py-1 rounded-full mb-3 inline-block">
                            Still Have Questions?
                        </span>
                        <h4 className="text-2xl font-serif font-bold text-gray-900 mb-2">Let's Talk!</h4>
                        <p className="text-gray-500 text-xs leading-relaxed">
                            Book a free discovery call with our expert team to clear all your DU admission doubts.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}