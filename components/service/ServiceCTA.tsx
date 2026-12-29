"use client";

import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiMail, FiPhoneCall } from "react-icons/fi";

export default function ServiceCTA() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-28 bg-[#033a69] text-white overflow-hidden selection:bg-[#00A8CC]/30 selection:text-white">
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-[#00A8CC]/20 via-[#b0e0e9]/15 to-[#00A8CC]/20 blur-3xl rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 -right-24 w-72 h-72 bg-[#b0e0e9]/10 rounded-full blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center" data-aos="fade-up">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-[#b0e0e9]">
          <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-pulse" />
          <span>START YOUR DIGITAL JOURNEY</span>
        </div>

        {/* Heading from Prompt */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.14] mb-6 max-w-4xl mx-auto">
          Have an Idea? Let&apos;s Build{" "}
          <span className="text-[#b0e0e9] relative inline-block">
            Something Great Together.
          </span>
        </h2>

        {/* Description from Prompt */}
        <p className="text-slate-200/90 text-base sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
          Let&apos;s turn your vision into a powerful digital solution that helps your business grow.
        </p>

        {/* Primary CTA Button from Prompt */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 px-9 py-4.5 bg-[#00A8CC] hover:bg-[#0297b8] text-white text-base font-bold rounded-full transition-all duration-200 shadow-[0_10px_30px_rgba(0,168,204,0.3)] hover:shadow-[0_16px_40px_rgba(0,168,204,0.4)] group w-full sm:w-auto hover:-translate-y-0.5"
          >
            <span>Let&apos;s Discuss Your Project</span>
            <FiArrowUpRight className="text-xl transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <a
            href="mailto:contact@kodetri.com"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-base font-semibold rounded-full transition-all duration-200 w-full sm:w-auto"
          >
            <FiMail className="text-[#b0e0e9]" />
            <span>contact@kodetri.com</span>
          </a>
        </div>

        {/* Reassurance Indicators */}
        <div className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center gap-2">
            <FiCheckCircle className="text-[#b0e0e9]" size={16} />
            <span>24-Hour Response Time</span>
          </div>
          <div className="flex items-center gap-2">
            <FiCheckCircle className="text-[#b0e0e9]" size={16} />
            <span>Strict NDA Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <FiCheckCircle className="text-[#b0e0e9]" size={16} />
            <span>Free Technical Discovery Call</span>
          </div>
        </div>
      </div>
    </section>
  );
}
