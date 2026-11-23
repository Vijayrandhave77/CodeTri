"use client";

import React from "react";
import Link from "next/link";
import { Check, X, ArrowRight, HelpCircle } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const comparisonRows = [
  {
    feature: "Content Updates",
    staticSite: "Manual HTML/Code editing required by developer",
    dynamicSite: "Instant no-code updates via secure Admin Panel",
    winner: "dynamic",
  },
  {
    feature: "Database Connection",
    staticSite: "No database (pre-rendered fixed files)",
    dynamicSite: "Real-time relational (SQL) or NoSQL database",
    winner: "dynamic",
  },
  {
    feature: "User Accounts & Logins",
    staticSite: "Not supported (public viewing only)",
    dynamicSite: "Multi-tier user registration, JWT auth & profiles",
    winner: "dynamic",
  },
  {
    feature: "Interactive Search & Filters",
    staticSite: "Limited client-side JavaScript search",
    dynamicSite: "Live database filtering, sorting & instant pagination",
    winner: "dynamic",
  },
  {
    feature: "E-Commerce & Cart",
    staticSite: "Basic third-party payment button embeds",
    dynamicSite: "Full cart, checkout, inventory management & invoices",
    winner: "dynamic",
  },
  {
    feature: "Blog & Article Publishing",
    staticSite: "Requires rebuilding and redeploying files",
    dynamicSite: "Draft, schedule, publish & moderate comments",
    winner: "dynamic",
  },
  {
    feature: "Best Suited For",
    staticSite: "Portfolios, brochures, landing pages (<15 pages)",
    dynamicSite: "Growing SMBs, portals, directories, e-commerce & SaaS",
    winner: "both",
  },
];

export default function DynamicVsStatic() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              STRATEGIC ARCHITECTURE GUIDE
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Static vs. Dynamic Website: Choosing the Right Fit
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Understand the architectural differences to select the most cost-effective and scalable platform for your business.
          </p>
        </div>

        {/* Structured Comparison Table Card */}
        <div
          data-aos="fade-up"
          className="rounded-3xl border border-slate-200/90 bg-[#F8FAFC] shadow-[0_4px_24px_rgba(3,58,105,0.05)] overflow-hidden mb-10"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#033a69] text-white">
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider w-1/4">
                    Key Feature
                  </th>
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider w-3/8 border-l border-white/10">
                    Static Website
                  </th>
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider w-3/8 bg-[#071D37] border-l border-[#00A8CC]/30 text-[#B0E0E9]">
                    Dynamic Website (Recommended for Growth)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-xs sm:text-sm bg-white">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-[#EEF8FC]/30 transition-colors duration-150"
                  >
                    {/* Feature Name */}
                    <td className="py-4 px-6 font-bold text-[#033a69] align-top bg-[#F8FAFC]">
                      {row.feature}
                    </td>

                    {/* Static Website Cell */}
                    <td className="py-4 px-6 text-[#5A6E85] align-top border-l border-slate-200/70">
                      {row.staticSite}
                    </td>

                    {/* Dynamic Website Cell (Highlighted) */}
                    <td className="py-4 px-6 text-[#033a69] font-medium align-top bg-[#EEF8FC]/40 border-l border-[#00A8CC]/30">
                      <div className="flex items-start gap-2">
                        <Check
                          size={15}
                          className="text-[#00A8CC] shrink-0 mt-0.5"
                          strokeWidth={2.5}
                        />
                        <span>{row.dynamicSite}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Advisory Banner */}
        <div
          data-aos="fade-up"
          className="p-6 rounded-2xl bg-[#EEF8FC] border border-[#00A8CC]/30 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#033a69] text-white flex items-center justify-center shrink-0">
              <HelpCircle size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#033a69]">
                Unsure which architecture fits your business budget?
              </h4>
              <p className="text-xs text-[#5A6E85]">
                Our senior software consultants can audit your requirements and provide a free architectural recommendation.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs font-semibold shrink-0 transition-colors shadow-xs"
          >
            <span>Request Architecture Audit</span>
            <FiArrowUpRight className="text-sm" />
          </Link>
        </div>

      </div>
    </section>
  );
}
