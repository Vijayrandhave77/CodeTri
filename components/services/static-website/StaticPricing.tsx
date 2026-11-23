"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Minus, Sparkles } from "lucide-react";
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
    price: "₹2,990",
    tagline: "For startups & founders starting their online presence.",
    pages: "5 Pages",
    domain: "Billed Separately",
    webSpace: "100 MB Space",
    features: [
      "5 Custom Designed Pages",
      "1 Business Email Account",
      "1 Inquiry / Contact Form",
      "Standard Fast Delivery",
    ],
  },
  {
    name: "Business",
    price: "₹6,990",
    popular: true,
    badge: "Most Popular",
    tagline: "Best for service businesses & growing local brands.",
    pages: "7 Pages",
    domain: ".in Domain Included",
    webSpace: "1 GB Space",
    features: [
      "7 Custom Designed Pages",
      ".in Domain Name Included",
      "1 GB High-Speed Web Space",
      "Mobile & Tablet Friendly",
      "Basic On-Page SEO Setup",
    ],
  },
  {
    name: "Professional",
    price: "₹14,990",
    badge: "Best Value",
    tagline: "Comprehensive solution for corporate businesses.",
    pages: "15 Pages",
    domain: ".com / .in / .net",
    webSpace: "5 GB Space",
    features: [
      "15 Custom Designed Pages",
      ".com / .in Domain Included",
      "WhatsApp & Google Maps Setup",
      "2 Business Email Accounts",
      "Social Media Integration",
    ],
  },
  {
    name: "Creative",
    price: "₹29,990",
    badge: "Advanced Motion",
    tagline: "High-end visual showcase with custom animations.",
    pages: "15 Pages",
    domain: ".com / .in / .org",
    webSpace: "Unlimited Space",
    features: [
      "15 Animated Web Pages",
      ".com / .org Domain Included",
      "Live Chat & WhatsApp Widget",
      "5 Business Email Accounts",
      "Custom Micro-Interactions",
    ],
  },
  {
    name: "Custom Package",
    price: "₹59,990+",
    tagline: "Bespoke engineering for enterprise requirements.",
    pages: "Unlimited Pages",
    domain: "Global Multi-Domain",
    webSpace: "Enterprise CDN",
    features: [
      "Unlimited Bespoke Pages",
      "Tailored Figma Design System",
      "Multi-Language Architecture",
      "Dedicated Senior Architect",
    ],
  },
];

const comparisonRows = [
  { feature: "Starting Price", basic: "₹2,990", business: "₹6,990", professional: "₹14,990", creative: "₹29,990", custom: "₹59,990+" },
  { feature: "Number of Pages", basic: "5", business: "7", professional: "15", creative: "15", custom: "Unlimited" },
  { feature: "Domain Name", basic: "—", business: ".in", professional: ".com / .in / .net", creative: ".com / .in / .org", custom: "Multi-Domain" },
  { feature: "Web Space Storage", basic: "100 MB", business: "1 GB", professional: "5 GB", creative: "Unlimited", custom: "Enterprise CDN" },
  { feature: "Business Emails", basic: "1", business: "1", professional: "2", creative: "5", custom: "Dedicated" },
  { feature: "Mobile Friendly", basic: "—", business: true, professional: true, creative: true, custom: true },
  { feature: "Social Media & Maps", basic: "—", business: "—", professional: true, creative: true, custom: true },
  { feature: "WhatsApp Integration", basic: "—", business: "—", professional: true, creative: true, custom: true },
  { feature: "Live Chat Widget", basic: "—", business: "—", professional: "—", creative: true, custom: true },
  { feature: "Free SSL (HTTPS)", basic: true, business: true, professional: true, creative: true, custom: true },
];

export default function StaticPricing() {
  const [showTable, setShowTable] = useState(false);

  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              TRANSPARENT PRICING
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Affordable Static Website Packages
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Transparent pricing with approved inclusions. Need extra pages? Add them for ₹500/page.
          </p>
        </div>

        {/* 5 Pricing Cards (Clean, Breathable, Trimmed Text) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 items-stretch mb-10">
          {tiers.map((tier, idx) => {
            const isPopular = tier.popular;
            const quoteUrl = `/quotation?service=Static%20Website&package=${encodeURIComponent(tier.name)}&price=${encodeURIComponent(tier.price)}`;

            return (
              <div
                key={tier.name}
                data-aos="fade-up"
                data-aos-delay={idx * 50}
                className={`relative rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 ${
                  isPopular
                    ? "bg-[#033a69] text-white shadow-xl shadow-[#033a69]/15 border-2 border-[#00A8CC] lg:-translate-y-1.5"
                    : "bg-[#F8FAFC] text-slate-800 border border-slate-200/80 hover:bg-white hover:border-[#00A8CC]/50 hover:shadow-md"
                }`}
              >
                {/* Badge Tag */}
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1 ${
                        isPopular
                          ? "bg-[#00A8CC] text-white"
                          : "bg-white text-[#033a69] border border-slate-200"
                      }`}
                    >
                      <Sparkles size={9} />
                      <span>{tier.badge}</span>
                    </span>
                  </div>
                )}

                <div>
                  {/* Tier Title */}
                  <h3 className={`text-base font-bold mb-1 ${isPopular ? "text-white" : "text-[#033a69]"}`}>
                    {tier.name}
                  </h3>

                  {/* Price */}
                  <div className="my-2.5">
                    <span className={`text-2xl font-extrabold ${isPopular ? "text-[#B0E0E9]" : "text-[#033a69]"}`}>
                      {tier.price}
                    </span>
                    <span className={`text-[10px] block mt-0.5 ${isPopular ? "text-slate-300" : "text-slate-500"}`}>
                      One-time fee
                    </span>
                  </div>

                  {/* Tagline */}
                  <p className={`text-[11px] leading-relaxed mb-4 ${isPopular ? "text-slate-300" : "text-slate-600"}`}>
                    {tier.tagline}
                  </p>

                  {/* Quick Specs Pill */}
                  <div className={`p-2.5 rounded-xl mb-4 text-[11px] space-y-1 ${isPopular ? "bg-white/10" : "bg-white border border-slate-200/70"}`}>
                    <div className="flex justify-between">
                      <span className={isPopular ? "text-slate-300" : "text-slate-500"}>Pages:</span>
                      <strong className={isPopular ? "text-white" : "text-[#033a69]"}>{tier.pages}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className={isPopular ? "text-slate-300" : "text-slate-500"}>Domain:</span>
                      <strong className={isPopular ? "text-[#B0E0E9]" : "text-[#00A8CC]"}>{tier.domain}</strong>
                    </div>
                  </div>

                  {/* 4 Feature Bullets */}
                  <div className="space-y-1.5 mb-6">
                    {tier.features.map((f, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-1.5 text-[11px]">
                        <Check size={12} className={`shrink-0 mt-0.5 ${isPopular ? "text-[#00A8CC]" : "text-emerald-500"}`} strokeWidth={2.5} />
                        <span className={isPopular ? "text-slate-200" : "text-slate-700"}>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-3 border-t border-slate-200/40">
                  <Link
                    href={quoteUrl}
                    className={`inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                      isPopular
                        ? "bg-[#00A8CC] hover:bg-[#0297b8] text-white"
                        : "bg-[#033a69] hover:bg-[#071D37] text-white"
                    }`}
                  >
                    <span>Get Started</span>
                    <FiArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Accordion Toggle (Keeps Page Light) */}
        <div data-aos="fade-up" className="text-center">
          <button
            type="button"
            onClick={() => setShowTable(!showTable)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F8FAFC] hover:bg-[#EEF8FC] border border-slate-200 text-xs font-bold text-[#033a69] transition-colors cursor-pointer"
          >
            <span>{showTable ? "Hide Feature Comparison Table" : "Compare All Package Features Side-by-Side"}</span>
          </button>
        </div>

        {/* Collapsible Comparison Table */}
        {showTable && (
          <div data-aos="fade-up" className="mt-8 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-center border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[#033a69] border-b border-slate-200 font-bold uppercase text-[11px]">
                    <th className="px-5 py-3 text-left">Feature</th>
                    <th className="px-3 py-3">Basic</th>
                    <th className="px-3 py-3 bg-[#EEF8FC] text-[#033a69]">Business</th>
                    <th className="px-3 py-3">Professional</th>
                    <th className="px-3 py-3">Creative</th>
                    <th className="px-3 py-3">Custom</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {comparisonRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-2.5 text-left font-semibold text-[#033a69]">
                        {row.feature}
                      </td>

                      <td className="px-3 py-2.5">
                        {typeof row.basic === "boolean" ? (
                          row.basic ? <Check size={14} className="text-emerald-500 mx-auto" /> : <Minus size={12} className="text-slate-300 mx-auto" />
                        ) : (
                          <span>{row.basic}</span>
                        )}
                      </td>

                      <td className="px-3 py-2.5 bg-[#EEF8FC]/40 font-bold text-[#033a69]">
                        {typeof row.business === "boolean" ? (
                          row.business ? <Check size={14} className="text-emerald-500 mx-auto" /> : <Minus size={12} className="text-slate-300 mx-auto" />
                        ) : (
                          <span>{row.business}</span>
                        )}
                      </td>

                      <td className="px-3 py-2.5">
                        {typeof row.professional === "boolean" ? (
                          row.professional ? <Check size={14} className="text-emerald-500 mx-auto" /> : <Minus size={12} className="text-slate-300 mx-auto" />
                        ) : (
                          <span>{row.professional}</span>
                        )}
                      </td>

                      <td className="px-3 py-2.5">
                        {typeof row.creative === "boolean" ? (
                          row.creative ? <Check size={14} className="text-emerald-500 mx-auto" /> : <Minus size={12} className="text-slate-300 mx-auto" />
                        ) : (
                          <span>{row.creative}</span>
                        )}
                      </td>

                      <td className="px-3 py-2.5 font-semibold text-[#033a69]">
                        {typeof row.custom === "boolean" ? (
                          row.custom ? <Check size={14} className="text-emerald-500 mx-auto" /> : <Minus size={12} className="text-slate-300 mx-auto" />
                        ) : (
                          <span>{row.custom}</span>
                        )}
                      </td>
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
