"use client";

import React, { useState } from "react";
import { FiSun, FiMoon, FiLayers, FiMaximize2, FiType } from "react-icons/fi";

const colorTokens = [
  { name: "Primary Navy", hex: "#033A69", role: "Headers & Brand Authority" },
  { name: "Electric Cyan", hex: "#00A8CC", role: "Primary Interactive CTAs" },
  { name: "Light Ice", hex: "#EEF8FC", role: "Subtle Card & Pill Backgrounds" },
  { name: "Slate Body", hex: "#5A6E85", role: "High-Legibility Paragraph Text" },
];

export default function UiUxDesignSystemShowcase() {
  const [themeMode, setThemeMode] = useState<"light" | "dark">("light");

  return (
    <section className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              DESIGN SYSTEM ARCHITECTURE
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Componentized Figma Systems with Design Tokens
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            We don&apos;t just deliver static mockups. We build reusable, scalable UI component libraries with Auto-Layout.
          </p>
        </div>

        {/* Interactive Studio Preview Card */}
        <div data-aos="fade-up" className="max-w-5xl mx-auto rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          {/* Top Figma App Header Chrome */}
          <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span className="text-xs font-mono text-slate-400 ml-2">Figma • Kodetri Design Tokens Suite v2.4</span>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => setThemeMode("light")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold transition-all ${
                  themeMode === "light"
                    ? "bg-[#00A8CC] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <FiSun size={12} />
                <span>Light UI</span>
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("dark")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold transition-all ${
                  themeMode === "dark"
                    ? "bg-[#033a69] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <FiMoon size={12} />
                <span>Dark UI</span>
              </button>
            </div>
          </div>

          {/* Studio Body */}
          <div
            className={`p-8 sm:p-12 transition-colors duration-300 ${
              themeMode === "dark" ? "bg-slate-950 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Left Column: Color Tokens */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2 mb-2">
                  <FiLayers className="text-[#00A8CC]" size={16} />
                  <h4 className="text-sm font-bold uppercase tracking-wider">Semantic Color Tokens</h4>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {colorTokens.map((token, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border transition-all ${
                        themeMode === "dark"
                          ? "bg-slate-900 border-slate-800"
                          : "bg-[#F8FAFC] border-slate-200"
                      }`}
                    >
                      <div
                        className="w-full h-12 rounded-xl mb-3 shadow-inner"
                        style={{ backgroundColor: token.hex }}
                      />
                      <div className="text-xs font-bold">{token.name}</div>
                      <div className="text-[11px] font-mono text-[#00A8CC] font-bold">{token.hex}</div>
                      <div className="text-[10px] text-slate-400 mt-1">{token.role}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Typography & Button Component States */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2 mb-2">
                  <FiType className="text-[#00A8CC]" size={16} />
                  <h4 className="text-sm font-bold uppercase tracking-wider">Interactive UI Component States</h4>
                </div>

                <div
                  className={`p-6 rounded-2xl border space-y-4 ${
                    themeMode === "dark"
                      ? "bg-slate-900 border-slate-800"
                      : "bg-[#F8FAFC] border-slate-200"
                  }`}
                >
                  <div className="text-xs text-slate-400">Variant States Preview (Auto-Layout):</div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button className="px-5 py-2.5 rounded-xl bg-[#033a69] text-white text-xs font-bold shadow-xs">
                      Default State
                    </button>
                    <button className="px-5 py-2.5 rounded-xl bg-[#00A8CC] text-white text-xs font-bold shadow-md shadow-[#00A8CC]/20">
                      Hover / Active
                    </button>
                    <button className="px-5 py-2.5 rounded-xl bg-slate-300 text-slate-500 text-xs font-bold cursor-not-allowed">
                      Disabled
                    </button>
                  </div>

                  <div className="pt-4 border-t border-slate-200/20 text-xs text-slate-400">
                    Typography Scale Hierarchy:
                  </div>
                  <div className="space-y-1">
                    <div className="text-lg font-extrabold tracking-tight">Display Header • 24px Bold</div>
                    <div className="text-sm font-semibold">Sub-heading Component • 16px Medium</div>
                    <div className="text-xs text-slate-400">Body Paragraph Copy • 13px Regular (WCAG AA Compliant)</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
                  <span>Breakpoints: 375px (Mobile) • 768px (Tablet) • 1440px (Desktop)</span>
                  <span className="font-bold text-[#00A8CC]">Figma Sync Ready</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
