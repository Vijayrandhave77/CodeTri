"use client";

import React from "react";
import Link from "next/link";
import {
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Building2,
  UtensilsCrossed,
  Landmark,
  ArrowUpRight,
} from "lucide-react";

const industries = [
  {
    name: "Healthcare",
    href: "/contact",
    icon: HeartPulse,
    pills: ["Telemedicine", "Patient Portals", "HIPAA Ready"],
    // Unique hover styles
    hoverClasses:
      "hover:border-rose-300 hover:shadow-[0_16px_36px_rgba(244,63,94,0.12)] hover:-translate-y-2",
    iconContainerClasses:
      "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-3",
    pillClasses: "bg-rose-50/70 text-rose-700 border-rose-200/60",
    accentGlow: "from-rose-500/10 to-transparent",
  },
  {
    name: "E-commerce & Retail",
    href: "/wordpress-development",
    icon: ShoppingBag,
    pills: ["D2C Storefronts", "WooCommerce", "Payment Gateways"],
    hoverClasses:
      "hover:border-[#00A8CC] hover:shadow-[0_16px_36px_rgba(0,168,204,0.15)] hover:-translate-y-2",
    iconContainerClasses:
      "bg-sky-50 text-[#00A8CC] group-hover:bg-[#00A8CC] group-hover:text-white group-hover:scale-110 group-hover:-rotate-3",
    pillClasses: "bg-sky-50/70 text-[#033a69] border-sky-200/60",
    accentGlow: "from-[#00A8CC]/10 to-transparent",
  },
  {
    name: "Education",
    href: "/dynamic-website",
    icon: GraduationCap,
    pills: ["Custom LMS", "Student Portals", "Virtual Classrooms"],
    hoverClasses:
      "hover:border-indigo-300 hover:shadow-[0_16px_36px_rgba(99,102,241,0.12)] hover:-translate-y-2 hover:scale-[1.02]",
    iconContainerClasses:
      "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110 group-hover:-translate-y-1",
    pillClasses: "bg-indigo-50/70 text-indigo-700 border-indigo-200/60",
    accentGlow: "from-indigo-500/10 to-transparent",
  },
  {
    name: "Real Estate",
    href: "/website-development-company-in-indore",
    icon: Building2,
    pills: ["Property Portals", "Broker CRM", "Lead Routing"],
    hoverClasses:
      "hover:border-amber-300 hover:shadow-[0_16px_36px_rgba(245,158,11,0.12)] hover:-translate-y-2",
    iconContainerClasses:
      "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-6",
    pillClasses: "bg-amber-50/70 text-amber-800 border-amber-200/60",
    accentGlow: "from-amber-500/10 to-transparent",
  },
  {
    name: "Food & Hospitality",
    href: "/mobile-app",
    icon: UtensilsCrossed,
    pills: ["Online Ordering", "Table Booking", "POS Integration"],
    hoverClasses:
      "hover:border-emerald-300 hover:shadow-[0_16px_36px_rgba(16,185,129,0.12)] hover:-translate-y-2",
    iconContainerClasses:
      "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6",
    pillClasses: "bg-emerald-50/70 text-emerald-800 border-emerald-200/60",
    accentGlow: "from-emerald-500/10 to-transparent",
  },
  {
    name: "Finance & Professional",
    href: "/contact",
    icon: Landmark,
    pills: ["Client Dashboards", "Data Encryption", "Billing Systems"],
    hoverClasses:
      "hover:border-[#033a69] hover:shadow-[0_16px_36px_rgba(3,58,105,0.15)] hover:-translate-y-2",
    iconContainerClasses:
      "bg-slate-100 text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white group-hover:scale-110",
    pillClasses: "bg-slate-100 text-[#033a69] border-slate-200/80",
    accentGlow: "from-[#033a69]/10 to-transparent",
  },
];

export default function IndustriesServed() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-[#EEF8FC] overflow-hidden border-t border-[#033a69]/10">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header - Concise & Direct */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              INDUSTRIES WE SERVE
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Tailored for Your Industry
          </h2>

          <p className="text-[#5A6E85] text-sm sm:text-base mt-2 font-normal">
            Custom architectures configured around specific regulatory and operational workflows.
          </p>
        </div>

        {/* 6 Industry Cards with Custom Hover Animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;

            return (
              <Link
                key={ind.name}
                href={ind.href}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className={`group relative bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 transition-all duration-300 shadow-[0_4px_18px_rgba(3,58,105,0.03)] cursor-pointer overflow-hidden block ${ind.hoverClasses}`}
              >
                {/* Subtle Background Accent Gradient on Hover */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${ind.accentGlow} rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Top Row: Icon + Arrow Action */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 shadow-2xs ${ind.iconContainerClasses}`}
                    >
                      <Icon size={22} strokeWidth={2.2} />
                    </div>

                    <div className="w-7 h-7 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-[#033a69] group-hover:bg-slate-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={14} />
                    </div>
                  </div>

                  {/* Industry Title */}
                  <h3 className="text-lg font-bold text-[#033a69] mb-3 group-hover:text-[#00A8CC] transition-colors">
                    {ind.name}
                  </h3>

                  {/* Concise Pill Tags (No heavy descriptions!) */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ind.pills.map((pill, pIdx) => (
                      <span
                        key={pIdx}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all duration-200 ${ind.pillClasses}`}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Custom Industry Requirement CTA Button */}
        <div data-aos="fade-up" className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#033a69] hover:bg-[#071D37] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow group"
          >
            <span>Request Custom Industry Solution</span>
            <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
