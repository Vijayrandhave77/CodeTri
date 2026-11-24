"use client";

import React from "react";
import Link from "next/link";
import {
  FileCode,
  Layers,
  Cpu,
  ShieldAlert,
  Rocket,
  CheckCircle,
} from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const developmentStages = [
  {
    phase: "PHASE 01",
    title: "Database Modeling & API Architecture",
    timeline: "Days 1–2",
    summary:
      "We design relational entity-relationship diagrams (ERD), schema indexes, API endpoint specifications, and authentication strategies based on your operational workflows.",
    icon: FileCode,
    deliverables: ["Database ER Diagram", "API Endpoint Specs", "User Role Matrix"],
  },
  {
    phase: "PHASE 02",
    title: "UI/UX & Admin Panel Wireframing",
    timeline: "Days 3–5",
    summary:
      "Our design team creates responsive Figma prototypes for both the public-facing storefront and the backend administrative dashboard for seamless content management.",
    icon: Layers,
    deliverables: ["Figma Web Prototypes", "Admin Dashboard UX", "Component Library"],
  },
  {
    phase: "PHASE 03",
    title: "Full-Stack Development & Integration",
    timeline: "Days 6–10",
    summary:
      "Frontend engineers hand-craft pixel-perfect React components while backend engineers build secure Node.js APIs, database migrations, and third-party webhook integrations.",
    icon: Cpu,
    deliverables: ["Clean React/Next.js Code", "REST/GraphQL APIs", "Payment Gateway Setup"],
  },
  {
    phase: "PHASE 04",
    title: "Security Auditing & Load Testing",
    timeline: "Days 11–12",
    summary:
      "Rigorous testing including OWASP Top 10 security scanning, SQL injection prevention, mobile breakpoint QA, and database query stress testing under high traffic.",
    icon: ShieldAlert,
    deliverables: ["Penetration Audit", "Speed Optimization", "Cross-Browser Verification"],
  },
  {
    phase: "PHASE 05",
    title: "Cloud Deployment & Admin Training",
    timeline: "Days 13–14",
    summary:
      "Production deployment to global cloud CDNs, automated SSL provisioning, Google Search Console indexing, complete source code handover, and team admin training.",
    icon: Rocket,
    deliverables: ["Live Production Launch", "Admin Training Session", "100% Code & IP Handover"],
  },
];

export default function DynamicProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              AGILE SPRINT LIFECYCLE
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            How We Build Enterprise Dynamic Applications
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            A disciplined, transparent engineering pipeline ensuring zero scope creep, rigorous code quality, and predictable on-time delivery.
          </p>
        </div>

        {/* Unique Technical Milestone Timeline Cards (Different layout from static page) */}
        <div className="space-y-6 mb-12">
          {developmentStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.phase}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="group p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-[#00A8CC] transition-all duration-300 shadow-2xs hover:shadow-md"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left Column: Phase & Icon */}
                  <div className="lg:col-span-4 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-colors duration-200 flex items-center justify-center shrink-0 shadow-2xs">
                      <Icon size={22} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono font-bold text-[#00A8CC]">
                          {stage.phase}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EEF8FC] text-[#033a69] font-bold">
                          {stage.timeline}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors leading-snug">
                        {stage.title}
                      </h3>
                    </div>
                  </div>

                  {/* Middle Column: Detailed Summary */}
                  <div className="lg:col-span-5">
                    <p className="text-xs sm:text-[13px] text-[#5A6E85] leading-relaxed font-normal">
                      {stage.summary}
                    </p>
                  </div>

                  {/* Right Column: Key Deliverables Tags */}
                  <div className="lg:col-span-3 flex flex-col gap-1.5 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-200/60">
                    <span className="text-[10px] font-bold text-[#033a69] uppercase tracking-wider mb-0.5">
                      Stage Milestone:
                    </span>
                    {stage.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-1.5 text-xs text-[#033a69]">
                        <CheckCircle size={13} className="text-[#00A8CC] shrink-0" />
                        <span className="text-[11px] font-medium truncate">{del}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Process Assurance Banner */}
        <div
          data-aos="fade-up"
          className="p-5 rounded-2xl bg-[#EEF8FC] border border-[#00A8CC]/20 flex flex-wrap items-center justify-between gap-6 text-xs text-[#033a69] font-semibold"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A8CC]" />
            <span>Bi-Weekly Staging Previews</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A8CC]" />
            <span>Dedicated Full-Stack Project Lead</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00A8CC]" />
            <span>Post-Launch 30-Day Technical Warranty</span>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#033a69] hover:text-[#00A8CC] transition-colors"
          >
            <span>Book Initial Sprint Call →</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
