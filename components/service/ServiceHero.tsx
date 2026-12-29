"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiCode, FiLayers, FiShield, FiTrendingUp } from "react-icons/fi";
import { ArrowDown } from "lucide-react";

export default function ServiceHero() {
  const scrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("core-services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-[#EEF8FC] py-16 sm:py-20 lg:py-24 overflow-hidden border-b border-[#033a69]/10">
      {/* Background ambient decorative blurs */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#b0e0e9]/40 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 right-0 w-[500px] h-[500px] rounded-full bg-[#00A8CC]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading, Subtitle & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start" data-aos="fade-right">
            {/* Small Label */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#033a69]/8 border border-[#033a69]/15 mb-5 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-pulse" />
              <span className="text-[#033a69] text-xs font-bold tracking-[0.2em] uppercase">
                WHAT WE DO
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-[#033a69] tracking-tight leading-[1.12] mb-6">
              Digital Solutions That Move Your Business{" "}
              <span className="text-[#00A8CC]">Forward</span>
            </h1>

            {/* Description */}
            <p className="text-[#5A6E85] text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-normal">
              We transform ideas into powerful digital experiences through innovative technology,
              creative thinking and reliable development solutions.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-10 w-full sm:w-auto">
              {/* Primary CTA */}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#033a69] hover:bg-[#071D37] text-white text-sm sm:text-base font-semibold rounded-full transition-all duration-200 shadow-md hover:shadow-lg group"
              >
                <span>Discuss Your Project</span>
                <FiArrowUpRight className="text-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              {/* Secondary CTA */}
              <a
                href="#core-services"
                onClick={scrollToServices}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white hover:bg-slate-50 text-[#033a69] border border-[#033a69]/20 text-sm sm:text-base font-semibold rounded-full transition-all duration-200 shadow-xs hover:border-[#033a69]/40 group"
              >
                <span>Explore Our Services</span>
                <ArrowDown size={16} className="text-[#00A8CC] transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-[#033a69]/10 w-full">
              <div className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#00A8CC] shrink-0" size={18} />
                <span className="text-xs sm:text-sm font-semibold text-[#033a69]">
                  Agile Two-Week Sprints
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiCheckCircle className="text-[#00A8CC] shrink-0" size={18} />
                <span className="text-xs sm:text-sm font-semibold text-[#033a69]">
                  100% IP & Code Ownership
                </span>
              </div>
              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <FiCheckCircle className="text-[#00A8CC] shrink-0" size={18} />
                <span className="text-xs sm:text-sm font-semibold text-[#033a69]">
                  Enterprise Cloud Scalability
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: High-End Technology & Architecture Visual */}
          <div className="lg:col-span-5 relative" data-aos="fade-left">
            <div className="relative mx-auto w-full max-w-[480px]">
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00A8CC]/20 via-[#b0e0e9]/30 to-[#033a69]/10 rounded-3xl blur-2xl transform -rotate-2" />

              {/* Main Dashboard / Architecture Mockup Card */}
              <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-7 border border-[#033a69]/15 shadow-[0_25px_50px_rgba(3,58,105,0.12)]">
                {/* Mockup Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                    <span className="text-xs font-mono text-slate-400 ml-2">
                      kodetri-platform-engine.ts
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    System Active
                  </span>
                </div>

                {/* Code & Logic Snippet Preview */}
                <div className="bg-[#033a69] rounded-2xl p-4 sm:p-5 text-white font-mono text-xs leading-relaxed mb-5 shadow-inner">
                  <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 mb-2 border-b border-white/10">
                    <span className="text-[#b0e0e9] font-bold">// Kodetri Modern Full-Stack Stack</span>
                    <span className="text-slate-400">v3.8 Production</span>
                  </div>
                  <p className="text-slate-300">
                    <span className="text-pink-400">const</span> serviceEngine = <span className="text-yellow-300">await</span> Kodetri.<span className="text-[#b0e0e9]">initialize</span>(&#123;
                  </p>
                  <p className="pl-4 text-slate-300">
                    architecture: <span className="text-emerald-400">&apos;High-Availability Cloud&apos;</span>,
                  </p>
                  <p className="pl-4 text-slate-300">
                    frontend: [<span className="text-[#b0e0e9]">&apos;Next.js 16&apos;</span>, <span className="text-[#b0e0e9]">&apos;React 19&apos;</span>],
                  </p>
                  <p className="pl-4 text-slate-300">
                    security: <span className="text-emerald-400">&apos;Zero-Trust Enterprise Grade&apos;</span>,
                  </p>
                  <p className="pl-4 text-slate-300">
                    scalability: <span className="text-yellow-300">true</span>,
                  </p>
                  <p className="text-slate-300">&#125;);</p>
                </div>

                {/* Service Metrics & Status Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#b0e0e9]/50 flex items-center justify-center text-[#033a69]">
                      <FiTrendingUp size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Uptime Guarantee</div>
                      <div className="text-sm font-bold text-[#033a69]">99.9% Cloud SLA</div>
                    </div>
                  </div>

                  <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#00A8CC]/15 flex items-center justify-center text-[#00A8CC]">
                      <FiShield size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">Data Security</div>
                      <div className="text-sm font-bold text-[#033a69]">Encrypted End-to-End</div>
                    </div>
                  </div>
                </div>

                {/* Floating Micro-Badge */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <FiLayers className="text-[#00A8CC]" />
                    <span>Modular API Architecture</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold text-[#033a69]">
                    <FiCode className="text-[#00A8CC]" />
                    <span>Clean Code Standards</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
