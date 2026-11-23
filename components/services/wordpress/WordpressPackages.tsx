"use client";

import React from "react";
import Link from "next/link";
import { FiCheck, FiArrowUpRight } from "react-icons/fi";

const packages = [
  {
    id: "basic",
    name: "Starter WP",
    price: "₹8,990",
    period: "single website",
    tagline: "Essential online presence for local businesses and professional practices.",
    features: [
      "Up to 5 Responsive Pages",
      "Bespoke Lightweight Theme",
      "Lead Capture Contact Forms",
      "On-Page SEO Meta Structure",
      "Google Maps & Social Links",
      "5-7 Business Days Delivery",
      "100% Code Ownership",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=WordPress%20Development&package=Starter%20WP",
  },
  {
    id: "business",
    name: "Business Pro",
    price: "₹16,990",
    period: "corporate platform",
    tagline: "High-authority website for growing organizations and service firms.",
    features: [
      "Up to 10 Custom Pages & Blog",
      "Custom Gutenberg Blocks (Zero Bloat)",
      "Sub-Second Core Web Vitals",
      "Cloudflare & Enterprise Security",
      "Dynamic Inquiries & WhatsApp Chat",
      "Google Analytics 4 & Search Console",
      "7-10 Business Days Delivery",
      "Recorded Video Admin Training",
    ],
    highlighted: true,
    badge: "Most Popular",
    quoteUrl: "/quotation?service=WordPress%20Development&package=Business%20Pro",
  },
  {
    id: "woocommerce",
    name: "WooCommerce Store",
    price: "₹29,990",
    period: "e-commerce engine",
    tagline: "High-conversion online store built to scale sales and orders.",
    features: [
      "Unlimited Products & Categories",
      "Razorpay, Stripe & UPI Gateway",
      "Automated Shipping & GST Invoices",
      "1-Click Checkout & Abandon Recovery",
      "Coupons, Discounts & Reviews System",
      "Complete Inventory Management",
      "12-15 Business Days Delivery",
      "30-Day Post-Launch Warranty",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=WordPress%20Development&package=WooCommerce%20Store",
  },
  {
    id: "enterprise",
    name: "Enterprise Headless",
    price: "Custom",
    period: "decoupled next.js",
    tagline: "For high-traffic platforms requiring instant load speeds and deep security.",
    features: [
      "Next.js / React Frontend + WP CMS",
      "Sub-Second Server-Side Rendering",
      "Bespoke REST & GraphQL APIs",
      "Custom Microservices & CRM Sync",
      "Multi-Currency & Multilingual Ready",
      "High-Availability Cloud Hosting Setup",
      "Dedicated Project Manager",
      "Annual Maintenance SLA",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=WordPress%20Development&package=Enterprise%20Headless",
  },
];

export default function WordpressPackages() {
  return (
    <section id="wordpress-pricing" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              TRANSPARENT PRICING
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Transparent WordPress Packages
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Choose the package that aligns with your scale. All projects include zero-bloat hand-coded themes.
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
