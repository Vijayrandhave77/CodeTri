"use client";
import React from "react";
import {
  Briefcase,
  Home,
  Users,
  ShoppingBag,
  BookOpen,
  Globe
} from "lucide-react";

const suitedFor = [
  { icon: Briefcase, title: "Small Businesses" },
  { icon: Home, title: "Startups & New Brands" },
  { icon: Users, title: "Personal Portfolios" },
  { icon: ShoppingBag, title: "Service Companies" },
  { icon: BookOpen, title: "Educational Sites" },
  { icon: Globe, title: "Corporate Profiles" },
];

const StaticWebsiteBestSuited = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-32 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            WHO IS IT FOR?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Static Websites Are <span className="text-[#4DB7FF]">Ideal For</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Businesses that value speed, security, and simplicity above all else.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* TIMELINE */}
        <div className="relative pt-20 pb-20 lg:pt-32 lg:pb-32">
          {/* HORIZONTAL LINE */}
          <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#4DB7FF]/20 to-transparent transform -translate-y-1/2 hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-y-24 lg:gap-y-0 gap-x-12 relative z-10">
            {suitedFor.map((item, index) => {
              const isTop = index % 2 === 0;

              return (
                <div
                  key={index}
                  className="relative flex flex-col items-center group"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  {/* CONTENT (TOP or BOTTOM) */}
                  <div className={`
                    flex flex-col items-center text-center
                    lg:absolute lg:left-1/2 lg:-translate-x-1/2
                    ${isTop
                      ? "lg:bottom-full lg:mb-16 mb-6"
                      : "lg:top-full lg:mt-16 mt-6 order-last"
                    }
                    transition-all duration-300 group-hover:-translate-y-1
                  `}>
                    <h3 className="text-sm md:text-base font-bold text-[#064268] max-w-[120px] lg:max-w-[140px] group-hover:text-[#4DB7FF] transition-colors">
                      {item.title}
                    </h3>
                    <div className={`
                      hidden lg:block w-px h-16 bg-gradient-to-b mx-auto
                      ${isTop ? "from-transparent to-[#4DB7FF]/30 mt-4" : "from-[#4DB7FF]/30 to-transparent mb-4 order-first"}
                    `} />
                  </div>

                  {/* ICON NODE */}
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-[#4DB7FF] blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 scale-150" />
                    <div className="relative w-20 h-20 rounded-2xl bg-white border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.06)] flex items-center justify-center text-[#064268] text-3xl transition-all duration-500 group-hover:bg-[#064268] group-hover:text-white group-hover:scale-110 group-hover:-rotate-6">
                      <item.icon className="w-10 h-10" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaticWebsiteBestSuited;
