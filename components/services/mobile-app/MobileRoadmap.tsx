"use client";

import React from "react";
import { FiSmartphone, FiCheckCircle, FiUploadCloud, FiShield, FiFileText } from "react-icons/fi";

const roadmapNodes = [
  {
    phase: "Week 1–2",
    title: "Prototype & Architecture",
    detail: "Interactive Figma prototype and REST/GraphQL backend schema definition.",
    badge: "Milestone 1",
  },
  {
    phase: "Week 3–5",
    title: "Sprint Alpha Builds",
    detail: "Bi-weekly testable builds delivered straight to your device via Apple TestFlight & Firebase App Distribution.",
    badge: "Milestone 2",
  },
  {
    phase: "Week 6–7",
    title: "Security & Battery Audit",
    detail: "Zero-memory leak verification, network stress tests, and OWASP mobile vulnerability scans.",
    badge: "Milestone 3",
  },
  {
    phase: "Week 8",
    title: "App Store Approval & Launch",
    detail: "End-to-end management through Apple App Store review and Google Play Store verification.",
    badge: "Milestone 4",
  },
];

export default function MobileRoadmap() {
  return (
    <section className="py-20 sm:py-24 bg-white overflow-hidden border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              DELIVERY ROADMAP
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            From Code Commit to App Store Approval
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            A structured deployment pipeline guaranteeing zero compliance surprises.
          </p>
        </div>

        {/* Horizontal Subway Stepper */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-[#033a69] via-[#00A8CC] to-[#033a69] -z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roadmapNodes.map((node, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="relative z-10 flex flex-col items-start lg:items-center text-left lg:text-center group"
              >
                {/* Node Circle */}
                <div className="w-14 h-14 rounded-2xl bg-white border-2 border-[#00A8CC] text-[#033a69] flex items-center justify-center font-black text-sm mb-5 shadow-md group-hover:bg-[#033a69] group-hover:text-white transition-all duration-300">
                  {idx + 1}
                </div>

                <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#EEF8FC] text-[#00A8CC] text-[10px] font-bold uppercase tracking-wider mb-2">
                  {node.badge} • {node.phase}
                </div>

                <h3 className="text-base font-bold text-[#033a69] mb-2 leading-snug">
                  {node.title}
                </h3>

                <p className="text-xs text-[#5A6E85] leading-relaxed">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
