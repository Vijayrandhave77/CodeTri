"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiShield, FiCpu, FiMessageSquare, FiSliders } from "react-icons/fi";

const benefits = [
  {
    title: "Tailored Digital Solutions",
    description: "Custom-built for your specific business goals without generic templates or bloatware.",
    icon: FiSliders,
    hoverBg: "hover:border-[#00A8CC]/50 hover:shadow-[0_12px_30px_rgba(0,168,204,0.1)]",
  },
  {
    title: "Modern Technology Stack",
    description: "High-speed, scalable frameworks that ensure long-term stability and rapid loading.",
    icon: FiCpu,
    hoverBg: "hover:border-sky-300 hover:shadow-[0_12px_30px_rgba(56,189,248,0.1)]",
  },
  {
    title: "Transparent Communication",
    description: "Direct engineer access, bi-weekly video sprint demos, and shared roadmap visibility.",
    icon: FiMessageSquare,
    hoverBg: "hover:border-indigo-300 hover:shadow-[0_12px_30px_rgba(99,102,241,0.1)]",
  },
  {
    title: "Quality-Focused Development",
    description: "Rigorous code reviews, automated unit testing, and zero security compromises.",
    icon: FiShield,
    hoverBg: "hover:border-emerald-300 hover:shadow-[0_12px_30px_rgba(16,185,129,0.1)]",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Heading, Highlights & CTA */}
          <div className="lg:col-span-5 flex flex-col items-start" data-aos="fade-right">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                THE KODETRI ADVANTAGE
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight mb-4">
              Why Businesses Choose Kodetri
            </h2>

            <p className="text-[#5A6E85] text-sm sm:text-base leading-relaxed mb-6 font-normal">
              We combine disciplined agile execution with modern full-stack engineering to build reliable,
              scalable products that drive real ROI.
            </p>

            {/* Concise Highlights */}
            <div className="space-y-3 mb-8 w-full">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#033a69]">
                <FiCheckCircle className="text-[#00A8CC] shrink-0" size={17} />
                <span>Senior Architect & Founder Involvement</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#033a69]">
                <FiCheckCircle className="text-[#00A8CC] shrink-0" size={17} />
                <span>Predictable Sprints & Fixed Milestones</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#033a69]">
                <FiCheckCircle className="text-[#00A8CC] shrink-0" size={17} />
                <span>100% Code & Intellectual Property Handover</span>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#033a69] hover:bg-[#071D37] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow group"
            >
              <span>Schedule a Consultation</span>
              <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Right Column: 4 Concise Benefit Cards with Micro-Hover Animations */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5" data-aos="fade-left">
            {benefits.map((b) => {
              const Icon = b.icon;

              return (
                <div
                  key={b.title}
                  className={`group bg-[#F8FAFC] hover:bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${b.hoverBg}`}
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#00A8CC] group-hover:bg-[#033a69] group-hover:text-white transition-all duration-300 mb-4 shadow-2xs group-hover:scale-110">
                      <Icon size={19} />
                    </div>

                    <h3 className="text-base font-bold text-[#033a69] mb-1.5 group-hover:text-[#00A8CC] transition-colors">
                      {b.title}
                    </h3>

                    <p className="text-[#5A6E85] text-xs leading-relaxed font-normal">
                      {b.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-slate-200/60 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00A8CC]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A8CC]" />
                    <span>Kodetri Standard</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
