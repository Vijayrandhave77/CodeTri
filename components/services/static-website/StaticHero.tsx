"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiZap, FiShield, FiSmartphone, FiCheckCircle } from "react-icons/fi";
import { ArrowDown } from "lucide-react";

export default function StaticHero() {
  const scrollToSolutions = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("what-we-offer");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-[#F3F7FA] via-white to-white overflow-hidden">
      {/* Subtle modern dot-grid pattern background */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#033a69_1px,transparent_1px)] opacity-[0.035] [background-size:24px_24px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Ambient background glows */}
      <div
        className="absolute top-16 left-1/2 -translate-x-1/2 w-[750px] h-[350px] bg-gradient-to-r from-[#00A8CC]/15 via-[#B0E0E9]/20 to-transparent blur-3xl rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-16 -right-16 w-96 h-96 bg-[#033a69]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Heading, Value Prop & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start" data-aos="fade-right">
            
            {/* Signature Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#00A8CC]/30 mb-5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-pulse" />
              <span className="text-[#033a69] text-xs font-bold tracking-[0.16em] uppercase">
                KODETRI DIGITAL • STATIC WEB SERVICES
              </span>
            </div>

            {/* H1 Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-[#033a69] tracking-tight leading-[1.14] mb-5">
              Professional Static Website{" "}
              <span className="text-[#00A8CC] relative inline-block">
                Development Services
              </span>
            </h1>

            {/* Concise Description from Prompt */}
            <p className="text-[#5A6E85] text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-normal">
              Build a fast, secure, responsive and professional website that helps your business
              establish a strong online presence.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-9 w-full sm:w-auto">
              <Link
                href="/quotation?service=Static%20Website"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#033a69] hover:bg-[#071D37] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 group"
              >
                <span>Get Free Quote</span>
                <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href="#what-we-offer"
                onClick={scrollToSolutions}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-[#033a69] border border-[#033a69]/20 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-2xs hover:border-[#033a69]/40 group"
              >
                <span>Explore Our Services</span>
                <ArrowDown size={14} className="text-[#00A8CC] transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Clean Feature Highlights Strip */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-7 pt-5 border-t border-slate-200/80 w-full text-xs font-semibold text-[#033a69]">
              <div className="flex items-center gap-2">
                <FiZap className="text-[#00A8CC]" size={16} />
                <span>Sub-Second Load Speeds</span>
              </div>
              <div className="flex items-center gap-2">
                <FiShield className="text-[#00A8CC]" size={16} />
                <span>SEO-Friendly Clean Code</span>
              </div>
              <div className="flex items-center gap-2">
                <FiSmartphone className="text-[#00A8CC]" size={16} />
                <span>100% Fluid Viewports</span>
              </div>
            </div>

          </div>

          {/* Right Column: Layered Agency Image Composition */}
          <div className="lg:col-span-6 relative" data-aos="fade-left">
            <div className="relative mx-auto max-w-[520px] lg:max-w-none">
              
              {/* Backing Ambient Gradient Halo */}
              <div
                className="absolute inset-0 bg-gradient-to-tr from-[#033a69]/10 via-[#00A8CC]/10 to-transparent rounded-3xl transform rotate-2 scale-105 filter blur-xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Primary Showcase Window holding static-blue.webp */}
              <div className="relative rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(3,58,105,0.12)] overflow-hidden group">
                
                {/* Modern Browser Chrome Header */}
                <div className="bg-[#033a69] px-4 py-3 flex items-center justify-between text-white border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                  </div>
                  <div className="px-3.5 py-1 rounded-md bg-white/10 text-[11px] font-mono text-slate-200 flex items-center gap-1.5 max-w-[220px] truncate">
                    <span className="text-[#00A8CC]">🔒</span>
                    <span>https://www.kodetri.com</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#B0E0E9]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>200 OK</span>
                  </div>
                </div>

                {/* Primary Image */}
                <div className="relative aspect-[16/10] w-full bg-slate-50 overflow-hidden">
                  <Image
                    src="/img/static-blue.webp"
                    alt="Static Website Design Showcase"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Subtle glass gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#033a69]/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Overlapping Secondary Card with static.webp (Multi-Device Preview) */}
              <div className="absolute -bottom-6 -left-6 sm:-left-8 w-44 sm:w-56 rounded-2xl bg-white border-2 border-slate-200/90 shadow-2xl overflow-hidden p-2 hidden sm:block transform hover:-translate-y-1 transition-transform duration-300">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100">
                  <Image
                    src="/img/static.webp"
                    alt="Responsive Static Website Mockup"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <div className="pt-2 px-1 flex items-center justify-between text-[11px] font-bold text-[#033a69]">
                  <span>Mobile &amp; Tablet Ready</span>
                  <span className="text-[#00A8CC] font-mono">100%</span>
                </div>
              </div>

              {/* Floating Top-Right KPI Pill: Google PageSpeed */}
              <div className="absolute -top-4 -right-4 sm:-right-6 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl flex items-center gap-3 transform hover:scale-105 transition-transform duration-200">
                <div className="w-9 h-9 rounded-xl bg-[#EEF8FC] text-[#00A8CC] flex items-center justify-center font-bold shadow-2xs">
                  <FiZap size={18} />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Google PageSpeed</div>
                  <div className="text-xs font-extrabold text-[#033a69]">100 / 100 Optimized</div>
                </div>
              </div>

              {/* Floating Bottom-Right Badge: Zero DB Vulnerabilities */}
              <div className="absolute -bottom-4 right-4 sm:right-6 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#EEF8FC] text-[#033a69] flex items-center justify-center text-xs font-bold">
                  <FiShield size={13} />
                </div>
                <div className="text-[11px] font-bold text-[#033a69]">
                  Zero DB Vulnerabilities
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
