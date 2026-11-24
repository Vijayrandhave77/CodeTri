"use client";

import React from "react";
import Link from "next/link";
import {
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Home,
  Truck,
  Factory,
  ArrowRight,
} from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const industries = [
  {
    name: "Healthcare & Clinics",
    desc: "Doctor appointment booking engines, patient inquiry management, clinic branch directories, and automated SMS/email reminders.",
    icon: Stethoscope,
    feature: "Live Appointment Engine",
  },
  {
    name: "Retail & E-Commerce",
    desc: "Scalable product catalogs, dynamic cart & checkout funnels, secure payment gateways, automated invoicing, and live stock tracking.",
    icon: ShoppingBag,
    feature: "Cart & Payment Gateways",
  },
  {
    name: "Education & EdTech",
    desc: "Comprehensive course directories, online student admission forms, syllabus downloads, fee collection, and faculty profiles.",
    icon: GraduationCap,
    feature: "Student Admission Portals",
  },
  {
    name: "Real Estate & Builders",
    desc: "Interactive property listings with multi-facet filters (location, budget, BHK), virtual gallery tours, and direct buyer inquiries.",
    icon: Home,
    feature: "Property Search & Filters",
  },
  {
    name: "Logistics & Fleet",
    desc: "Consignment tracking portals, automated freight rate calculators, branch locator maps, and instant shipping quote requests.",
    icon: Truck,
    feature: "Quote & Tracking Engines",
  },
  {
    name: "B2B Manufacturing",
    desc: "Wholesale industrial machinery catalogs, technical PDF spec downloads, dealer inquiry routing, and bulk RFQ quote systems.",
    icon: Factory,
    feature: "Bulk RFQ & Dealer Portals",
  },
];

export default function DynamicIndustries() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              INDUSTRIES WE SERVE
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Dynamic Web Solutions Engineered for Your Sector
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            We architect industry-specific database schemas, workflows, and user portals designed to streamline your operations and drive customer conversions.
          </p>
        </div>

        {/* 6 Clean Industry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-12">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.name}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="group p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A8CC] transition-all duration-300 shadow-[0_2px_12px_rgba(3,58,105,0.03)] hover:shadow-[0_16px_36px_rgba(3,58,105,0.08)] hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Feature Pill Row */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EEF8FC] text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-colors duration-200 flex items-center justify-center shrink-0 shadow-2xs">
                      <Icon size={20} />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#00A8CC] bg-[#EEF8FC] px-2.5 py-1 rounded-md border border-[#00A8CC]/20">
                      {ind.feature}
                    </span>
                  </div>

                  {/* Industry Title */}
                  <h3 className="text-base sm:text-lg font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors duration-200 mb-2.5">
                    {ind.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-[#5A6E85] leading-relaxed font-normal">
                    {ind.desc}
                  </p>
                </div>

                {/* Bottom Inquiry Link */}
                <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/quotation?service=Dynamic%20Website&industry=${encodeURIComponent(
                      ind.name
                    )}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors"
                  >
                    <span>Request Industry Quote</span>
                    <FiArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <span className="text-[11px] font-medium text-slate-400 group-hover:text-[#033a69] transition-colors">
                    Custom Schema
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div
          data-aos="fade-up"
          className="p-6 rounded-2xl bg-[#EEF8FC] border border-[#00A8CC]/30 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div>
            <h4 className="text-sm font-bold text-[#033a69] mb-1">
              Don&apos;t see your specific industry listed?
            </h4>
            <p className="text-xs text-[#5A6E85]">
              We build custom dynamic databases, APIs, and portals for any specialized business domain.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs font-semibold shrink-0 transition-colors shadow-xs"
          >
            <span>Discuss Custom Requirements</span>
            <FiArrowUpRight className="text-sm" />
          </Link>
        </div>

      </div>
    </section>
  );
}
