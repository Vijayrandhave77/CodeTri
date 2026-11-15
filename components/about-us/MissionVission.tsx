"use client";
import React from "react";
import Image from "next/image";
import { Target, Rocket, Award, ArrowRight } from "lucide-react";

interface PurposeCard {
  title: string;
  tag: string;
  desc: string;
  image: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const items: PurposeCard[] = [
  {
    title: "Our Mission",
    tag: "Client Impact",
    desc: "To deliver clean, secure, and user-friendly web and mobile applications that solve everyday business challenges for startups and growing enterprises worldwide.",
    image: "/img/mission_modern.jpg",
    icon: Rocket,
  },
  {
    title: "Our Values",
    tag: "Zero Compromise",
    desc: "Transparent communication, reliable milestones, and zero technical shortcuts. Whether you are in Indore or collaborating across global timezones, we keep you in the loop.",
    image: "/img/values_modern.jpg",
    icon: Award,
  },
  {
    title: "Our Vision",
    tag: "Global Standard",
    desc: "To be central India’s leading digital product studio, trusted internationally by founders and businesses for engineering excellence and lasting partnerships.",
    image: "/img/vision_modern.jpg",
    icon: Target,
  },
];

export default function MissionVision() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t border-b border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading - Matching Other Pages */}
        <div data-aos="fade-up" className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              OUR CORE PILLARS
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight mb-3">
            Purpose & <span className="text-[#00A8CC]">Principles</span>
          </h2>

          <p className="text-[#5A6E85] text-sm sm:text-base font-normal">
            The foundation that guides how we write code, treat our partners, and deliver long-term value.
          </p>
        </div>

        {/* 3 Purpose Cards with Enhanced Hover Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="group bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-[#00A8CC] shadow-[0_4px_20px_rgba(3,58,105,0.03)] hover:shadow-[0_20px_45px_rgba(3,58,105,0.1)] hover:-translate-y-2 transition-all duration-400 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Image Container with Smooth Zoom on Hover */}
                  <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden mb-5 bg-slate-100">
                    <Image
                      src={item.image}
                      alt={`${item.title} - Kodetri Technologies Software Engineering`}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#033a69]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    
                    {/* Floating Icon Badge with Hover Animation */}
                    <div className="absolute bottom-3 left-3 w-11 h-11 rounded-xl bg-white/95 backdrop-blur-md text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white group-hover:scale-110 group-hover:rotate-3 flex items-center justify-center shadow-md border border-white/60 transition-all duration-300">
                      <Icon size={20} />
                    </div>

                    {/* Top Right Tag */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/60 text-[10px] font-bold tracking-wider uppercase text-[#033a69] shadow-2xs">
                      {item.tag}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#033a69] mb-2 group-hover:text-[#00A8CC] transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#5A6E85] text-xs sm:text-[13.5px] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Action Hint */}
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#033a69] group-hover:text-[#00A8CC] transition-colors">
                  <span>Kodetri Standard</span>
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
