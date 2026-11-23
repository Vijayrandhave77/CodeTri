"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Palette,
  MessageSquare,
  Rocket,
  Search,
  Zap,
  CheckCircle2,
  Check,
} from "lucide-react";
import { FiArrowUpRight, FiShield } from "react-icons/fi";

const coreDeliverables = [
  {
    title: "Bespoke UI/UX & Responsive Build",
    desc: "Custom brand aesthetics engineered 100% fluid across all smartphones, tablets, and desktop viewports.",
    icon: Palette,
  },
  {
    title: "Lead Forms & WhatsApp Integration",
    desc: "Instant email alert contact forms paired with direct one-click WhatsApp chat triggers for higher inquiries.",
    icon: MessageSquare,
  },
  {
    title: "Edge CDN Hosting & SSL Security",
    desc: "Deployed to global Edge CDNs with automated HTTPS security certificates and lightning-fast delivery.",
    icon: Rocket,
  },
  {
    title: "Complete On-Page SEO & Metadata",
    desc: "Semantic HTML5 structure, optimized meta tags, OpenGraph social previews, and automated XML sitemaps.",
    icon: Search,
  },
  {
    title: "Lossless WebP Media Optimization",
    desc: "Next-gen WebP compression and minified code assets ensuring sub-second initial paint times.",
    icon: Zap,
  },
  {
    title: "Cross-Browser & Device Verification",
    desc: "Rigorously tested across Google Chrome, Apple Safari, Mozilla Firefox, and Microsoft Edge.",
    icon: CheckCircle2,
  },
];

export default function StaticIncluded() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Split Layout: Image on LEFT, Deliverables on RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Image in Clean Professional Frame */}
          <div className="lg:col-span-5 order-2 lg:order-1" data-aos="fade-right">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Showcase Image Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_16px_40px_rgba(3,58,105,0.06)] bg-white group">
                {/* Browser-like minimal top tab */}
                <div className="bg-[#033a69] px-4 py-3 flex items-center justify-between text-white border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300/40 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300/40 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300/40 inline-block" />
                  </div>
                  <span className="text-[11px] font-mono text-[#B0E0E9]">
                    kodetri.com/services
                  </span>
                  <span className="text-[10px] font-bold text-[#00A8CC] font-mono">
                    Production
                  </span>
                </div>

                {/* Image */}
                <div className="relative aspect-[4/4] sm:aspect-[4/4.5] w-full bg-slate-50 overflow-hidden">
                  <Image
                    src="/img/uiux.webp"
                    alt="Custom UI/UX website deliverables by Kodetri Technologies"
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#033a69]/65 via-transparent to-transparent pointer-events-none" />

                  {/* Bottom Image Overlay Text */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <div className="flex items-center gap-2 mb-1">
                      <FiShield className="text-[#00A8CC]" size={16} />
                      <span className="text-xs font-bold tracking-wide uppercase">
                        Enterprise Deliverables
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 font-normal">
                      Turnkey deployment with clean source code &amp; full intellectual property ownership.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Section Content + 6 Core Deliverables */}
          <div className="lg:col-span-7 order-1 lg:order-2" data-aos="fade-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
                DELIVERABLES INCLUDED
              </span>
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight mb-3">
              Everything You Need for a Professional Website
            </h2>

            {/* Subtitle */}
            <p className="text-[#5A6E85] text-xs sm:text-sm leading-relaxed mb-8 font-normal max-w-xl">
              Every project is delivered production-ready with core integrations, security certificates, and technical search engine setup.
            </p>

            {/* 6 Core Deliverables (2-column grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-8">
              {coreDeliverables.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    data-aos="fade-up"
                    data-aos-delay={idx * 40}
                    className="group p-4 rounded-xl bg-[#F8FAFC] hover:bg-white border border-slate-200/80 hover:border-[#00A8CC] transition-all duration-200 shadow-2xs hover:shadow-xs"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-colors flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <Icon size={16} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-xs sm:text-sm font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <Check size={14} className="text-[#00A8CC] shrink-0 ml-1.5" strokeWidth={3} />
                        </div>
                        <p className="text-[11px] sm:text-xs text-[#5A6E85] font-normal leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Button & Trust Note */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/quotation?service=Static%20Website"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 shadow-xs hover:shadow group"
              >
                <span>Get Quotation with All Deliverables</span>
                <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00A8CC]" />
                Zero setup fees or hidden operational costs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
