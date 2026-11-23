"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FiArrowUpRight, FiCheckCircle, FiPlus } from "react-icons/fi";

const staticFaqs = [
  {
    ques: "What is a static website?",
    ans: "A static website is built with fixed HTML5, modern CSS, and JavaScript. Because it doesn't query a database on every visitor request, it loads instantly, stays completely secure, and costs very little to host.",
  },
  {
    ques: "How much does static website development cost?",
    ans: "Our approved packages start at ₹2,990 for a 5-page Basic site, ₹6,990 for a 7-page Business plan with a .in domain, and ₹14,990 for a full 15-page Professional package with WhatsApp and Google Maps. Extra pages are just ₹500/page.",
  },
  {
    ques: "How long does it take to develop a static website?",
    ans: "Standard static websites typically take 3 to 7 business days. We provide staging links throughout development so you can review and approve design milestones in real-time.",
  },
  {
    ques: "Is a static website SEO-friendly?",
    ans: "Yes. Static HTML allows search engine crawlers to index content instantly with zero client-side delay. Sub-second load speeds and 100/100 Core Web Vitals directly improve organic search rankings.",
  },
  {
    ques: "Can I update my static website later?",
    ans: "Yes. Content, photo updates, and new pages can easily be added anytime through our maintenance plans, or we can connect a lightweight Git-based headless CMS if you prefer editing text yourself.",
  },
  {
    ques: "Do you provide domain and hosting?",
    ans: "Yes. Our Business, Professional, and Creative packages include registered domain names (.in, .com, .net) and fast Edge CDN web hosting with automated SSL encryption.",
  },
  {
    ques: "Do you provide website maintenance?",
    ans: "Yes. Kodetri offers dedicated maintenance agreements covering ongoing text updates, banner refreshes, security checks, and annual domain renewals.",
  },
];

export default function StaticFaqCta() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* FAQ Accordion Section (Matching Service Page Design) */}
      <section className="relative py-20 sm:py-24 lg:py-28 bg-[#F8FAFC] overflow-hidden border-t border-slate-200/80">
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Heading, Subtitle & Support Card */}
            <div className="lg:col-span-5 flex flex-col items-start" data-aos="fade-right">
              {/* Eyebrow */}
              <div className="flex items-center gap-2 mb-3">
                <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
                <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                  FREQUENTLY ASKED QUESTIONS
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#033a69] tracking-tight leading-[1.18] mb-5">
                Clear Answers to Your{" "}
                <span className="text-[#00A8CC]">Static Web Questions.</span>
              </h2>

              {/* Subtitle */}
              <p className="text-[#5A6E85] text-base leading-relaxed mb-8 font-normal">
                Everything you need to know about our static website packages, technical specs, and turnaround times.
              </p>

              {/* Direct Support Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs w-full">
                <h4 className="text-base font-bold text-[#033a69] mb-1">
                  Have a different question?
                </h4>
                <p className="text-xs text-[#5A6E85] mb-4">
                  Our technical architects are happy to review your project scope directly.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#033a69] hover:bg-[#071D37] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-2xs group"
                >
                  <span>Ask Our Team Directly</span>
                  <FiArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Service-Style Card Accordion */}
            <div className="lg:col-span-7 w-full" data-aos="fade-left">
              <div className="space-y-4">
                {staticFaqs.map((faq, idx) => {
                  const isOpen = openIndex === idx;

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl transition-all duration-300 border ${
                        isOpen
                          ? "bg-white border-[#00A8CC]/40 shadow-[0_8px_25px_rgba(3,58,105,0.06)]"
                          : "bg-white/80 hover:bg-white border-slate-200"
                      } p-5 sm:p-6`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between text-left group cursor-pointer focus:outline-none gap-4"
                        aria-expanded={isOpen}
                      >
                        <span className="text-base sm:text-lg font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors leading-snug">
                          {faq.ques}
                        </span>
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen
                              ? "bg-[#033a69] text-white rotate-45"
                              : "bg-[#EEF8FC] text-[#00A8CC] rotate-0 group-hover:bg-[#00A8CC] group-hover:text-white"
                          }`}
                        >
                          <FiPlus size={18} />
                        </span>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-slate-100"
                            : "grid-rows-[0fr] opacity-0 mt-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-sm sm:text-[14.5px] text-[#5A6E85] leading-relaxed">
                            {faq.ans}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-[#033a69] text-white overflow-hidden selection:bg-[#00A8CC]/30 selection:text-white">
        {/* Subtle background glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#00A8CC]/20 via-[#B0E0E9]/15 to-[#00A8CC]/20 blur-3xl rounded-full pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center" data-aos="fade-up">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 mb-5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#B0E0E9]">
            <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-pulse" />
            <span>START YOUR DIGITAL JOURNEY</span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.18] mb-4">
            Ready to Take Your{" "}
            <span className="text-[#B0E0E9] relative inline-block">
              Business Online?
            </span>
          </h2>

          {/* Description */}
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto font-normal">
            Let&apos;s create a professional website that represents your brand and helps your business grow.
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <Link
              href="/quotation?service=Static%20Website"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#00A8CC] hover:bg-[#0297b8] text-white text-xs sm:text-sm font-bold rounded-full transition-all duration-200 shadow-md hover:shadow-lg group w-full sm:w-auto hover:-translate-y-0.5"
            >
              <span>Get a Free Quote</span>
              <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 w-full sm:w-auto"
            >
              <Mail className="text-[#B0E0E9]" size={15} />
              <span>Contact Our Team</span>
            </Link>
          </div>

          {/* Reassurance Trust Signals */}
          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>Packages from ₹2,990</span>
            </div>
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>3-7 Days Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>100% Code Ownership</span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
