"use client";

import React from "react";
import { FiSearch, FiLayout, FiCode, FiCheckSquare, FiUploadCloud } from "react-icons/fi";

const steps = [
  {
    step: "01",
    title: "Discovery & Scoping",
    desc: "We analyze target user flows, competitor benchmarks, platform constraints, and system integrations to define a comprehensive SRS.",
    icon: FiSearch,
  },
  {
    step: "02",
    title: "UI/UX & Interactive Prototype",
    desc: "Our design team crafts intuitive wireframes and Figma prototypes formatted to iOS HIG and Android Material guidelines for your approval.",
    icon: FiLayout,
  },
  {
    step: "03",
    title: "Sprint-Driven Engineering",
    desc: "We develop client applications in bi-weekly agile milestones, providing real-time TestFlight and APK test builds at every stage.",
    icon: FiCode,
  },
  {
    step: "04",
    title: "Multi-Device QA & Lab Testing",
    desc: "Rigorous automated testing for battery consumption, edge-case network dropouts, memory leaks, and screen resolutions.",
    icon: FiCheckSquare,
  },
  {
    step: "05",
    title: "Store Publishing & Launch",
    desc: "End-to-end guidance through Apple App Store review and Google Play Store policies, followed by live analytics monitoring.",
    icon: FiUploadCloud,
  },
];

export default function MobileProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              OUR WORKFLOW
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            How We Build Production Mobile Apps
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            A transparent 5-step delivery process with zero surprises and weekly build deliveries.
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
