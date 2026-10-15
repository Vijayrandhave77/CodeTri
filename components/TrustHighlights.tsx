"use client";
import React from "react";
import { Award, Users, CheckCircle, Globe2, ShieldCheck, Zap, Sparkles, Star } from "lucide-react";

const stats = [
  {
    icon: <Globe2 className="w-6 h-6 text-[#1AA1BF]" />,
    value: "150+",
    label: "Successful Projects Delivered",
    subtext: "Across India, USA, UK, UAE & Global markets",
  },
  {
    icon: <Users className="w-6 h-6 text-[#1AA1BF]" />,
    value: "99%",
    label: "Client Satisfaction Rate",
    subtext: "Based on 120+ verified client ratings",
  },
  {
    icon: <Award className="w-6 h-6 text-[#1AA1BF]" />,
    value: "8+ Years",
    label: "Industry-Leading Expertise",
    subtext: "Delivering modern software & web apps",
  },
  {
    icon: <Zap className="w-6 h-6 text-[#1AA1BF]" />,
    value: "24/7",
    label: "Dedicated Tech Support",
    subtext: "Proactive maintenance & fast turnarounds",
  },
];

const badges = [
  { label: "Google Rating 4.9/5", icon: "⭐" },
  { label: "Top Web Agency - Clutch", icon: "🏆" },
  { label: "100% IP Code Ownership", icon: "🔒" },
  { label: "Strict NDA Protected", icon: "🛡️" },
];

const highlights = [
  {
    icon: <ShieldCheck className="w-7 h-7 text-[#1AA1BF]" />,
    title: "Enterprise-Grade Reliability",
    description:
      "Bank-level data security, robust cloud architectures, and strict code reviews so your software performs flawlessly at scale.",
  },
  {
    icon: <Zap className="w-7 h-7 text-[#1AA1BF]" />,
    title: "Fast-Track Agile Delivery",
    description:
      "2-week agile sprint cycles with live staging previews, daily communication, and zero deployment surprises.",
  },
  {
    icon: <Sparkles className="w-7 h-7 text-[#1AA1BF]" />,
    title: "High-Performance Engineering",
    description:
      "Ultra-fast page loads (90+ Google PageSpeed), modern SEO foundations, and conversion-optimized user journeys.",
  },
];

export default function TrustHighlights() {
  return (
    <section className="relative w-full py-16 md:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden border-b border-slate-100">
      {/* Background Decorative Blur */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1AA1BF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#064268]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Trust Badges Strip */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-12">
          {badges.map((b, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-sm text-xs sm:text-sm font-semibold text-slate-700 hover:border-[#1AA1BF]/40 transition-colors"
            >
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </div>
          ))}
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs md:text-sm font-bold tracking-[0.18em] uppercase text-[#1AA1BF] mb-2 block">
            — TRUST & COMPANY HIGHLIGHTS —
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Proven Track Record of <span className="text-[#064268]">Digital Excellence</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            At Kodetri Technologies, we combine technical mastery, transparent execution, and dedicated post-launch support to help businesses build dependable digital products.
          </p>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="relative p-7 rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(26,161,191,0.12)] hover:border-[#1AA1BF]/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1AA1BF]/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 tracking-tight group-hover:text-[#1AA1BF] transition-colors">
                {item.value}
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-1">
                {item.label}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {item.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Company Highlights Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((card, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-gradient-to-br from-white to-slate-50/60 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#1AA1BF]/40 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#064268]/5 border border-[#064268]/10 flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {card.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
