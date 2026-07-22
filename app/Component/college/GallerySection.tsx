"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

interface GallerySectionProps {
  // Database se jo string aayegi, use hum component mein parse karenge ya array pass karenge
  galleryData?: string | string[]; 
}

export default function GallerySection({ galleryData }: GallerySectionProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  // Data ko array mein convert karo
  let images: string[] = [];
  if (Array.isArray(galleryData)) {
    images = galleryData;
  } else if (typeof galleryData === 'string') {
    try {
      images = JSON.parse(galleryData);
    } catch (e) {
      console.error("Gallery parsing error", e);
    }
  }

  // Agar college ki koi gallery image nahi hai, toh section hide kar do
  if (images.length === 0) {
    return null;
  }

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % images.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <section className="w-full py-20 px-6 bg-[#060b19]">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#F3C657] mb-12 text-center flex items-center justify-center gap-3">
          <Images size={36} />College Gallery
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[600px]">
          {images.map((src, index) => (
            <div
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${index === 0 ? "md:row-span-2" : "h-48 md:h-full"}`}
            >
              <Image src={src} alt={`Gallery Image ${index + 1}`} fill className="object-cover hover:scale-105 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4">
          <button onClick={() => setSelectedImageIndex(null)} className="absolute top-8 right-8 text-white hover:text-[#E6B964]">
            <X size={40} />
          </button>
          <button onClick={prevImage} className="absolute left-8 text-white hover:text-[#E6B964]">
            <ChevronLeft size={48} />
          </button>
          
          <div className="relative w-full max-w-5xl h-[80vh]">
            <Image src={images[selectedImageIndex]} alt="Gallery Zoom" fill className="object-contain" />
          </div>

          <button onClick={nextImage} className="absolute right-8 text-white hover:text-[#E6B964]">
            <ChevronRight size={48} />
          </button>
        </div>
      )}
    </section>
  );
}