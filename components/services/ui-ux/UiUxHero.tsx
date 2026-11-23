"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiLayout, FiTrendingUp } from "react-icons/fi";
import { SiFigma, SiAdobexd, SiAdobephotoshop, SiAdobeillustrator } from "react-icons/si";

export default function UiUxHero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-gradient-to-b from-[#EEF8FC]/50 via-white to-white overflow-hidden border-b border-slate-200/80">
      {/* Decorative Brand Background Glow */}
      <div
        className="absolute top-10 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#00A8CC]/10 to-[#B0E0E9]/20 blur-3xl rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#033a69]/5 to-transparent blur-2xl rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start" data-aos="fade-right">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF8FC] border border-[#B0E0E9] text-[#033a69] text-xs font-bold tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-pulse" />
              <span>UI/UX DESIGN &amp; PRODUCT ARCHITECTURE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-[#033a69] tracking-tight leading-[1.12] mb-6">
              Human-Centered UI/UX Design Engineered for{" "}
              <span className="text-[#00A8CC] relative">
                Higher Conversion.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-[#5A6E85] leading-relaxed mb-8 max-w-2xl font-normal">
              We design intuitive web interfaces, mobile product experiences, and comprehensive Figma design systems. By combining user behavioral research with modern visual aesthetics, we make complex software effortless to use.
            </p>

            {/* Trust Pill Badges */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 text-xs font-semibold text-[#033a69]">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <FiCheckCircle className="text-[#00A8CC]" size={14} />
                <span>100% Figma Auto-Layout</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <FiLayout className="text-[#00A8CC]" size={14} />
                <span>Design System &amp; Tokens</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <FiTrendingUp className="text-[#00A8CC]" size={14} />
                <span>Conversion-Driven UX</span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/quotation?service=UI%20UX%20Design"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#033a69] hover:bg-[#00A8CC] text-white text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg group"
              >
                <span>Request Design Sprint</span>
                <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#033a69] text-sm font-semibold transition-all duration-200 shadow-xs"
              >
                <SiFigma size={16} className="text-[#00A8CC]" />
                <span>Schedule UX Consultation</span>
              </Link>
            </div>

            {/* Design Tool Stack */}
            <div className="mt-10 pt-6 border-t border-slate-200/80 w-full flex flex-wrap items-center gap-6 text-slate-500 text-xs">
              <span className="font-semibold text-slate-400 uppercase tracking-wider text-[11px]">Primary Tools:</span>
              <div className="flex items-center gap-1.5 font-medium text-[#033a69]">
                <SiFigma className="text-[#F24E1E]" size={16} />
                <span>Figma (Tokens &amp; Prototypes)</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-[#033a69]">
                <SiAdobeillustrator className="text-[#FF9A00]" size={16} />
                <span>Illustrator (Vectors)</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-[#033a69]">
                <SiAdobephotoshop className="text-[#31A8FF]" size={16} />
                <span>Photoshop (Visuals)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Figma Mockup */}
          <div className="lg:col-span-5 relative flex justify-center" data-aos="fade-left">
            <div className="relative w-full max-w-[420px]">
              {/* Back Glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#00A8CC]/20 to-[#033a69]/20 rounded-3xl blur-xl" />
              
              {/* Frame */}
              <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-2xl">
                <div className="relative h-[440px] w-full bg-slate-900">
                  <Image
                    src="/img/uiux.webp"
                    alt="UI/UX Design Services by Kodetri"
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#033a69]/85 via-[#033a69]/20 to-transparent pointer-events-none" />
                  
                  {/* Floating Lift Badge */}
                  <div className="absolute top-5 right-5 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 text-[#00A8CC] flex items-center justify-center font-bold text-base">
                      <FiTrendingUp size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#033a69]">Conversion Lift</div>
                      <div className="text-[11px] text-[#00A8CC] font-semibold">3.2x Average User Engagement</div>
                    </div>
                  </div>

                  {/* Floating Metric 2 */}
                  <div className="absolute bottom-5 right-5 left-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-[#033a69]">Developer-Ready Design Tokens</span>
                      <span className="text-[11px] font-bold text-[#00A8CC]">100% Match</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className="w-[100%] h-full bg-gradient-to-r from-[#00A8CC] to-[#033a69] rounded-full" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-[#5A6E85] mt-1.5">
                      <span>Pixel-Perfect Layouts</span>
                      <span>Ready for React &amp; Flutter</span>
                    </div>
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
