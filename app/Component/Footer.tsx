"use client"; // 1. Ye add karna zaroori hai

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // 2. Ye import add kiya

import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight
} from "lucide-react";
import Image from "next/image";

import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

interface LinkItem {
  name: string;
  url: string;
}

const Footer: React.FC = () => {
  const pathname = usePathname(); // 3. Pathname fetch kiya

  // 4. Ye condition lagayi: Agar URL /admin se start ho, toh Footer hide kar do
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const quickLinks: LinkItem[] = [
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
    { name: "DU Colleges", url: "/colleges" },
    { name: "Admission Services", url: "/services" },
    { name: "Success Stories", url: "/reviews" },
  ];

  const supportLinks: LinkItem[] = [
    { name: "FAQ", url: "/faq" },
    { name: "Contact Us", url: "/contact" },
    { name: "Privacy Policy", url: "/privacy" },
    { name: "Terms & Conditions", url: "/terms" },
  ];

  return (
    <footer className="relative w-full bg-[#03060c] pt-24 pb-8 border-t border-white/10 overflow-hidden">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#E6B964]/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

          <div className="flex flex-col">
            <Link href="/" className="flex flex-col mb-6">
              <div className="relative w-10 h-10 md:w-30 md:h-18 flex-shrink-0">
                <Image
                  src="/img/lo.png"
                  alt="Lakseraj Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-white text-sm font-light leading-relaxed mb-8 pr-4">
              Your most trusted companion for Delhi University admissions. We provide expert counseling, form assistance, and PG hunting to make your journey seamless.
            </p>
            <div className="flex items-center gap-4">
              {[
                <FaFacebookF key="fb" size={16} />,
                <FaInstagram key="ig" size={16} />,
                <FaTwitter key="tw" size={16} />,
                <FaLinkedinIn key="li" size={16} />
              ].map((icon, i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#E6B964] hover:text-black hover:border-[#E6B964] transition-all cursor-pointer">
                  {icon}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg tracking-wide">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.url} className="text-white hover:text-[#E6B964] text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-[#E6B964] transition-colors"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg tracking-wide">Support</h4>
            <ul className="flex flex-col gap-4">
              {supportLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.url} className="text-white hover:text-[#E6B964] text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-[#E6B964] transition-colors"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg tracking-wide">Contact Us</h4>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-[#E6B964] shrink-0 mt-0.5" />
                <span className="text-white text-sm font-light leading-relaxed">
                  Lakseraj Counseling Center, Near North Campus, Delhi University, New Delhi - 110007
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-[#E6B964] shrink-0" />
                <span className="text-white text-sm font-light hover:text-white transition-colors cursor-pointer">
                  +91 98765 43210
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-[#E6B964] shrink-0" />
                <span className="text-white text-sm font-light hover:text-white transition-colors cursor-pointer">
                  support@lakseraj.com
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-white text-xs font-light">
            &copy; {new Date().getFullYear()} Lakseraj. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white text-xs font-light">
            Designed with <span className="text-[#E6B964]">♥</span> for DU Aspirants
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;