"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Calendar, Terminal, Users, CheckCircle } from "lucide-react";

const approachStages = [
  {
    id: 1,
    phase: "Phase 01",
    title: "Understanding Business Requirements",
    shortTitle: "Requirements Discovery",
    tagline: "Aligning technical goals with commercial ROI",
    icon: Compass,
    overview:
      "We begin by understanding your business model, customer workflows, and long-term operational targets before proposing any architecture.",
    points: [
      "Deep discovery sessions with your key stakeholders",
      "Analysis of technical dependencies and system constraints",
      "Clearly documented scope matrix with zero hidden ambiguity",
    ],
    deliverable: "Scope Specification & Architectural Blueprint",
  },
  {
    id: 2,
    phase: "Phase 02",
    title: "Strategic Planning",
    shortTitle: "Architecture & Sprints",
    tagline: "Clear roadmaps and predictable milestones",
    icon: Calendar,
    overview:
      "We design the complete technical foundation — defining database models, API contracts, interactive UI wireframes, and fixed milestone deadlines.",
    points: [
      "Interactive Figma wireframes and design system components",
      "Database schema and third-party API integration plans",
      "Bi-weekly sprint backlog with defined acceptance criteria",
    ],
    deliverable: "Figma Prototype & Sprint Milestones Plan",
  },
  {
    id: 3,
    phase: "Phase 03",
    title: "Customized Development",
    tagline: "Modern frameworks, zero-bloat engineering",
    shortTitle: "Modular Engineering",
    icon: Terminal,
    overview:
      "Our full-stack engineers write clean, modular code with automated testing, continuous integration, and performance benchmarking at every commit.",
    points: [
      "Modern Next.js, React, Node.js, and cloud database stacks",
      "Continuous CI/CD pipeline with automated unit testing",
      "Zero-bloat architecture optimized for sub-second page loads",
    ],
    deliverable: "Functional Staging Builds & Clean Git Repository",
  },
  {
    id: 4,
    phase: "Phase 04",
    title: "Continuous Collaboration",
    shortTitle: "Client Partnership",
    tagline: "Transparent feedback loops and post-launch care",
    icon: Users,
    overview:
      "You are never left in the dark. We maintain shared team channels, host weekly video sprint demos, and iterate rapidly based on your input.",
    points: [
      "Direct Slack/Teams channel with the engineering team",
      "Weekly live demos on a staging server for review",
      "Seamless knowledge transfer, documentation & SLA maintenance",
    ],
    deliverable: "Production Deployment & 100% IP Handover",
  },
];

export default function OurApproach() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section className="relative py-20 sm:py-24 lg:py-28 bg-[#0B2545] text-white overflow-hidden selection:bg-[#00A8CC]/30 selection:text-white">
      {/* Background glow effects */}
      <div
        className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#00A8CC]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#033a69]/40 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="max-w-3xl mb-14 sm:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              OUR APPROACH
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.18] mb-4">
            How We Collaborate With{" "}
            <span className="text-[#00A8CC]">Our Clients.</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
            No black boxes. No endless delays. We treat every client engagement as a dedicated technical
            partnership driven by transparency and disciplined execution.
          </p>
        </div>

        {/* Visually Distinct Pipeline Layout: Interactive 4-Stage Control Strip & Deep Dive Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 4 Navigational Stage Bars */}
          <div className="lg:col-span-5 space-y-3.5" data-aos="fade-right">
            {approachStages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = activeStage === idx;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isActive
                      ? "bg-white/10 border-[#00A8CC] shadow-[0_8px_30px_rgba(0,168,204,0.15)] translate-x-1"
                      : "bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-[#00A8CC] text-white shadow-xs"
                          : "bg-white/10 text-slate-300"
                      }`}
                    >
                      <Icon size={20} />
                    </div>

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#00A8CC]">
                        {stage.phase}
                      </div>
                      <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                        {stage.shortTitle}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    size={18}
                    className={`transition-transform duration-300 ${
                      isActive ? "text-[#00A8CC] translate-x-1" : "text-slate-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Stage Deep-Dive Card */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <div className="bg-white/5 backdrop-blur-xl border border-white/15 rounded-3xl p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden">
              {/* Luminous top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00A8CC] via-[#b0e0e9] to-[#033a69]" />

              {/* Stage Badge & Number */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <span className="px-3 py-1 rounded-full bg-[#00A8CC]/20 text-[#00A8CC] border border-[#00A8CC]/30 text-xs font-bold uppercase tracking-wider">
                  {approachStages[activeStage].phase}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Step 0{activeStage + 1} of 04
                </span>
              </div>

              {/* Title & Tagline */}
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {approachStages[activeStage].title}
              </h3>
              <div className="text-sm font-semibold text-[#00A8CC] mb-5">
                {approachStages[activeStage].tagline}
              </div>

              {/* Overview */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-7">
                {approachStages[activeStage].overview}
              </p>

              {/* Key Implementation Points */}
              <div className="space-y-3 mb-8">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  What Happens in this Stage:
                </div>
                {approachStages[activeStage].points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle size={18} className="text-[#00A8CC] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Phase Deliverable Banner */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <span className="text-slate-400 font-medium">Tangible Deliverable:</span>
                <span className="text-[#00A8CC] font-bold">
                  {approachStages[activeStage].deliverable}
                </span>
              </div>

              {/* Action Button */}
              <div className="mt-7 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-slate-300">
                  Ready to align your project requirements with our engineering team?
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#00A8CC] hover:bg-[#0297b8] text-white text-xs sm:text-sm font-bold rounded-full transition-all duration-200 shadow-md hover:shadow-lg shrink-0 group"
                >
                  <span>Start Discovery Phase</span>
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
