"use client";

import React from "react";
import { FiUsers, FiGitBranch, FiEdit3, FiFigma, FiCheckCircle } from "react-icons/fi";

const steps = [
  {
    step: "01",
    title: "Discovery & User Research",
    desc: "We analyze target user personas, competitor benchmarks, pain points, and business KPIs to build a solid UX foundation.",
    icon: FiUsers,
  },
  {
    step: "02",
    title: "Information Architecture",
    desc: "We map out navigation hierarchies, user decision trees, and conversion funnels to ensure the shortest path to value.",
    icon: FiGitBranch,
  },
  {
    step: "03",
    title: "Wireframing & UX Validation",
    desc: "Low-fidelity interactive wireframes to validate layout spacing, content hierarchy, and interactions prior to final visual styling.",
    icon: FiEdit3,
  },
  {
    step: "04",
    title: "Figma High-Fidelity UI",
    desc: "Pixel-perfect visual design incorporating brand colors, custom typography, micro-animations, and responsive device breakpoints.",
    icon: FiFigma,
  },
  {
    step: "05",
    title: "Design System & Handoff",
    desc: "Full Figma auto-layout components, color tokens, exportable SVG assets, and live developer walkthrough inspection.",
    icon: FiCheckCircle,
  },
];

export default function UiUxProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              DESIGN METHODOLOGY
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Our Human-Centered Design Process
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            A structured iterative sprint model ensuring your product is as intuitive to use as it is aesthetically pleasing.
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
                className="group relative bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-[#00A8CC] transition-all duration-300 hover:-translate-y-1 shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-[#B0E0E9] group-hover:text-[#00A8CC] transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#EEF8FC] group-hover:bg-[#033a69] text-[#033a69] group-hover:text-white transition-colors duration-200 flex items-center justify-center shadow-2xs">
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
