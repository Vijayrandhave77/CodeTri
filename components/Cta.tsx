"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { Mail, Phone, MessageSquare, Clock } from "lucide-react";

export default function Cta() {
  return (
    <section className="py-14 md:py-20 bg-white px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="group relative rounded-3xl bg-gradient-to-br from-[#0B2545] via-[#091F3B] to-[#051325] text-white p-7 md:p-12 lg:p-14 overflow-hidden shadow-xl border border-white/10 hover:border-[#00A8CC]/40 transition-all duration-500">
          {/* Subtle Ambient Brand Cyan Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00A8CC]/15 group-hover:bg-[#00A8CC]/25 rounded-full blur-3xl transition-all duration-700 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#00A8CC]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Heading & Content */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-[2px] bg-[#00A8CC] inline-block" />
                <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
                  READY TO BUILD?
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-white leading-tight mb-3.5 tracking-tight">
                Have a project in mind? <br className="hidden sm:block" />
                <span className="text-[#00A8CC]">Let’s make it happen.</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
                Share your requirements with us. Our engineering leads will review your project and get back to you within 24 hours with an honest assessment and clear roadmap.
              </p>

              {/* Quick Trust Points */}
              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300 pt-3 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <Clock size={15} className="text-[#00A8CC]" />
                  <span>24-Hour Response Guaranteed</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare size={15} className="text-[#00A8CC]" />
                  <span>Free Technical Consultation</span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Actions & Direct Contacts */}
            <div className="lg:col-span-5 flex flex-col gap-3.5 bg-white/5 p-6 md:p-7 rounded-3xl border border-white/10 backdrop-blur-md">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#00A8CC] hover:bg-[#0092b2] text-white font-bold rounded-full transition-all duration-200 shadow-md hover:shadow-lg text-center text-sm group/btn"
              >
                <span>Send a Message</span>
                <FiArrowUpRight className="text-base transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>

              <Link
                href="/portfolio"
                className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/15 hover:border-white/30 transition-all duration-200 text-center text-sm"
              >
                View Our Recent Work
              </Link>

              {/* Direct Reach */}
              <div className="pt-3.5 border-t border-white/10 flex flex-col gap-2 text-xs text-slate-300">
                <a
                  href="mailto:kodetritechnologies@gmail.com"
                  className="flex items-center gap-2 hover:text-[#00A8CC] transition-colors"
                >
                  <Mail size={14} className="text-[#00A8CC]" />
                  <span>kodetritechnologies@gmail.com</span>
                </a>
                <a
                  href="tel:+918817854361"
                  className="flex items-center gap-2 hover:text-[#00A8CC] transition-colors"
                >
                  <Phone size={14} className="text-[#00A8CC]" />
                  <span>+91 88178 54361 (Indore, MP)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
