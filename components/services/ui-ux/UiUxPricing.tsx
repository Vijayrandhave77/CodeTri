"use client";

import React from "react";
import Link from "next/link";
import { FiCheck, FiArrowUpRight } from "react-icons/fi";

const packages = [
  {
    id: "landing",
    name: "Landing Page Sprint",
    price: "₹7,990",
    period: "single landing page",
    tagline: "High-converting single-page design for product launches and campaigns.",
    features: [
      "1 High-Impact Landing Page",
      "Desktop & Mobile Breakpoints",
      "Figma Auto-Layout & Tokens",
      "Conversion Rate Focused UX",
      "Interactive Clickable Prototype",
      "3-5 Business Days Turnaround",
      "Developer Handoff Assets",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=UI%20UX%20Design&package=Landing%20Page%20Sprint",
  },
  {
    id: "mobile-app",
    name: "Mobile App UI/UX",
    price: "₹19,990",
    period: "up to 10 screens",
    tagline: "Intuitive product design engineered for iOS and Android user retention.",
    features: [
      "Up to 10 Interactive Screens",
      "Apple HIG & Google Material 3",
      "User Journey & Micro-Interactions",
      "Clickable In-App Prototype",
      "Complete Component Library",
      "Developer-Ready Asset Export",
      "6-8 Business Days Delivery",
      "2 Iterative Revision Rounds",
    ],
    highlighted: true,
    badge: "Most Popular",
    quoteUrl: "/quotation?service=UI%20UX%20Design&package=Mobile%20App%20Design",
  },
  {
    id: "product-suite",
    name: "SaaS & Product Suite",
    price: "₹39,990",
    period: "full web application",
    tagline: "Comprehensive end-to-end UX architecture for dashboards and SaaS portals.",
    features: [
      "Up to 25 Application Screens",
      "Complex Dashboard & Data Tables",
      "Complete Figma Design System",
      "Light & Dark Mode Variants",
      "Interactive Multi-State Prototypes",
      "Developer Tokens Documentation",
      "10-14 Business Days Delivery",
      "Dedicated Senior Product Designer",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=UI%20UX%20Design&package=SaaS%20Product%20Suite",
  },
  {
    id: "brand-ui",
    name: "Brand & Visual Identity",
    price: "₹24,990",
    period: "complete brand kit",
    tagline: "Authoritative branding that makes your technology business unforgettable.",
    features: [
      "3 Bespoke Logo Concepts",
      "Vector Source Files (.AI, .SVG, .PNG)",
      "Official Color Palette & Font Hierarchy",
      "Comprehensive Brand Style Guide",
      "Social Media Kit & Business Stationery",
      "Website Hero Graphic Assets",
      "5-7 Business Days Delivery",
      "100% Intellectual Property Ownership",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=UI%20UX%20Design&package=Brand%20Identity",
  },
];

export default function UiUxPricing() {
  return (
    <section id="uiux-pricing" className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              TRANSPARENT PACKAGES
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Transparent UI/UX Design Pricing
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Fixed sprint pricing with full Figma auto-layout source files and developer-ready tokens included.
          </p>
        </div>

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {packages.map((pkg, idx) => (
            <div
              key={pkg.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className={`relative rounded-2xl bg-white border transition-all duration-300 flex flex-col justify-between p-6 sm:p-7 ${
                pkg.highlighted
                  ? "border-[#00A8CC] shadow-[0_16px_36px_rgba(3,58,105,0.1)] ring-2 ring-[#00A8CC]/20 -translate-y-1"
                  : "border-slate-200 hover:border-[#00A8CC]/60 shadow-xs hover:shadow-md"
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#00A8CC] text-white text-[11px] font-bold tracking-wider uppercase shadow-xs">
                  {pkg.badge}
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-[#033a69] mb-1">
                  {pkg.name}
                </h3>
                <p className="text-xs text-[#5A6E85] mb-5 min-h-[32px]">
                  {pkg.tagline}
                </p>

                {/* Price Display */}
                <div className="mb-6 pb-5 border-b border-slate-100">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#033a69]">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#5A6E85]">/ {pkg.period}</span>
                  </div>
                </div>

                {/* Feature List */}
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-[#5A6E85]">
                      <FiCheck size={14} className="text-[#00A8CC] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div>
                <Link
                  href={pkg.quoteUrl}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    pkg.highlighted
                      ? "bg-[#033a69] hover:bg-[#00A8CC] text-white shadow-xs"
                      : "bg-[#EEF8FC] hover:bg-[#033a69] text-[#033a69] hover:text-white"
                  }`}
                >
                  <span>Select Package</span>
                  <FiArrowUpRight className="text-sm" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
