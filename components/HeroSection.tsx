"use client";
import React from "react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative w-full min-h-[92vh] flex flex-col justify-between text-white overflow-hidden bg-cover bg-top bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(10, 18, 30, 0.82), rgba(10, 18, 30, 0.88)), url('/img/corporate_hero_bg.jpg')`,
      }}
    >
      {/* Hero Center Body Content - Full Width */}
      <div className="w-full px-6 lg:px-12 pt-16 md:pt-20 pb-8 md:pb-10 relative z-10">
        <span className="text-xs md:text-sm font-bold tracking-[0.16em] uppercase text-[#5ED9EE] mb-3 block">
          KODETRI TECHNOLOGIES • STRATEGIC DIGITAL INNOVATION
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-extrabold text-white leading-[1.14] tracking-tight mb-5 max-w-5xl">
          Digital product engineering,<br />
          Strategy and execution.
        </h1>

        <p className="text-base md:text-lg text-slate-200/85 max-w-2xl leading-relaxed mb-8 font-medium">
          Helping startups and enterprises build secure, scalable, and future-ready digital products with clean architecture and world-class UI/UX.
        </p>

<<<<<<< Updated upstream
          <div data-aos="fade-up" data-aos-delay="300" className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt={`Kodetri Technologies client avatar ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500 font-semibold">
              Trusted by <span className="text-[#064268]">50+ companies</span> worldwide
            </p>
          </div>
=======
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="px-8 py-3.5 rounded-full font-bold text-white text-sm md:text-base border border-white/40 bg-white/5 hover:bg-white/15 hover:border-white transition-all duration-200"
          >
            Contact Us
          </Link>

          <Link
            href="/services"
            className="px-9 py-3.5 rounded-full font-bold text-white text-sm md:text-base bg-[#1AA1BF] hover:bg-[#148A9F] shadow-[0_4px_18px_rgba(26,161,191,0.35)] hover:shadow-[0_8px_26px_rgba(26,161,191,0.5)] transition-all duration-200 flex items-center gap-2 group"
          >
            Our Services
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
>>>>>>> Stashed changes
        </div>
      </div>

      {/* Bottom Floating 4-Card Feature Strip - Full Width */}
      <div className="w-full bg-[#080F1A]/90 backdrop-blur-md border-t border-white/10 relative z-20">
        <div className="w-full px-6 lg:px-12 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          
          {/* Card 1: Strategic Tech Consulting */}
          <div className="flex flex-col lg:border-r border-white/10 lg:pr-6">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="w-9 h-9 flex items-center justify-center text-[#1AA1BF]">
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                  <path d="M22 12A10 10 0 0 0 12 2v10z" />
                </svg>
              </div>
              <h3 className="text-xs md:text-sm font-bold text-white tracking-wider uppercase">
                STRATEGIC CONSULTING
              </h3>
            </div>
            <p className="text-xs text-slate-300/70 leading-relaxed font-normal">
              In-depth architecture analysis, tech stack selection, and ROI-driven product roadmapping before writing code.
            </p>
          </div>

          {/* Card 2: Agile Sprint Delivery */}
          <div className="flex flex-col lg:border-r border-white/10 lg:pr-6">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="w-9 h-9 flex items-center justify-center text-[#1AA1BF]">
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <h3 className="text-xs md:text-sm font-bold text-white tracking-wider uppercase">
                AGILE SPRINT DELIVERY
              </h3>
            </div>
            <p className="text-xs text-slate-300/70 leading-relaxed font-normal">
              Fast-paced 2-week sprints with continuous CI/CD staging builds, daily transparency, and rapid feedback loops.
            </p>
          </div>

          {/* Card 3: On-Time Milestone Reporting */}
          <div className="flex flex-col lg:border-r border-white/10 lg:pr-6">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="w-9 h-9 flex items-center justify-center text-[#1AA1BF]">
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <h3 className="text-xs md:text-sm font-bold text-white tracking-wider uppercase">
                ON-TIME REPORTING
              </h3>
            </div>
            <p className="text-xs text-slate-300/70 leading-relaxed font-normal">
              Strict deadline adherence, automated milestone progress tracking, and 100% guaranteed on-schedule delivery.
            </p>
          </div>

          {/* Card 4: Enterprise Security & IP */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-2.5">
              <div className="w-9 h-9 flex items-center justify-center text-[#1AA1BF]">
                <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-xs md:text-sm font-bold text-white tracking-wider uppercase">
                SECURITY & FULL IP
              </h3>
            </div>
            <p className="text-xs text-slate-300/70 leading-relaxed font-normal">
              Strict NDA protection, SOC2/enterprise security standards, zero technical debt, and 100% full code IP ownership.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
