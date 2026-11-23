"use client";

import React from "react";
import { Award, Briefcase, Globe, ShieldCheck } from "lucide-react";

const stats = [
  {
    num: "01",
    value: "2+",
    label: "Years of Experience",
    icon: Award,
  },
  {
    num: "02",
    value: "50+",
    label: "Projects Completed",
    icon: Briefcase,
  },
  {
    num: "03",
    value: "15+",
    label: "Industry Verticals",
    icon: Globe,
  },
  {
    num: "04",
    value: "99.9%",
    label: "Uptime & Reliability",
    icon: ShieldCheck,
  },
];

export default function DynamicStats() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F3F7FA] overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              PROVEN TRACK RECORD
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Engineering Reliable Web Systems for Growing Businesses
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Proven delivery metrics and technical milestones achieved by the Kodetri Technologies engineering team.
          </p>
        </div>

        {/* 4 Clean Minimal Cards without Description - Uniform Font Sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.num}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="group relative rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A8CC] p-6 sm:p-7 shadow-[0_2px_12px_rgba(3,58,105,0.03)] hover:shadow-[0_20px_45px_rgba(3,58,105,0.12)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-default min-h-[190px]"
              >
                {/* Subtle Watermark Step Number */}
                <span className="absolute top-4 right-5 text-3xl font-mono font-black text-slate-100 group-hover:text-[#EEF8FC] transition-colors select-none pointer-events-none">
                  {stat.num}
                </span>

                <div className="relative z-10">
                  {/* Icon Container with Hover Scale & Color Flip */}
                  <div className="w-12 h-12 rounded-xl bg-[#EEF8FC] text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-all duration-300 flex items-center justify-center mb-5 shadow-2xs group-hover:scale-110">
                    <Icon size={22} />
                  </div>

                  {/* Stat Value - Uniform Font Size */}
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#033a69] font-mono tracking-tight mb-2 group-hover:text-[#00A8CC] transition-colors duration-200">
                    {stat.value}
                  </div>

                  {/* Stat Label - Uniform Font Size */}
                  <h3 className="text-sm font-bold text-[#033a69] tracking-normal leading-snug">
                    {stat.label}
                  </h3>
                </div>

                {/* Animated Bottom Accent Line on Hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#00A8CC] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
