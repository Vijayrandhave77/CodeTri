"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  SlidersHorizontal,
  MailCheck,
  Search,
  Image as ImageIcon,
  UserCheck,
  Link2,
} from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const capabilities = [
  {
    title: "Secure Custom Admin Panel",
    desc: "A proprietary, password-protected web dashboard enabling you to add, edit, or delete pages, products, testimonials, and blog posts with zero technical knowledge.",
    icon: SlidersHorizontal,
  },
  {
    title: "Automated Lead Capture & Alerts",
    desc: "All visitor inquiries are securely stored in your central database while triggering immediate real-time notifications to your corporate email and WhatsApp.",
    icon: MailCheck,
  },
  {
    title: "Live Database Search & Multi-Filters",
    desc: "Lightning-fast server-side indexing allows your visitors to query thousands of products, articles, or listings with instant multi-facet filter criteria.",
    icon: Search,
  },
  {
    title: "Central Media Assets Manager",
    desc: "Upload banners, gallery photos, and corporate PDF brochures. Our backend automatically compresses and converts them into optimized WebP assets.",
    icon: ImageIcon,
  },
  {
    title: "Role-Based Team Permissions",
    desc: "Delegate responsibility safely. Grant custom access levels (Admin, Editor, Author, Viewer) to prevent accidental deletions and maintain strict audit trails.",
    icon: UserCheck,
  },
  {
    title: "Payment Gateway & API Integration",
    desc: "Seamless connectivity with Razorpay, Stripe, WhatsApp Business, Google Maps, SMS gateways, and custom third-party CRM APIs.",
    icon: Link2,
  },
];

export default function DynamicCapabilities() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              ADMIN DASHBOARD &amp; FUNCTIONALITY
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Comprehensive Capabilities Built for Modern Operations
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Every dynamic build comes fully loaded with enterprise-grade administration tools to streamline daily content and customer workflows.
          </p>
        </div>

        {/* 6 Clean Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-12">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="group p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A8CC] transition-all duration-300 shadow-[0_2px_12px_rgba(3,58,105,0.03)] hover:shadow-[0_16px_36px_rgba(3,58,105,0.08)] hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Icon Container in Brand Colors */}
                  <div className="w-12 h-12 rounded-xl bg-[#EEF8FC] text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-all duration-300 flex items-center justify-center mb-5 shadow-2xs">
                    <Icon size={22} className="group-hover:scale-105 transition-transform" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors duration-200 mb-2.5">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-[#5A6E85] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#033a69] transition-colors">
                  <span>Included in All Dynamic Plans</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00A8CC] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Call to Action */}
        <div data-aos="fade-up" className="text-center">
          <Link
            href="/quotation?service=Dynamic%20Website"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 shadow-xs hover:shadow group"
          >
            <span>See Admin Dashboard Demo</span>
            <FiArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
