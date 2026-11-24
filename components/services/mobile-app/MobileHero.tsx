"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiSmartphone, FiShield, FiZap, FiBell, FiLock } from "react-icons/fi";
import { SiFlutter, SiReact, SiApple, SiAndroid } from "react-icons/si";

export default function MobileHero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32 bg-[#071D37] text-white overflow-hidden">
      {/* Background radial gradients */}
      <div
        className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#00A8CC]/20 via-[#033a69]/20 to-transparent blur-3xl rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#00A8CC]/15 to-transparent blur-3xl rounded-full pointer-events-none"
        aria-hidden="true"
      />
      
      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" 
        aria-hidden="true" 
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start" data-aos="fade-right">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#B0E0E9] text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-ping" />
              <span>NEXT-GEN MOBILE ENGINEERING</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.12] mb-6">
              Apps That Users Keep.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A8CC] to-[#B0E0E9]">
                Performance That Scales.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8 max-w-2xl font-normal">
              We engineer native iOS, Android, and cross-platform Flutter/React Native mobile applications with fluid 60 FPS animations, sub-second API sync, and zero-crash architectural stability.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 text-xs font-medium text-slate-200">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <FiCheckCircle className="text-[#00A8CC]" size={14} />
                <span>100% App Store Acceptance</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <FiZap className="text-[#00A8CC]" size={14} />
                <span>Sub-Second Cloud Sync</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <FiLock className="text-[#00A8CC]" size={14} />
                <span>OWASP Mobile Security</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/quotation?service=Mobile%20App"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#00A8CC] hover:bg-[#0297b8] text-white text-sm font-bold transition-all duration-200 shadow-lg shadow-[#00A8CC]/25 group hover:-translate-y-0.5"
              >
                <span>Build Your Mobile App</span>
                <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-all duration-200 backdrop-blur-md"
              >
                <FiSmartphone size={16} className="text-[#B0E0E9]" />
                <span>Book Architecture Call</span>
              </Link>
            </div>

            {/* Supported OS Stack Bar */}
            <div className="mt-10 pt-6 border-t border-white/10 w-full flex flex-wrap items-center gap-6 text-xs text-slate-300">
              <span className="font-semibold text-slate-400 uppercase tracking-wider text-[11px]">Platforms:</span>
              <div className="flex items-center gap-1.5">
                <SiApple className="text-white" size={16} />
                <span>iOS (Swift)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <SiAndroid className="text-[#3DDC84]" size={16} />
                <span>Android (Kotlin)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <SiFlutter className="text-[#02569B]" size={16} />
                <span>Flutter</span>
              </div>
              <div className="flex items-center gap-1.5">
                <SiReact className="text-[#61DAFB]" size={16} />
                <span>React Native</span>
              </div>
            </div>
          </div>

          {/* Right Column: Dual Device Mockup Presentation */}
          <div className="lg:col-span-5 relative flex justify-center" data-aos="fade-left">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              
              {/* Main Phone Mockup */}
              <div className="relative mx-auto w-[280px] sm:w-[320px] rounded-[44px] p-3 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 shadow-[0_25px_60px_rgba(0,0,0,0.6)] border border-slate-600/50">
                {/* Phone Notch */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-full z-30" />
                
                {/* Screen Content */}
                <div className="relative h-[480px] w-full rounded-[36px] overflow-hidden bg-slate-900 border border-slate-700/50">
                  <Image
                    src="/img/appdevelopment.webp"
                    alt="Mobile App by Kodetri"
                    fill
                    sizes="320px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071D37] via-transparent to-transparent pointer-events-none" />

                  {/* Inside Screen Live Activity */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-white shadow-xl">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-[#B0E0E9]">Monthly Active Users</span>
                      <span className="text-[#00A8CC] font-bold">+148%</span>
                    </div>
                    <div className="text-xl font-black text-white">48,290</div>
                    <div className="w-full h-1 bg-slate-700 rounded-full mt-2 overflow-hidden">
                      <div className="w-[84%] h-full bg-[#00A8CC] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Notification Chip Top-Left */}
              <div className="absolute top-12 -left-6 sm:-left-10 p-3 sm:p-3.5 rounded-2xl bg-white text-[#033a69] shadow-2xl border border-slate-100 flex items-center gap-3 animate-bounce [animation-duration:4s]">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                  <FiBell size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold">Order Received</div>
                  <div className="text-[11px] text-slate-500">₹4,990 • Razorpay</div>
                </div>
              </div>

              {/* Floating Store Rating Chip Bottom-Right */}
              <div className="absolute bottom-16 -right-4 sm:-right-8 p-3 sm:p-3.5 rounded-2xl bg-[#033a69] text-white shadow-2xl border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00A8CC] text-white flex items-center justify-center font-black text-sm">
                  ★
                </div>
                <div>
                  <div className="text-xs font-bold">4.9 App Rating</div>
                  <div className="text-[10px] text-[#B0E0E9]">12,000+ Reviews</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
