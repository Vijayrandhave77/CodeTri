"use client";

import React from "react";
import { FiCompass, FiLayout, FiCode, FiShield, FiSend } from "react-icons/fi";

const steps = [
  {
    step: "01",
    title: "Discovery & Architecture",
    desc: "We analyze your content structure, required custom post types, WooCommerce specs, and SEO URL hierarchies.",
    icon: FiCompass,
  },
  {
    step: "02",
    title: "Figma UI/UX Prototyping",
    desc: "Every screen is designed from scratch in Figma with tailored desktop and mobile layouts for your review and sign-off.",
    icon: FiLayout,
  },
  {
    step: "03",
    title: "Bespoke Theme & Block Coding",
    desc: "We code custom Gutenberg blocks and clean PHP templates without third-party page builder bloat or unnecessary plugins.",
    icon: FiCode,
  },
  {
    step: "04",
    title: "Security & Speed Audits",
    desc: "Comprehensive testing for sub-second Core Web Vitals, cross-browser compatibility, payment gateway sandbox runs, and WAF rules.",
    icon: FiShield,
  },
  {
    step: "05",
    title: "Launch & Team Walkthrough",
    desc: "Zero-downtime deployment to your hosting server followed by a recorded video walkthrough training session for your staff.",
    icon: FiSend,
  },
];

export default function WordpressProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              DELIVERY WORKFLOW
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Our 5-Step WordPress Delivery Process
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Agile, transparent, and structured milestones ensuring your site launches on time and within budget.
          </p>
        </div>

        {/* 5-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="group relative bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200/80 hover:border-[#00A8CC] transition-all duration-300 hover:-translate-y-1 hover:bg-white shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-[#B0E0E9] group-hover:text-[#00A8CC] transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white group-hover:bg-[#033a69] text-[#033a69] group-hover:text-white transition-colors duration-200 flex items-center justify-center shadow-2xs">
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#033a69] mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#5A6E85] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
