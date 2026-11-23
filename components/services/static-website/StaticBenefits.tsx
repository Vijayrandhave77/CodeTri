"use client";

import React from "react";
import {
  Zap,
  ShieldCheck,
  Search,
  Smartphone,
  Wallet,
  Wrench,
} from "lucide-react";

const benefits = [
  {
    num: "01",
    title: "Fast Loading Performance",
    icon: Zap,
    description:
      "Pre-rendered HTML served directly from global Edge CDNs with zero database queries, guaranteeing sub-second load times.",
  },
  {
    num: "02",
    title: "Enhanced Enterprise Security",
    icon: ShieldCheck,
    description:
      "No backend database or runtime server scripts, completely eliminating common SQL injection and CMS exploit vulnerabilities.",
  },
  {
    num: "03",
    title: "SEO-Friendly Architecture",
    icon: Search,
    description:
      "Search engine crawlers index clean, semantic static HTML effortlessly, resulting in higher organic rankings and 100/100 Core Web Vitals.",
  },
  {
    num: "04",
    title: "100% Fluid Responsiveness",
    icon: Smartphone,
    description:
      "Precision-crafted fluid breakpoints ensure your website renders flawlessly on all smartphones, tablets, laptops, and ultra-wide displays.",
  },
  {
    num: "05",
    title: "Low Operational Overhead",
    icon: Wallet,
    description:
      "Minimal computing and server resource requirements translate directly to drastically reduced ongoing hosting and infrastructure costs.",
  },
  {
    num: "06",
    title: "Hassle-Free Maintenance",
    icon: Wrench,
    description:
      "Zero fragile CMS plugins or database migrations to manage. Your site stays fast, intact, and reliable year after year.",
  },
];

export default function StaticBenefits() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F3F7FA] overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              KEY ADVANTAGES
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Why Choose a Static Website for Your Business?
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Engineering advantages that give your brand a lasting competitive edge in speed, security, and long-term reliability.
          </p>
        </div>

        {/* 6 Clean Editorial Cards (Strict Kodetri Brand Palette, Zero Badges) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={b.num}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="group relative p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A8CC] transition-all duration-300 shadow-[0_2px_12px_rgba(3,58,105,0.03)] hover:shadow-[0_16px_36px_rgba(3,58,105,0.08)] hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Large Watermark Step Number */}
                <span className="absolute top-4 right-5 text-3xl font-mono font-black text-slate-100 group-hover:text-[#EEF8FC] transition-colors select-none pointer-events-none">
                  {b.num}
                </span>

                <div className="relative z-10">
                  {/* Clean Icon Container in Kodetri Navy & Cyan */}
                  <div className="w-12 h-12 rounded-xl bg-[#EEF8FC] text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-all duration-300 flex items-center justify-center mb-5 shadow-2xs">
                    <Icon size={22} className="group-hover:scale-105 transition-transform" />
                  </div>

                  {/* Card Title */}
                  <h3 className="text-base sm:text-lg font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors duration-200 mb-2.5">
                    {b.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-xs sm:text-[13px] text-[#5A6E85] leading-relaxed font-normal">
                    {b.description}
                  </p>
                </div>

                {/* Subtle Brand Accent Indicator */}
                <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#033a69] transition-colors">
                  <span>Engineered In-House</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00A8CC] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
