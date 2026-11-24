"use client";

import React from "react";
import { FiXCircle, FiCheckCircle, FiZap, FiAlertTriangle } from "react-icons/fi";

export default function WordpressSpeedBattle() {
  return (
    <section className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-b border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              PERFORMANCE BENCHMARK
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            The Speed Battle: Bloated Themes vs Kodetri Code
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Why pre-made templates cost you sales and search rankings, and how custom engineering solves it.
          </p>
        </div>

        {/* 2-Column Comparison Battle */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Left: Traditional Heavy Page Builder Site */}
          <div
            data-aos="fade-right"
            className="rounded-3xl bg-white border border-rose-200 p-8 shadow-xs relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-rose-500" />
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">Traditional Setup</span>
                <h3 className="text-xl font-bold text-slate-800">Elementor / Divi Marketplace Themes</h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <FiAlertTriangle size={20} />
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {[
                { label: "Page Load Time", val: "4.8 seconds", bad: true },
                { label: "Page Weight", val: "3.2 MB (Heavy Assets)", bad: true },
                { label: "DOM Tree Elements", val: "2,600+ nested divs", bad: true },
                { label: "HTTP Script Requests", val: "48+ redundant plugins", bad: true },
                { label: "Google Core Web Vitals", val: "Failed (Poor Mobile Score)", bad: true },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-rose-50/50 border border-rose-100 text-xs">
                  <span className="text-slate-600 font-medium">{row.label}</span>
                  <span className="font-bold text-rose-700">{row.val}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Excessive plugin dependencies, slow database queries on every page hit, and high server costs.
            </p>
          </div>

          {/* Right: Kodetri Custom Engineered Site */}
          <div
            data-aos="fade-left"
            className="rounded-3xl bg-white border-2 border-[#00A8CC] p-8 shadow-xl shadow-[#00A8CC]/5 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#033a69] to-[#00A8CC]" />
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold text-[#00A8CC] uppercase tracking-wider">Kodetri Engineering</span>
                <h3 className="text-xl font-bold text-[#033a69]">Handcrafted Gutenberg Theme</h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#EEF8FC] text-[#00A8CC] flex items-center justify-center font-bold">
                <FiZap size={20} />
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {[
                { label: "Page Load Time", val: "0.8 seconds (Instant)", good: true },
                { label: "Page Weight", val: "380 KB (Lean CSS/JS)", good: true },
                { label: "DOM Tree Elements", val: "340 clean semantic tags", good: true },
                { label: "HTTP Script Requests", val: "6 combined requests", good: true },
                { label: "Google Core Web Vitals", val: "100/100 Passed (Top Tier)", good: true },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-[#EEF8FC]/60 border border-[#B0E0E9]/60 text-xs">
                  <span className="text-[#033a69] font-medium">{row.label}</span>
                  <span className="font-bold text-[#00A8CC]">{row.val}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#5A6E85] leading-relaxed">
              Zero builder bloat, optimized PHP 8.2 execution, automated caching, and highest possible Google SEO ranking signals.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
