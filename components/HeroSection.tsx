"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import { FaReact, FaNodeJs, FaAws } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

export default function HeroSection() {
  return (
    <section className="relative w-full pt-28 pb-24 lg:pt-32 lg:pb-36 overflow-hidden bg-gradient-to-b from-[#f0f7ff] via-white to-white">
      {/* Dynamic Animated Background Circles */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-sky-200/40 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-blue-200/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 left-10 w-[400px] h-[400px] bg-cyan-100/50 rounded-full blur-[120px] pointer-events-none" />

      {/* Cyber Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0642680a_1px,transparent_1px),linear-gradient(to_bottom,#0642680a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ================= LEFT CONTENT ================= */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            
            {/* Live Indicator Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-sky-200 shadow-xs mb-6 text-xs sm:text-sm font-semibold text-[#064268]">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D6EFD] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0D6EFD]"></span>
              </span>
              <span>Indore&apos;s Full-Cycle IT &amp; Software Development Hub</span>
            </div>

            {/* Stable High-Impact Headline (Zero Layout Shift on Reload) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#064268] tracking-tight leading-[1.14]">
              Custom Software &amp; <br />
              <span className="bg-gradient-to-r from-[#0D6EFD] via-[#0099FF] to-[#00D2D3] bg-clip-text text-transparent">
                Web Engineering
              </span>{" "}
              <br />
              That Drives Real Growth.
            </h1>

            {/* Subheading */}
            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
              Kodetri Technologies builds high-speed websites, custom web applications, and mobile apps in Indore. We engineer scalable digital platforms with clean code, dedicated agile sprints, and guaranteed post-launch stability.
            </p>

            {/* Interactive Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                className="relative group overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-white bg-[#064268] hover:bg-[#095484] active:scale-95 transition-all shadow-xl shadow-[#064268]/20 text-sm sm:text-base"
              >
                <span className="relative z-10">Start Your Project</span>
                <ArrowRight size={16} className="relative z-10 transform group-hover:translate-x-1.5 transition-transform" />
                {/* Button shine wave effect */}
                <span className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-full transition-all duration-700 ease-in-out" />
              </Link>

              <Link
                href="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-bold text-[#064268] bg-white border border-slate-200 hover:border-[#0D6EFD] hover:text-[#0D6EFD] transition-all hover:bg-slate-50 shadow-sm text-sm sm:text-base"
              >
                <span>View Portfolio</span>
              </Link>
            </div>

          </div>

          {/* ================= RIGHT VISUAL: Stable Animated Tech Orbital Ecosystem ================= */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center py-4 sm:py-6 mb-10 sm:mb-14 lg:mb-16 pb-4 sm:pb-6 self-center">
            
            {/* Center Orbital Container (Refined & Proportional Size) */}
            <div className="relative w-[330px] h-[330px] sm:w-[380px] sm:h-[380px] lg:w-[410px] lg:h-[410px] max-w-full aspect-square flex items-center justify-center">
              
              {/* Animated Outer Concentric Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#0D6EFD]/25 animate-[spin_40s_linear_infinite]" />
              
              {/* Animated Middle Ring */}
              <div className="absolute inset-8 sm:inset-9 rounded-full border border-sky-300/40 animate-[spin_25s_linear_infinite_reverse]" />

              {/* Animated Inner Ring */}
              <div className="absolute inset-17 sm:inset-19 rounded-full border-2 border-dashed border-[#064268]/20 animate-[spin_15s_linear_infinite]" />

              {/* Pulsing Core Glow */}
              <div className="absolute w-36 h-36 sm:w-40 sm:h-40 bg-gradient-to-tr from-[#064268] via-[#0D6EFD] to-[#00D2D3] rounded-full blur-xl opacity-60 animate-pulse" />

              {/* Center Core Brand Card */}
              <div className="relative z-20 w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-[#064268] text-white flex flex-col items-center justify-center shadow-2xl shadow-[#064268]/50 border-2 border-white/20 transform hover:scale-105 transition-transform duration-300">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-1">
                  <Cpu size={24} className="text-[#4DB7FF] animate-pulse" />
                </div>
                <span className="font-extrabold text-xs sm:text-sm tracking-wider">KODETRI</span>
                <span className="text-[9px] text-sky-200 font-mono">CORE ENGINE</span>
              </div>

              {/* ORBITING TECH BADGE 1: React / Next.js (Top Right) */}
              <div className="absolute top-2 right-6 sm:right-8 z-30 animate-[bounce_4s_ease-in-out_infinite]">
                <div className="px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-200/90 flex items-center gap-2 text-slate-800 hover:scale-105 transition-transform">
                  <SiNextdotjs size={16} className="text-slate-900" />
                  <span className="text-xs font-bold">Next.js 16</span>
                </div>
              </div>

              {/* ORBITING TECH BADGE 2: Mobile / React Native (Top Left) */}
              <div className="absolute top-11 -left-2 sm:-left-3 z-30 animate-[bounce_5s_ease-in-out_infinite_1s]">
                <div className="px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-200/90 flex items-center gap-2 text-slate-800 hover:scale-105 transition-transform">
                  <FaReact size={16} className="text-[#0D6EFD] animate-[spin_8s_linear_infinite]" />
                  <span className="text-xs font-bold">Mobile App</span>
                </div>
              </div>

              {/* ORBITING TECH BADGE 3: Node.js & Backend (Right Middle/Bottom) */}
              <div className="absolute bottom-16 -right-2 sm:-right-3 z-30 animate-[bounce_4.5s_ease-in-out_infinite_0.5s]">
                <div className="px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-200/90 flex items-center gap-2 text-slate-800 hover:scale-105 transition-transform">
                  <FaNodeJs size={16} className="text-emerald-600" />
                  <span className="text-xs font-bold">Node APIs</span>
                </div>
              </div>

              {/* ORBITING TECH BADGE 4: AWS Cloud / DevOps (Bottom Left) */}
              <div className="absolute bottom-5 left-5 sm:left-7 z-30 animate-[bounce_5.5s_ease-in-out_infinite_1.5s]">
                <div className="px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-slate-200/90 flex items-center gap-2 text-slate-800 hover:scale-105 transition-transform">
                  <FaAws size={16} className="text-[#FF9900]" />
                  <span className="text-xs font-bold">Cloud Infra</span>
                </div>
              </div>

              {/* FLOATING STATUS CARD: Live Ping & Speed */}
              <div className="absolute bottom-3 sm:bottom-4 right-4 sm:right-6 z-40 bg-white/95 backdrop-blur-md rounded-xl px-3.5 py-1.5 shadow-xl border border-emerald-200 flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-bold text-slate-800">
                  Live Response: <span className="text-emerald-600 font-extrabold">0.3s</span>
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
