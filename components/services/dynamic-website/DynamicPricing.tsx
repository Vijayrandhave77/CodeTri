"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

interface PricingTier {
  name: string;
  price: string;
  badge?: string;
  popular?: boolean;
  tagline: string;
  pages: string;
  domain: string;
  webSpace: string;
  features: string[];
}

const tiers: PricingTier[] = [
  {
    name: "Basic",
    price: "₹4,490",
    tagline: "Ideal for startups needing a self-editable digital presence.",
    pages: "5 Editable Pages",
    domain: "Billed Separately",
    webSpace: "300 MB Space",
    features: [
      "5 Custom Designed Pages",
      "Secure Admin CMS Panel",
      "Editable Text & Media Content",
      "1 Business Email Account",
      "Lead Inquiry / Contact Form",
      "Zoom Gallery & Blog Setup",
    ],
  },
  {
    name: "Business",
    price: "₹9,990",
    popular: true,
    badge: "Most Popular",
    tagline: "Best for growing service firms & active local businesses.",
    pages: "8 Editable Pages",
    domain: ".in Domain Included",
    webSpace: "500 MB Space",
    features: [
      "8 Custom Dynamic Pages",
      ".in Domain Name Included",
      "500 MB High-Speed Space",
      "2 Business Email Accounts",
      "100% Mobile & Tablet Friendly",
      "Editable Homepage Sliders",
      "WhatsApp & Inquiry Triggers",
    ],
  },
  {
    name: "Professional",
    price: "₹19,990",
    badge: "Best Value",
    tagline: "Comprehensive solution for corporate businesses & portals.",
    pages: "12 Editable Pages",
    domain: ".com / .net / .in Included",
    webSpace: "700 MB Space",
    features: [
      "12 Custom Dynamic Pages",
      ".com / .net Domain Included",
      "700 MB Cloud Web Space",
      "3 Business Email Accounts",
      "Google Maps & Social Integration",
      "Blog Page with Comment System",
      "Multiple User Role Creation",
      "2 Contact & Inquiry Forms",
    ],
  },
  {
    name: "Creative",
    price: "₹39,990",
    badge: "Advanced Motion",
    tagline: "High-end visual showcase with mobile app companion.",
    pages: "15 Editable Pages",
    domain: ".com / .net / .in Included",
    webSpace: "1 GB Cloud Space",
    features: [
      "15 Custom Dynamic Pages",
      "Free Android App Included",
      "1 GB Cloud Web Space",
      "5 Business Email Accounts",
      "Parallax & Advanced Motion",
      "Multi-User Admin Delegation",
      "Comprehensive WhatsApp Setup",
      "Priority Technical Support",
    ],
  },
  {
    name: "Extra Creative",
    price: "₹79,990+",
    tagline: "Enterprise-grade bespoke software & application portal.",
    pages: "Unlimited Pages",
    domain: "Multi-Domain Ready",
    webSpace: "2 GB+ Cloud Space",
    features: [
      "Unlimited Dynamic Pages",
      "Free Android App Companion",
      "2 GB+ High-Performance Space",
      "7 Business Email Accounts",
      "Live Chat & Automated SSL",
      "Complete On-Page SEO Setup",
      "Multiple Advanced Forms & APIs",
      "Dedicated Full-Stack SLA",
    ],
  },
];

const featureComparison = [
  { name: "Pages Included", values: ["5", "8", "12", "15", "Unlimited"] },
  { name: "Secure Admin Panel", values: ["✔", "✔", "✔", "✔", "✔"] },
  { name: "Editable Content", values: ["✔", "✔", "✔", "✔", "✔"] },
  { name: "Domain Name", values: ["—", ".in", ".com/.net/.in", ".com/.net/.in", ".com/.net/.in"] },
  { name: "Cloud Web Space", values: ["300 MB", "500 MB", "700 MB", "1 GB", "2 GB+"] },
  { name: "Business Email IDs", values: ["1", "2", "3", "5", "7"] },
  { name: "Inquiry Forms", values: ["1", "1", "2", "2", "Multiple"] },
  { name: "WhatsApp Integration", values: ["—", "✔", "✔", "✔", "✔"] },
  { name: "Google Map Setup", values: ["—", "—", "✔", "✔", "✔"] },
  { name: "Blog with Comments", values: ["Basic", "Basic", "✔", "✔", "✔"] },
  { name: "Multi-User Roles", values: ["—", "—", "✔", "✔", "✔"] },
  { name: "Free Android App", values: ["—", "—", "—", "✔", "✔"] },
  { name: "Live Chat Integration", values: ["—", "—", "—", "—", "✔"] },
  { name: "Automated SSL Certificate", values: ["—", "—", "—", "—", "✔"] },
  { name: "Technical Support", values: ["Standard", "Standard", "Priority", "Priority", "24/7 Dedicated"] },
];

export default function DynamicPricing() {
  const [showComparison, setShowComparison] = useState(false);

  return (
    <section id="dynamic-pricing" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              TRANSPARENT PACKAGES
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Affordable Dynamic Website Development Packages
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Scalable, approved pricing tailored to your organization. Every package includes a full-featured admin CMS panel.
          </p>
        </div>

        {/* 5 Pricing Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 items-stretch mb-10">
          {tiers.map((tier, idx) => {
            const isPopular = tier.popular;
            const quoteUrl = `/quotation?service=Dynamic%20Website&package=${encodeURIComponent(
              tier.name
            )}&price=${encodeURIComponent(tier.price)}`;

            return (
              <div
                key={tier.name}
                data-aos="fade-up"
                data-aos-delay={idx * 50}
                className={`relative rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 ${
                  isPopular
                    ? "bg-[#033a69] text-white shadow-xl shadow-[#033a69]/15 border-2 border-[#00A8CC] lg:-translate-y-1.5"
                    : "bg-white text-slate-800 border border-slate-200/90 hover:border-[#00A8CC] hover:shadow-md"
                }`}
              >
                {/* Popular / Best Value Badge */}
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1 ${
                        isPopular
                          ? "bg-[#00A8CC] text-white"
                          : "bg-[#EEF8FC] text-[#033a69] border border-[#00A8CC]/30"
                      }`}
                    >
                      <Sparkles size={9} />
                      <span>{tier.badge}</span>
                    </span>
                  </div>
                )}

                <div>
                  {/* Tier Title */}
                  <h3
                    className={`text-base font-bold mb-1 ${
                      isPopular ? "text-white" : "text-[#033a69]"
                    }`}
                  >
                    {tier.name}
                  </h3>

                  {/* Price */}
                  <div className="my-2.5">
                    <span
                      className={`text-2xl font-extrabold ${
                        isPopular ? "text-[#B0E0E9]" : "text-[#033a69]"
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span
                      className={`text-[11px] ml-1 ${
                        isPopular ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      one-time
                    </span>
                  </div>

                  {/* Tagline */}
                  <p
                    className={`text-xs leading-relaxed mb-4 ${
                      isPopular ? "text-slate-200" : "text-[#5A6E85]"
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  {/* Highlights Strip */}
                  <div
                    className={`py-2 px-3 rounded-lg mb-4 text-[11px] font-semibold space-y-1 ${
                      isPopular
                        ? "bg-white/10 text-slate-200"
                        : "bg-[#F3F7FA] text-[#033a69]"
                    }`}
                  >
                    <div className="truncate">• {tier.pages}</div>
                    <div className="truncate">• {tier.domain}</div>
                    <div className="truncate">• {tier.webSpace}</div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2 mb-6">
                    {tier.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs">
                        <Check
                          size={13}
                          className={`shrink-0 mt-0.5 ${
                            isPopular ? "text-[#B0E0E9]" : "text-[#00A8CC]"
                          }`}
                          strokeWidth={2.5}
                        />
                        <span
                          className={`leading-snug ${
                            isPopular ? "text-slate-200" : "text-slate-600"
                          }`}
                        >
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Action CTA */}
                <div className="pt-4 border-t border-slate-200/50">
                  <Link
                    href={quoteUrl}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 shadow-xs ${
                      isPopular
                        ? "bg-[#00A8CC] hover:bg-[#0297b8] text-white hover:shadow-md"
                        : "bg-[#033a69] hover:bg-[#00A8CC] text-white"
                    }`}
                  >
                    <span>Get Started</span>
                    <FiArrowUpRight className="text-sm" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Collapsible Feature Comparison Button */}
        <div data-aos="fade-up" className="text-center mb-6">
          <button
            type="button"
            onClick={() => setShowComparison(!showComparison)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-[#033a69] shadow-2xs hover:border-[#00A8CC] transition-all cursor-pointer"
          >
            <span>{showComparison ? "Hide Detailed Comparison Table" : "Compare All Package Inclusions & Specs"}</span>
            {showComparison ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {/* Comparison Table (Shown on Toggle) */}
        {showComparison && (
          <div
            data-aos="fade-up"
            className="rounded-2xl border border-slate-200 bg-white shadow-md overflow-hidden mb-8"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-center border-collapse">
                <thead>
                  <tr className="bg-[#033a69] text-white">
                    <th className="py-3 px-4 text-left font-bold uppercase tracking-wider w-1/4">
                      Technical Capability
                    </th>
                    {tiers.map((t) => (
                      <th key={t.name} className="py-3 px-3 font-bold uppercase tracking-wider">
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {featureComparison.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-3 px-4 text-left font-semibold text-[#033a69] bg-[#F8FAFC]">
                        {row.name}
                      </td>
                      {row.values.map((v, vIdx) => (
                        <td
                          key={vIdx}
                          className={`py-3 px-3 ${
                            v === "✔" ? "text-emerald-600 font-bold text-sm" : ""
                          }`}
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
