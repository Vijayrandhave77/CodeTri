"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Database,
  LayoutGrid,
  ShoppingBag,
  Users,
  Building,
  Check,
  ArrowRight,
} from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const solutions = [
  {
    id: "custom-cms",
    title: "Custom CMS & Editorial Portals",
    category: "Content Management Systems",
    summary:
      "Take full control over your website with custom-built CMS architectures. Publish articles, update services, manage galleries, and edit banners without writing a single line of code.",
    icon: LayoutGrid,
    capabilities: [
      "No-Code Visual Content Editor",
      "Draft & Publish Workflows",
      "Media Asset Optimization Library",
      "SEO Metadata Management Inside Admin",
    ],
    tech: "Next.js • Node.js • Headless CMS",
    quoteUrl: "/quotation?service=Dynamic%20Website&package=Business",
  },
  {
    id: "database-apps",
    title: "Database-Driven Web Applications",
    category: "Operational Systems",
    summary:
      "Enterprise software interfaces that handle high-volume data transactions, structured catalog searches, dynamic filters, real-time analytics, and customer inquiry management.",
    icon: Database,
    capabilities: [
      "Relational & NoSQL Schema Modeling",
      "Sub-50ms Indexed Query Execution",
      "Automated Daily Backup Pipelines",
      "Audit Logs & Data Export (CSV/PDF)",
    ],
    tech: "PostgreSQL • MongoDB • Express",
    quoteUrl: "/quotation?service=Dynamic%20Website&package=Professional",
  },
  {
    id: "ecommerce-storefronts",
    title: "E-Commerce & Product Storefronts",
    category: "Commercial Commerce",
    summary:
      "High-converting digital storefronts engineered with multi-tier product catalogs, live inventory tracking, secure payment gateways (Razorpay, Stripe), and automated customer notifications.",
    icon: ShoppingBag,
    capabilities: [
      "Instant Cart & Checkout Funnels",
      "Payment Gateway & Invoice Automation",
      "SKU Stock & Order Management",
      "Discount Engine & Customer Portals",
    ],
    tech: "WooCommerce • React • Payment APIs",
    quoteUrl: "/quotation?service=Dynamic%20Website&package=Creative",
  },
  {
    id: "membership-portals",
    title: "SaaS & Membership Portals",
    category: "User Authentication & Access",
    summary:
      "Secure web portals featuring user sign-up, JWT token authentication, subscription management, protected member dashboards, and role-based permissions.",
    icon: Users,
    capabilities: [
      "Multi-Role Access Control (Admin/User)",
      "Encrypted Passwords & 2FA Support",
      "Custom Client Dashboard Panels",
      "Email Verification & Password Recovery",
    ],
    tech: "NextAuth • JWT • Cloud Security",
    quoteUrl: "/quotation?service=Dynamic%20Website&package=Professional",
  },
  {
    id: "corporate-intranets",
    title: "Enterprise Corporate Platforms",
    category: "Institutional Workflows",
    summary:
      "Multi-department institutional web platforms built for large organizations requiring departmental separation, vendor onboarding, document distribution, and compliance adherence.",
    icon: Building,
    capabilities: [
      "Multi-Departmental CMS Segmentation",
      "Vendor & Partner Application Portals",
      "Compliance & Document Vaults",
      "Centralized SLA Monitoring Systems",
    ],
    tech: "Full-Stack Microservices",
    quoteUrl: "/quotation?service=Dynamic%20Website&package=Custom",
  },
];

export default function DynamicSolutions() {
  return (
    <section
      id="dynamic-solutions"
      className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              APPLICATION TYPES &amp; ARCHITECTURES
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Dynamic Website Solutions for Scalable Businesses
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Whether you need a flexible content CMS or a mission-critical web application, we engineer tailored architectures to meet your exact technical specifications.
          </p>
        </div>

        {/* 5 Distinct Enterprise Solution Cards in 3 + 2 Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8">
          {solutions.slice(0, 3).map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="group rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-[#00A8CC] p-6 sm:p-7 shadow-[0_2px_12px_rgba(3,58,105,0.03)] hover:shadow-[0_16px_36px_rgba(3,58,105,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Pill & Icon Row */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[11px] font-bold text-[#00A8CC] uppercase tracking-wider">
                      {item.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-colors duration-200 flex items-center justify-center shrink-0 shadow-2xs">
                      <Icon size={18} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors duration-200 mb-2.5">
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-[#5A6E85] leading-relaxed mb-6 font-normal">
                    {item.summary}
                  </p>

                  {/* Capabilities List */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-slate-200/70">
                    <span className="text-[10px] font-bold text-[#033a69] uppercase tracking-wider block mb-1">
                      Key Engineering Features:
                    </span>
                    {item.capabilities.map((cap, cIdx) => (
                      <div key={cIdx} className="flex items-center gap-2 text-xs text-[#033a69]">
                        <Check size={13} className="text-[#00A8CC] shrink-0" strokeWidth={2.5} />
                        <span className="text-[12px]">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Badge & Quote Link */}
                <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-medium text-slate-500">
                    {item.tech}
                  </span>
                  <Link
                    href={item.quoteUrl}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors"
                  >
                    <span>Get Quote</span>
                    <FiArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Row: 2 Enterprise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 sm:gap-8">
          {solutions.slice(3, 5).map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(idx + 3) * 70}
                className="group rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-[#00A8CC] p-6 sm:p-7 shadow-[0_2px_12px_rgba(3,58,105,0.03)] hover:shadow-[0_16px_36px_rgba(3,58,105,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Pill & Icon Row */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[11px] font-bold text-[#00A8CC] uppercase tracking-wider">
                      {item.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-colors duration-200 flex items-center justify-center shrink-0 shadow-2xs">
                      <Icon size={18} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors duration-200 mb-2.5">
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-[#5A6E85] leading-relaxed mb-6 font-normal">
                    {item.summary}
                  </p>

                  {/* Capabilities List */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-slate-200/70">
                    <span className="text-[10px] font-bold text-[#033a69] uppercase tracking-wider block mb-1">
                      Key Engineering Features:
                    </span>
                    {item.capabilities.map((cap, cIdx) => (
                      <div key={cIdx} className="flex items-center gap-2 text-xs text-[#033a69]">
                        <Check size={13} className="text-[#00A8CC] shrink-0" strokeWidth={2.5} />
                        <span className="text-[12px]">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Badge & Quote Link */}
                <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-medium text-slate-500">
                    {item.tech}
                  </span>
                  <Link
                    href={item.quoteUrl}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors"
                  >
                    <span>Get Quote</span>
                    <FiArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
