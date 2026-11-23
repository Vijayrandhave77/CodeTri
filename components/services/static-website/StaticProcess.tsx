"use client";

import React from "react";
import Link from "next/link";
import {
  Search,
  Layout,
  Code2,
  BarChart3,
  Rocket,
} from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const processSteps = [
  {
    step: "01",
    title: "Requirement Analysis",
    description:
      "We analyze your business goals, target audience, technical specifications, and site architecture to build a clear project scope.",
    icon: Search,
    color: "#033A69", // Kodetri Primary Navy Blue
    shadowColor: "rgba(3, 58, 105, 0.35)",
  },
  {
    step: "02",
    title: "UI/UX & Wireframing",
    description:
      "Our designers craft responsive layout prototypes, brand-aligned visual design, and user journeys that reflect your company's identity.",
    icon: Layout,
    color: "#00A8CC", // Kodetri Vibrant Cyan
    shadowColor: "rgba(0, 168, 204, 0.35)",
  },
  {
    step: "03",
    title: "Website Development",
    description:
      "Frontend engineers hand-code clean, semantic HTML5, modern Tailwind CSS, and optimized JavaScript for peak reliability.",
    icon: Code2,
    color: "#0F4C81", // Tech Cobalt Navy
    shadowColor: "rgba(15, 76, 129, 0.35)",
  },
  {
    step: "04",
    title: "Testing & Optimization",
    description:
      "We conduct cross-browser compatibility checks, fluid breakpoint responsiveness testing, and Core Web Vitals performance tuning.",
    icon: BarChart3,
    color: "#0084A3", // Deep Teal Cyan
    shadowColor: "rgba(0, 132, 163, 0.35)",
  },
  {
    step: "05",
    title: "Launch & Delivery",
    description:
      "We deploy to global Edge CDNs, configure automated SSL certificates, submit sitemaps to Google, and handover 100% source code.",
    icon: Rocket,
    color: "#071D37", // Midnight Executive Navy
    shadowColor: "rgba(7, 29, 55, 0.35)",
  },
];

export default function StaticProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              OUR DEVELOPMENT PROCESS
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            How We Bring Your Website to Life
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            A structured, transparent engineering lifecycle from requirements discovery to production deployment.
          </p>
        </div>

        {/* 5-Step Connected Timeline (Clean Brand Color Palette) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-5 items-start mb-14">
          {processSteps.map((step, idx) => {
            const Icon = step.icon;
            const isLast = idx === processSteps.length - 1;

            return (
              <div
                key={step.step}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="flex flex-col items-start group"
              >
                {/* Step Node: Outer Colored Circle + Protruding Arrow + Inner Elevated Disc */}
                <div className="relative mb-6 self-center lg:self-start flex items-center">
                  {/* Outer Ring */}
                  <div
                    className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full flex items-center justify-center p-2.5 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: step.color,
                      boxShadow: `0 14px 28px -6px ${step.shadowColor}, 0 6px 14px -4px rgba(3,58,105,0.12)`,
                    }}
                  >
                    {/* Inner Elevated White Disc */}
                    <div className="w-full h-full rounded-full bg-white shadow-[0_8px_20px_rgba(0,0,0,0.15)] flex items-center justify-center transition-transform duration-300 group-hover:scale-102">
                      <Icon
                        size={30}
                        strokeWidth={1.8}
                        className="transition-transform duration-300 group-hover:scale-110"
                        style={{ color: step.color }}
                      />
                    </div>
                  </div>

                  {/* Protruding Arrow (Desktop) */}
                  {!isLast && (
                    <div
                      className="hidden lg:block absolute left-[98%] top-1/2 -translate-y-1/2 z-20 pointer-events-none"
                      style={{ color: step.color }}
                    >
                      <svg
                        width="36"
                        height="32"
                        viewBox="0 0 36 32"
                        fill="currentColor"
                        className="filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]"
                      >
                        <path d="M0 10h18V3l18 13-18 13v-7H0z" />
                      </svg>
                    </div>
                  )}

                  {/* Mobile Downward Arrow */}
                  {!isLast && (
                    <div
                      className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none rotate-90"
                      style={{ color: step.color }}
                    >
                      <svg width="22" height="20" viewBox="0 0 36 32" fill="currentColor">
                        <path d="M0 10h18V3l18 13-18 13v-7H0z" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Step Badge + Uppercase Title Row */}
                <div className="flex items-center gap-2.5 mb-2 mt-1 w-full">
                  <div
                    className="px-2 py-1 rounded-md text-white flex flex-col items-center justify-center shadow-xs shrink-0"
                    style={{ backgroundColor: step.color }}
                  >
                    <span className="text-[8px] font-bold tracking-widest uppercase leading-none">
                      STEP
                    </span>
                    <span className="text-xs font-black font-mono leading-none mt-0.5">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-[13px] font-extrabold text-[#033a69] tracking-tight uppercase leading-snug text-left">
                    {step.title}
                  </h3>
                </div>

                {/* Step Description */}
                <p className="text-[12px] text-slate-600 leading-relaxed font-normal text-left">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Process Guarantee Assurance Banner in Brand Colors */}
        <div
          data-aos="fade-up"
          className="py-4 px-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold text-[#033a69]"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A8CC]" />
            <span>Average 3 to 7 Days Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A8CC]" />
            <span>Staging Link Previews</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A8CC]" />
            <span>100% IP &amp; Code Ownership</span>
          </div>
        </div>

        {/* Action Button */}
        <div data-aos="fade-up" className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 shadow-xs hover:shadow group"
          >
            <span>Start Your Development Project</span>
            <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
