import React from "react";
import Image from "next/image";
import { Star, Quote, ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function SuccessStories() {
  const testimonials = [
    {
      id: 1,
      name: "Aarav Sharma",
      college: "Hindu College",
      course: "B.A. (Hons) Political Science",
      image: "/img/student1.jpg", // Student ki photo ka path
      review: "Lakseraj made the CSAS portal so easy for me. Their preference sheet strategy was spot on. I scored 780/800 and got my dream college in the first round itself!",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya Desai",
      college: "Miranda House",
      course: "B.Sc (Hons) Physics",
      image: "/img/student2.jpg",
      review: "I was very confused about which colleges to target with my score. The 1-on-1 counseling cleared all my doubts. Even helped me find a safe PG near North Campus.",
      rating: 5,
    },
    {
      id: 3,
      name: "Rohan Kapoor",
      college: "SRCC",
      course: "B.Com (Hons)",
      image: "/img/student3.jpg",
      review: "The document verification alerts saved me! I almost missed a deadline, but the Lakseraj team's WhatsApp update kept me on track. Best investment for my future.",
      rating: 5,
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-white relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-gray-50 to-white z-0"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E6B964]/10 rounded-full blur-3xl z-0"></div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 border border-gray-200 mb-4">
            <GraduationCap size={16} className="text-[#E6B964]" />
            <span className="text-gray-800 text-sm font-medium">Proven Results</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
            Our <span className="text-[#E6B964]">Success</span> Stories
          </h2>
          <p className="text-gray-600 text-lg font-light">
            Don't just take our word for it. Hear from the students who secured their seats at Delhi University's top colleges with our expert guidance.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(230,185,100,0.12)] hover:-translate-y-1 transition-all duration-300 relative group flex flex-col"
            >
              {/* Large Quote Icon in Background */}
              <div className="absolute top-6 right-6 text-gray-100 group-hover:text-[#E6B964]/10 transition-colors duration-300">
                <Quote size={60} className="rotate-180" />
              </div>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#E6B964] text-[#E6B964]" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-600 font-light leading-relaxed mb-8 relative z-10 flex-grow">
                "{item.review}"
              </p>

              {/* Student Profile Info */}
              <div className="flex items-center gap-4 relative z-10 border-t border-gray-100 pt-6">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 relative shrink-0 border-2 border-white shadow-md">
                  {/* Replace with actual image paths, using a generic avatar for now */}
                  <Image 
                    src={item.image} 
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold text-base">{item.name}</h4>
                  <p className="text-[#E6B964] text-sm font-medium">{item.college}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.course}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action at bottom of reviews */}
        <div className="mt-16 flex justify-center">
          <Link 
            href="/contact" 
            className="group flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full font-medium hover:bg-[#E6B964] hover:text-black transition-all duration-300 shadow-lg"
          >
            Start Your DU Journey Today 
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}