"use client";
import React from "react";
import Link from "next/link";
import {
  HeartPulse,
  ShoppingBag,
  Building2,
  BadgeDollarSign,
  GraduationCap,
  UtensilsCrossed,
  Truck,
  Layers,
  ArrowRight
} from "lucide-react";

const industries = [
  {
    icon: <HeartPulse className="w-7 h-7 text-[#1AA1BF]" />,
    title: "Healthcare & Life Sciences",
    desc: "HIPAA-compliant portals, doctor appointment scheduling, telemedicine apps, and secure electronic health record systems.",
    tags: ["Telehealth", "Patient Portals", "EHR/EMR"],
  },
  {
    icon: <ShoppingBag className="w-7 h-7 text-[#1AA1BF]" />,
    title: "E-Commerce & Retail",
    desc: "Custom high-conversion online stores, multi-vendor marketplaces, seamless checkout flows, and automated inventory sync.",
    tags: ["D2C Stores", "Marketplaces", "Payment Gateways"],
  },
  {
    icon: <Building2 className="w-7 h-7 text-[#1AA1BF]" />,
    title: "Real Estate & Construction",
    desc: "Property listing directories, interactive virtual tours, automated lead pipelines, and broker CRM integrations.",
    tags: ["Property Listings", "Virtual Tours", "Lead Gen CRM"],
  },
  {
    icon: <BadgeDollarSign className="w-7 h-7 text-[#1AA1BF]" />,
    title: "FinTech & Banking",
    desc: "Bank-grade security architectures, digital payment gateways, investment dashboards, and financial analytics.",
    tags: ["Secure Payments", "FinTech Dashboards", "Compliance"],
  },
  {
    icon: <GraduationCap className="w-7 h-7 text-[#1AA1BF]" />,
    title: "Education & E-Learning",
    desc: "Engaging Learning Management Systems (LMS), online classroom platforms, automated grading, and live video lectures.",
    tags: ["LMS Platforms", "Live Classes", "Student Portals"],
  },
  {
    icon: <UtensilsCrossed className="w-7 h-7 text-[#1AA1BF]" />,
    title: "Food & Hospitality",
    desc: "Online ordering platforms, table reservation systems, cloud kitchen integrations, and digital loyalty rewards.",
    tags: ["Online Ordering", "Table Bookings", "Hotel Portals"],
  },
  {
    icon: <Truck className="w-7 h-7 text-[#1AA1BF]" />,
    title: "Logistics & Supply Chain",
    desc: "Real-time shipment tracking, fleet management dashboards, automated order routing, and warehouse portals.",
    tags: ["Fleet Tracking", "Order Dispatch", "Route Systems"],
  },
  {
    icon: <Layers className="w-7 h-7 text-[#1AA1BF]" />,
    title: "SaaS & Modern Startups",
    desc: "Rapid MVP prototyping, multi-tenant cloud architectures, subscription billing (Stripe), and conversion-optimized websites.",
    tags: ["MVP Launches", "SaaS Dashboards", "Stripe Billing"],
  },
];

export default function IndustriesWeServe() {
  return (
    <section className="relative w-full py-16 md:py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden border-b border-slate-100">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#1AA1BF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs md:text-sm font-bold tracking-[0.18em] uppercase text-[#1AA1BF] mb-2 block">
            — DOMAIN EXPERTISE —
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Custom Software Solutions For <span className="text-[#064268]">Every Industry</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Every sector has unique challenges and compliance requirements. We craft domain-tailored digital architectures engineered to maximize operational efficiency and revenue.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {industries.map((item, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.02)] hover:border-[#1AA1BF]/60 hover:shadow-[0_12px_28px_rgba(26,161,191,0.12)] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-13 h-13 p-3 rounded-xl bg-[#1AA1BF]/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#1AA1BF]/20 transition-all duration-300 w-fit">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2.5 group-hover:text-[#064268] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  {item.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-[#064268] to-[#0A2540] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h4 className="text-xl sm:text-2xl font-bold mb-1">
              Don't See Your Industry Listed?
            </h4>
            <p className="text-sm text-cyan-100">
              We specialize in custom cross-domain software architectures tailored to any specific business logic.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-[#1AA1BF] hover:bg-[#148A9F] text-white shadow-md transition-all duration-200 shrink-0"
          >
            Discuss Your Custom Project
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}
