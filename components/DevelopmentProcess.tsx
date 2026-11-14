"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const steps = [
  {
    step: "01",
    phase: "Phase 01",
    title: "Discovery & Planning",
    desc: "We analyze your business goals, target audience, and technical scope to create a clear project roadmap with transparent milestones.",
  },
  {
    step: "02",
    phase: "Phase 02",
    title: "UI/UX Design & Prototyping",
    desc: "Our design team crafts intuitive user journeys, responsive wireframes, and interactive Figma prototypes with modern design standards.",
  },
  {
    step: "03",
    phase: "Phase 03",
    title: "Agile Development & Sprints",
    desc: "Dedicated developers build clean, modular, and scalable frontend and backend code in 2-week agile sprints with bi-weekly progress demos.",
  },
  {
    step: "04",
    phase: "Phase 04",
    title: "Testing & Quality Assurance",
    desc: "Comprehensive testing across multiple devices, browsers, and network speeds to guarantee zero critical bugs and optimal performance.",
  },
  {
    step: "05",
    phase: "Phase 05",
    title: "Deployment & Ongoing Support",
    desc: "Smooth, zero-downtime cloud launch on AWS/Vercel, complete source code handover, and complimentary post-launch maintenance.",
  },
];

export default function DevelopmentProcess() {
  return (
    <section className="py-12 lg:py-20 bg-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: Sticky Anchor Header */}
          <div
            data-aos="fade-right"
            className="lg:col-span-5 lg:sticky lg:top-28 text-left"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#048998] bg-[#E6F7FA] px-3.5 py-1.5 rounded-full mb-3.5">
              How We Work
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#064268] tracking-tight leading-[1.2]">
              Our Agile <br className="hidden sm:inline" />
              <span className="text-[#64bcd0]">Working Process</span>
            </h2>

            <p className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed">
              From initial concept to cloud deployment, our battle-tested 5-phase
              process ensures complete transparency, on-time delivery, and
              high-performance digital solutions.
            </p>

            {/* Quick Trust Highlights */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#048998] shrink-0" />
                <span>Bi-weekly sprint releases & live demos</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#048998] shrink-0" />
                <span>100% intellectual property & code ownership</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#048998] shrink-0" />
                <span>Post-launch warranty & SLA support</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#064268] text-white font-semibold text-sm hover:bg-[#048998] transition-all duration-300 shadow-sm hover:shadow-md group"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical Stepper Timeline */}
          <div className="lg:col-span-7">
            <div className="relative pl-7 sm:pl-9 border-l-2 border-slate-200/80 space-y-6 sm:space-y-8">
              {steps.map((item, idx) => (
                <div
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  className="relative group text-left"
                >
                  {/* Step Node Marker on Line */}
                  <span className="absolute -left-[43px] sm:-left-[51px] top-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-slate-300 group-hover:border-[#064268] group-hover:bg-[#064268] text-slate-400 group-hover:text-white flex items-center justify-center font-bold text-xs shadow-xs transition-all duration-300">
                    {item.step}
                  </span>

                  {/* Step Card Body */}
                  <div className="bg-[#F8FAFC] group-hover:bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/70 group-hover:border-slate-300 shadow-2xs group-hover:shadow-[0_12px_32px_rgba(6,66,104,0.08)] transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#048998]">
                        {item.phase}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        Step {item.step}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#064268] group-hover:text-[#048998] transition-colors mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
