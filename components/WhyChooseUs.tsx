"use client";

import React from "react";
import {
  ShieldCheck,
  Users2,
  Lock,
  Zap,
  Cpu,
  Headphones,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Lock,
    title: "100% IP & Code Ownership",
    desc: "Strict Non-Disclosure Agreements (NDA) before any discussion. You retain complete intellectual property and source code ownership.",
    badge: "Strict NDA",
  },
  {
    icon: Users2,
    title: "Dedicated Senior Engineers",
    desc: "Direct access to full-time dedicated developers via Slack, Teams, and Google Meet. Daily standups and transparent task tracking.",
    badge: "Top 3% Talent",
  },
  {
    icon: Zap,
    title: "Sprint-Based On-Time Delivery",
    desc: "Predictable milestone delivery with zero surprise charges. 99.2% on-time track record with clean bi-weekly release cycles.",
    badge: "Agile Sprints",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security & OWASP",
    desc: "End-to-end encryption, strict role-based access control (RBAC), and vulnerability-tested architectures built for enterprise scale.",
    badge: "Enterprise Grade",
  },
  {
    icon: Cpu,
    title: "Modern AI & Cloud Architecture",
    desc: "Future-ready cloud infrastructure on AWS, Vercel, and Docker with custom AI workflows and API-first microservices.",
    badge: "Cloud-Native",
  },
  {
    icon: Headphones,
    title: "90-Day Post-Launch Warranty",
    desc: "Continuous SLA support, real-time performance monitoring, and rapid bug resolution included after deployment.",
    badge: "Zero Downtime",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-10 lg:py-14 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#064268] tracking-tight leading-tight">
            Why High-Growth Businesses <br className="hidden sm:inline" />
            <span className="text-[#0D6EFD]">Partner with Kodetri</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-medium">
            We bridge the gap between ambitious business ideas and robust technical execution with a commitment to engineering excellence and transparency.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                className="group relative rounded-2xl p-8 bg-slate-50/70 border border-slate-200/80 hover:bg-white hover:border-[#0D6EFD]/50 hover:shadow-2xl hover:shadow-[#064268]/10 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-[#064268] group-hover:bg-[#064268] group-hover:text-white transition-all duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 shadow-xs">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#064268] transition-colors mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {item.desc}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-[#0D6EFD]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Guaranteed Quality & SLA</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

