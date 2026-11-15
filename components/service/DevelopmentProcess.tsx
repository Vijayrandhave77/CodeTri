"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, PenTool, Code, Rocket, ArrowRight } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const processSteps = [
  {
    step: "01",
    title: "Discover",
    tagline: "Understand business goals and requirements",
    tag: "Scope & Strategy",
    icon: Search,
  },
  {
    step: "02",
    title: "Plan & Design",
    tagline: "Create project strategy and user-friendly designs",
    tag: "Architecture & UI/UX",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Develop",
    tagline: "Build and test reliable digital solutions",
    tag: "Clean Code & QA",
    icon: Code,
  },
  {
    step: "04",
    title: "Launch & Support",
    tagline: "Deploy the solution and provide ongoing assistance",
    tag: "Cloud Launch & SLA",
    icon: Rocket,
  },
];

export default function DevelopmentProcess() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] overflow-hidden border-t border-b border-slate-200/80">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header - Clean & Minimal */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              OUR DEVELOPMENT PROCESS
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            How We Build Your Solution
          </h2>

          <p className="text-[#5A6E85] text-sm sm:text-base mt-2 font-normal">
            A disciplined four-step engineering lifecycle from initial concept to ongoing support.
          </p>
        </div>

        {/* Desktop Process Flow Track */}
        <div className="relative">
          {/* Continuous Connecting Line (Desktop) */}
          <div
            className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[3px] bg-slate-200 z-0"
            aria-hidden="true"
          >
            {/* Animated Gradient Progress Track */}
            <div
              className="h-full bg-gradient-to-r from-[#033a69] via-[#00A8CC] to-[#b0e0e9] transition-all duration-500 rounded-full"
              style={{
                width:
                  hoveredIndex !== null
                    ? `${((hoveredIndex + 1) / processSteps.length) * 100}%`
                    : "100%",
              }}
            />
          </div>

          {/* Connected Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {processSteps.map((step, idx) => {
              const Icon = step.icon;
              const isHovered = hoveredIndex === idx;

              return (
                <div
                  key={step.step}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  {/* Step Node Circle with Number & Icon */}
                  <div className="relative mb-5">
                    {/* Outer Pulsing Ring */}
                    <div
                      className={`w-[88px] h-[88px] rounded-full flex items-center justify-center p-1.5 transition-all duration-300 ${
                        isHovered
                          ? "bg-gradient-to-tr from-[#033a69] via-[#00A8CC] to-[#b0e0e9] scale-110 shadow-lg shadow-[#00A8CC]/20"
                          : "bg-white border-2 border-slate-200 shadow-sm"
                      }`}
                    >
                      {/* Inner Node */}
                      <div
                        className={`w-full h-full rounded-full flex flex-col items-center justify-center transition-colors duration-300 ${
                          isHovered
                            ? "bg-[#033a69] text-white"
                            : "bg-[#EEF8FC] text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white"
                        }`}
                      >
                        <Icon size={22} className="mb-0.5" />
                        <span className="text-[11px] font-mono font-bold tracking-wider">
                          {step.step}
                        </span>
                      </div>
                    </div>

                    {/* Step Pill Tag */}
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-[#033a69] shadow-2xs whitespace-nowrap">
                      {step.tag}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg font-bold text-[#033a69] mb-1.5 group-hover:text-[#00A8CC] transition-colors mt-2">
                    {step.title}
                  </h3>

                  {/* Step 1-Line Description */}
                  <p className="text-xs sm:text-[13px] text-[#5A6E85] leading-relaxed max-w-[240px] font-normal">
                    {step.tagline}
                  </p>

                  {/* Direction Indicator (Mobile / Tablet only) */}
                  {idx < processSteps.length - 1 && (
                    <div className="lg:hidden mt-6 text-[#00A8CC] flex items-center justify-center">
                      <ArrowRight size={18} className="rotate-90 md:rotate-0" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Process Guarantee Banner */}
        <div
          data-aos="fade-up"
          className="mt-14 py-4 px-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold text-[#033a69]"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Bi-Weekly Sprint Demos</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Dedicated Slack & Jira Visibility</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Zero-Downtime Deployments</span>
          </div>
        </div>

        {/* Section Action Button */}
        <div data-aos="fade-up" className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#033a69] hover:bg-[#071D37] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow group"
          >
            <span>Plan Your Project Sprints</span>
            <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
