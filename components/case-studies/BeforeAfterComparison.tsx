"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, XCircle, ArrowRight, Sparkles } from "lucide-react";

interface BeforeAfterProps {
  imageSrc: string;
  projectName: string;
}

export default function BeforeAfterComparison({ imageSrc, projectName }: BeforeAfterProps) {
  const [activeTab, setActiveTab] = useState<"after" | "before">("after");

  return (
    <div className="bg-[#f8fafc] rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-xs">
      {/* Switcher Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold text-[#064268] uppercase tracking-widest block mb-1">
            Visual & System Transformation
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-[#064268]">
            {activeTab === "after" ? "Modern Platform (Engineered by Kodetri)" : "Legacy System (Before Modernization)"}
          </h3>
        </div>

        {/* Tab Toggle Buttons */}
        <div className="inline-flex p-1.5 rounded-xl bg-white border border-slate-200 shadow-xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab("before")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors duration-150 ${
              activeTab === "before"
                ? "bg-slate-700 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Before Modernization
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("after")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors duration-150 flex items-center gap-1.5 ${
              activeTab === "after"
                ? "bg-[#064268] text-white"
                : "text-slate-600 hover:text-[#064268]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>After (Kodetri Build)</span>
          </button>
        </div>
      </div>

      {/* Main Comparative View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Visual Representation */}
        <div className="lg:col-span-7">
          <div className="relative w-full h-[300px] sm:h-[400px] md:h-[460px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 flex items-center justify-center p-2 sm:p-4">
            {activeTab === "after" ? (
              <>
                <Image
                  src={imageSrc || "/img/static.webp"}
                  alt={`${projectName} After Kodetri Engineering`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 650px"
                  className="object-contain p-2"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Kodetri Production Deployed
                  </span>
                </div>
              </>
            ) : (
              <>
                <Image
                  src={imageSrc || "/img/static.webp"}
                  alt={`${projectName} Legacy Interface`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 650px"
                  className="object-contain p-2 filter grayscale contrast-125 opacity-75"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold shadow-sm">
                    <XCircle className="w-3.5 h-3.5" />
                    Legacy System (Slow & Fragmented)
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Side: Key Metrics & Architectural Comparison */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Page Speed & Core Web Vitals
            </span>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 line-through">4.8s Load Time</span>
              <ArrowRight className="w-4 h-4 text-slate-300" />
              <span className="text-base font-bold text-emerald-600">0.7s Fast Render</span>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Architecture & Scalability
            </span>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 line-through">Monolithic Legacy</span>
              <ArrowRight className="w-4 h-4 text-slate-300" />
              <span className="text-base font-bold text-[#064268]">Cloud-Native Next.js</span>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Mobile User Experience
            </span>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 line-through">Non-Responsive</span>
              <ArrowRight className="w-4 h-4 text-slate-300" />
              <span className="text-base font-bold text-[#064268]">100% Fluid & Mobile-First</span>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Security & Compliance
            </span>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500 line-through">Vulnerable Stack</span>
              <ArrowRight className="w-4 h-4 text-slate-300" />
              <span className="text-base font-bold text-emerald-600">Enterprise RBAC + Encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
