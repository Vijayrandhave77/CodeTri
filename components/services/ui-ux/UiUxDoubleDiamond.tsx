"use client";

import React, { useState } from "react";
import { FiSearch, FiTarget, FiLayers, FiCheckCircle } from "react-icons/fi";

const phases = [
  {
    phase: "Phase 01",
    name: "Discover",
    subtitle: "Empathize & Understand",
    icon: FiSearch,
    tagline: "Uncovering user pain points before writing a single line or drawing a frame.",
    activities: [
      "User Stakeholder Interviews",
      "Competitive UX Audits & Benchmarking",
      "User Persona Development",
      "Analytics & Drop-Off Funnel Analysis",
    ],
    color: "from-blue-500/20 to-cyan-500/10",
  },
  {
    phase: "Phase 02",
    name: "Define",
    subtitle: "Architecture & Strategy",
    icon: FiTarget,
    tagline: "Structuring the fastest path from entry to core user value.",
    activities: [
      "Information Architecture (IA)",
      "User Journey & Decision Trees",
      "Wireframe Sitemaps & Flowcharts",
      "Conversion KPI Alignment",
    ],
    color: "from-cyan-500/20 to-teal-500/10",
  },
  {
    phase: "Phase 03",
    name: "Develop",
    subtitle: "Prototyping & Figma UI",
    icon: FiLayers,
    tagline: "Translating wireframes into high-fidelity pixel-perfect interfaces.",
    activities: [
      "Figma Auto-Layout Screen Design",
      "Interactive Micro-Interactions",
      "Component Design System & Tokens",
      "Mobile Thumb-Zone Ergonomics",
    ],
    color: "from-teal-500/20 to-emerald-500/10",
  },
  {
    phase: "Phase 04",
    name: "Deliver",
    subtitle: "Testing & Handoff",
    icon: FiCheckCircle,
    tagline: "Ensuring zero translation loss between Figma and production code.",
    activities: [
      "Usability Testing Sessions",
      "WCAG 2.1 AA Contrast Verification",
      "Developer Handoff Documentation",
      "Production QA Visual Inspection",
    ],
    color: "from-emerald-500/20 to-blue-500/10",
  },
];

export default function UiUxDoubleDiamond() {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <section className="py-20 sm:py-24 bg-white overflow-hidden border-t border-b border-slate-200/80">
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
            The Double Diamond UX Framework
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            A globally recognized design framework that guarantees we solve the right problem before designing the right solution.
          </p>
        </div>

        {/* 4 Diamond Stages Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {phases.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activePhase === idx;

            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                onClick={() => setActivePhase(idx)}
                className={`cursor-pointer rounded-3xl p-7 transition-all duration-300 border flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#033a69] text-white border-[#033a69] shadow-xl shadow-[#033a69]/20 -translate-y-1.5"
                    : "bg-[#F8FAFC] text-slate-800 border-slate-200 hover:border-[#00A8CC] hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[11px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-white/15 text-[#B0E0E9]"
                          : "bg-slate-200 text-[#033a69]"
                      }`}
                    >
                      {item.phase}
                    </span>

                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                        isSelected
                          ? "bg-[#00A8CC] text-white"
                          : "bg-white text-[#033a69] shadow-2xs"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3
                    className={`text-xl font-extrabold mb-1 ${
                      isSelected ? "text-white" : "text-[#033a69]"
                    }`}
                  >
                    {item.name}
                  </h3>

                  <p
                    className={`text-xs font-semibold mb-4 ${
                      isSelected ? "text-[#B0E0E9]" : "text-[#00A8CC]"
                    }`}
                  >
                    {item.subtitle}
                  </p>

                  <p
                    className={`text-xs leading-relaxed mb-6 ${
                      isSelected ? "text-slate-200 font-normal" : "text-[#5A6E85]"
                    }`}
                  >
                    {item.tagline}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-current/10">
                  {item.activities.map((act, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2 text-[11px] font-medium">
                      <span className={isSelected ? "text-[#00A8CC]" : "text-[#00A8CC]"}>✓</span>
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
