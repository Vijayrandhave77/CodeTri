"use client";

import React from "react";
import { FiCpu, FiZap, FiShield, FiShoppingCart, FiCode, FiUsers } from "react-icons/fi";

const advantages = [
  {
    icon: FiCpu,
    title: "Zero Builder Bloat",
    desc: "We never use bloated third-party page builders like Elementor or Divi that slow down load times. Everything is custom-coded using native Gutenberg blocks.",
  },
  {
    icon: FiZap,
    title: "Sub-Second Load Times",
    desc: "Engineered to pass Google Core Web Vitals on mobile and desktop with clean DOM hierarchies, inline critical CSS, and automated WebP image delivery.",
  },
  {
    icon: FiShield,
    title: "Enterprise Hardened Security",
    desc: "Protected with custom login paths, two-factor authentication, Cloudflare WAF firewall, secure REST endpoints, and daily automated cloud snapshots.",
  },
  {
    icon: FiShoppingCart,
    title: "WooCommerce Conversion Architecture",
    desc: "Streamlined 1-page checkout flows, cart abandon recovery, Indian & Global payment gateways, and automated GST-compliant tax invoicing.",
  },
  {
    icon: FiCode,
    title: "Clean Modular PHP 8.2+",
    desc: "Strict object-oriented code, zero deprecated hooks, and clean separation between business logic and presentation templates.",
  },
  {
    icon: FiUsers,
    title: "Effortless Team Management",
    desc: "An intuitive editing experience designed so your marketing and non-technical teams can publish new pages, blogs, and products with zero code.",
  },
];

export default function WordpressWhyChoose() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              ENGINEERING ADVANTAGE
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Why Kodetri WordPress Engineering Stands Out
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            We treat WordPress as an enterprise software platform, not just a blogging engine.
          </p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {advantages.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 hover:border-[#00A8CC] transition-all duration-300 hover:-translate-y-1 shadow-[0_2px_10px_rgba(3,58,105,0.03)] hover:shadow-[0_16px_32px_rgba(3,58,105,0.08)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#EEF8FC] text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-colors duration-200 flex items-center justify-center mb-5">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#033a69] mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#5A6E85] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
