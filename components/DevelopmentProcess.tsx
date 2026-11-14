"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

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
    <section className="py-14 lg:py-20 bg-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: Sticky Anchor Header */}
          <div
            data-aos="fade-right"
            className="lg:col-span-5 lg:sticky lg:top-28 text-left"
          >
            {/* Tag / Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                HOW WE WORK
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0B2545] tracking-tight leading-[1.18] mb-4">
              Our Agile <br className="hidden sm:inline" />
              <span className="text-[#00A8CC]">Working Process.</span>
            </h2>

            <p className="text-[#5A6E85] text-sm sm:text-base leading-relaxed mb-6 font-normal">
              From initial concept to cloud deployment, our battle-tested 5-phase
              process ensures complete transparency, on-time delivery, and
              high-performance digital solutions.
            </p>

            {/* Quick Trust Highlights */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B2545]">
                <FiCheck className="w-4 h-4 text-[#00A8CC] shrink-0 stroke-[3]" />
                <span>Bi-weekly sprint releases &amp; live demos</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B2545]">
                <FiCheck className="w-4 h-4 text-[#00A8CC] shrink-0 stroke-[3]" />
                <span>100% intellectual property &amp; code ownership</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B2545]">
                <FiCheck className="w-4 h-4 text-[#00A8CC] shrink-0 stroke-[3]" />
                <span>Post-launch warranty &amp; SLA support</span>
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B2545] hover:bg-[#071D37] text-white text-sm sm:text-base font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow group"
              >
                <span>Discuss Your Project</span>
                <FiArrowUpRight className="text-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical Stepper Timeline */}
          <div className="lg:col-span-7">
            <div className="relative pl-7 sm:pl-9 border-l-2 border-slate-200/80 space-y-5 sm:space-y-6">
              {steps.map((item, idx) => (
                <div
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  className="relative group text-left"
                >
                  {/* Step Node Marker on Line */}
                  <span className="absolute -left-[43px] sm:-left-[51px] top-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-slate-300 group-hover:border-[#00A8CC] group-hover:bg-[#00A8CC] text-slate-400 group-hover:text-white flex items-center justify-center font-bold text-xs shadow-xs transition-all duration-300">
                    {item.step}
                  </span>

                  {/* Step Card Body */}
                  <div className="bg-[#FAFCFE] group-hover:bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E9F0] group-hover:border-[#00A8CC]/40 shadow-[0_4px_16px_rgba(11,37,69,0.02)] group-hover:shadow-[0_12px_32px_rgba(11,37,69,0.08)] transition-all duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#00A8CC]">
                        {item.phase}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        Step {item.step}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#0B2545] group-hover:text-[#00A8CC] transition-colors mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[#5A6E85] text-sm leading-relaxed font-normal">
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
