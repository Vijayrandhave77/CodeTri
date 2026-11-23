"use client";

import React from "react";
import Link from "next/link";
import { FiCheck, FiArrowUpRight } from "react-icons/fi";

const packages = [
  {
    id: "mvp",
    name: "Starter MVP",
    price: "₹24,990",
    period: "single platform",
    tagline: "Ideal for founders validating an early app concept or prototype.",
    features: [
      "Up to 5 Core Screens",
      "Single Platform (Android or iOS)",
      "Firebase Auth & Basic Database",
      "Clean UI/UX Design System",
      "Basic Push Notifications",
      "3-4 Weeks Turnaround",
      "100% Code Ownership",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=Mobile%20App&package=Starter%20MVP",
  },
  {
    id: "business",
    name: "Business App",
    price: "₹49,990",
    period: "cross-platform",
    tagline: "Complete production app built for active customer engagement.",
    features: [
      "Up to 12 Interactive Screens",
      "Both iOS & Android (Flutter/React Native)",
      "Custom Backend API & PostgreSQL",
      "Admin Web Dashboard Included",
      "Push Notifications & Chat/Inquiries",
      "Payment Gateway Integration",
      "Store Submission Assistance",
      "6-8 Weeks Delivery",
    ],
    highlighted: true,
    badge: "Most Popular",
    quoteUrl: "/quotation?service=Mobile%20App&package=Business%20App",
  },
  {
    id: "ecommerce",
    name: "E-Commerce App",
    price: "₹89,990",
    period: "full store ecosystem",
    tagline: "Dedicated shopping app engineered to scale sales and re-orders.",
    features: [
      "Unlimited Products & Categories",
      "Both iOS & Android (Cross-Platform)",
      "Razorpay, Stripe & COD Checkout",
      "Real-Time Order & Delivery Tracking",
      "Complete Admin Portal & Inventory Sync",
      "Automated WhatsApp & Email Alerts",
      "App Store & Play Store Launch",
      "60-Day Post-Launch Warranty",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=Mobile%20App&package=E-Commerce%20App",
  },
  {
    id: "enterprise",
    name: "Enterprise Custom",
    price: "Custom",
    period: "bespoke architecture",
    tagline: "Large-scale systems with complex business logic and high concurrency.",
    features: [
      "Bespoke High-Density App Architecture",
      "Native Swift / Kotlin or Flutter Suite",
      "Offline-First SQLite Caching",
      "Enterprise SSO & Role-Based ACLs",
      "Custom Microservices & AWS Cloud",
      "IoT / Bluetooth / Maps Integration",
      "Dedicated Project Manager & SLA",
      "Annual Maintenance Support",
    ],
    highlighted: false,
    quoteUrl: "/quotation?service=Mobile%20App&package=Enterprise%20Custom",
  },
];

export default function MobilePricing() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] overflow-hidden border-t border-slate-200/80">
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
            Predictable Mobile App Pricing
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Fixed milestone pricing with zero hidden charges. Store submission guidance included.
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
