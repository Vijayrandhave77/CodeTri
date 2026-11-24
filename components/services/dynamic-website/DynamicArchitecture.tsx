"use client";

import React, { useState } from "react";
import {
  Code,
  Server,
  Database,
  ShieldCheck,
  Cpu,
  Globe,
  Terminal,
  Layers,
} from "lucide-react";

const architectureLayers = [
  {
    id: "frontend",
    name: "01. Frontend Presentation Layer",
    tech: "Next.js • React • TypeScript • Tailwind CSS",
    badge: "Client Interface",
    description:
      "Server-side rendered (SSR) and statically generated (SSG) interfaces optimized for instant initial paints, fluid mobile responsive layouts, and modern accessibility standards.",
    features: [
      "Incremental Static Regeneration (ISR) for high-traffic pages",
      "Modular Component Design with TypeScript type safety",
      "Dynamic client-side routing & pre-fetching",
      "Fluid breakpoints across all smartphone & desktop viewports",
    ],
  },
  {
    id: "backend",
    name: "02. API & Business Logic Layer",
    tech: "Node.js • Express • RESTful • GraphQL • WebSockets",
    badge: "Core Engine",
    description:
      "Stateless, horizontally scalable backend engines that execute business rules, authenticate transactions, manage background jobs, and expose secure REST/GraphQL endpoints.",
    features: [
      "Sub-50ms API response time with async non-blocking I/O",
      "Rate-limiting and DDoS mitigation middleware",
      "Real-time bidirectional event streaming via WebSockets",
      "Automated webhook integrations with third-party SaaS tools",
    ],
  },
  {
    id: "database",
    name: "03. Data Persistence & Cache Layer",
    tech: "PostgreSQL • MongoDB • MySQL • Redis Cache",
    badge: "Data Management",
    description:
      "High-reliability database architectures designed for rapid data retrieval, schema integrity, zero data loss, and multi-region read replicas.",
    features: [
      "ACID-compliant relational transactions or flexible NoSQL schemas",
      "Redis in-memory caching for ultra-fast session & catalog lookups",
      "Automated automated failover & encrypted daily cloud snapshots",
      "Optimized indexing for complex search & multi-parameter filtering",
    ],
  },
  {
    id: "security",
    name: "04. Security & Cloud Deployment Layer",
    tech: "JWT Auth • RBAC • Docker • Cloudflare CDN • AWS",
    badge: "DevOps & Safety",
    description:
      "End-to-end security protocols safeguarding sensitive business data, preventing unauthorized access, and maintaining automated 99.9% uptime deployments.",
    features: [
      "Role-Based Access Control (RBAC) with secure session handling",
      "Zero SQL Injection and Cross-Site Scripting (XSS) tolerance",
      "Automated HTTPS / TLS encryption on all data-in-transit",
      "Continuous Integration & Continuous Deployment (CI/CD) pipelines",
    ],
  },
];

export default function DynamicArchitecture() {
  const [activeTab, setActiveTab] = useState(0);
  const activeLayer = architectureLayers[activeTab];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F3F7FA] overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              ENTERPRISE TECH STACK
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Full-Stack Dynamic Web Architecture
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Built on proven, battle-tested engineering standards designed for high concurrency, low latency, and continuous uptime.
          </p>
        </div>

        {/* 4 Interactive Layer Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Navigation: 4 Architectural Pillars */}
          <div className="lg:col-span-5 space-y-3" data-aos="fade-right">
            {architectureLayers.map((layer, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl transition-all duration-200 border cursor-pointer flex flex-col ${
                    isActive
                      ? "bg-[#033a69] text-white border-[#033a69] shadow-md shadow-[#033a69]/15"
                      : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200/90 hover:border-[#00A8CC]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-xs font-bold tracking-wide ${
                        isActive ? "text-[#B0E0E9]" : "text-[#00A8CC]"
                      }`}
                    >
                      {layer.badge}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      LAYER 0{idx + 1}
                    </span>
                  </div>

                  <h3
                    className={`text-sm sm:text-base font-bold ${
                      isActive ? "text-white" : "text-[#033a69]"
                    }`}
                  >
                    {layer.name}
                  </h3>

                  <p
                    className={`text-xs mt-1 font-mono truncate ${
                      isActive ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {layer.tech}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Spotlight: Detailed Architectural Deep Dive */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_4px_24px_rgba(3,58,105,0.06)] relative overflow-hidden">
              
              {/* Header inside Panel */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#00A8CC] uppercase tracking-wider block mb-1">
                    ACTIVE ARCHITECTURAL MODULE
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#033a69]">
                    {activeLayer.name}
                  </h3>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-[#EEF8FC] border border-[#00A8CC]/20 text-[#033a69] text-xs font-mono font-bold">
                  {activeLayer.badge}
                </div>
              </div>

              {/* Technologies Involved */}
              <div className="mb-6 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 flex items-center gap-2.5">
                <Terminal size={16} className="text-[#00A8CC] shrink-0" />
                <span className="text-xs font-mono text-[#033a69] font-medium truncate">
                  Tech Stack: <strong className="text-[#033a69]">{activeLayer.tech}</strong>
                </span>
              </div>

              {/* Paragraph Description */}
              <p className="text-sm text-[#5A6E85] leading-relaxed mb-6 font-normal">
                {activeLayer.description}
              </p>

              {/* Technical Capability Grid */}
              <div className="space-y-3 mb-6">
                <span className="text-xs font-bold text-[#033a69] uppercase tracking-wider block">
                  Production Engineering Specifications:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeLayer.features.map((feature, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/70 text-xs text-[#033a69] flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00A8CC] mt-1.5 shrink-0" />
                      <span className="leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security & Reliability Bar */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={15} className="text-[#00A8CC]" />
                  Zero Vulnerability Deployment
                </span>
                <span className="font-mono text-[#033a69]">SLA: 99.9% Uptime</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
