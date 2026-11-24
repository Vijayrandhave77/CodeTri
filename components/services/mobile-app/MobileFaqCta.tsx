"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FiArrowUpRight, FiCheckCircle, FiPlus } from "react-icons/fi";

const mobileFaqs = [
  {
    ques: "Do you build native apps or cross-platform apps?",
    ans: "We build both. For clients seeking maximum cost efficiency and faster time-to-market, we build with Flutter or React Native, which delivers near-native 60 FPS performance from a single codebase across iOS and Android. When deep hardware integration, complex low-level graphics, or strict OS-specific requirements exist, we engineer native apps in Swift (iOS) and Kotlin (Android).",
  },
  {
    ques: "Will you help us publish the app on Apple App Store and Google Play Store?",
    ans: "Yes, 100%. We manage the complete release pipeline, including configuring Developer Accounts, creating App Store Connect and Play Console entries, preparing screenshot assets, compiling release certificates, and navigating compliance requirements until your app is officially approved and live.",
  },
  {
    ques: "Do I get full ownership of the mobile app source code?",
    ans: "Yes, absolutely. Once final milestones are cleared, 100% intellectual property, full GitHub source code repositories, API backend keys, and Figma design files are handed over to your organization with zero licensing lock-in.",
  },
  {
    ques: "How long does it take to build a complete mobile app?",
    ans: "A standard MVP app (4 to 6 screens) typically takes 3 to 5 weeks. A production-ready business or cross-platform application with custom backend APIs, push notifications, and payment gateways usually takes 6 to 8 weeks. Larger custom enterprise platforms generally take 10 to 14 weeks delivered in bi-weekly agile sprints.",
  },
  {
    ques: "Do you provide backend API development and an admin dashboard?",
    ans: "Yes. Every production mobile app requires a secure backend to manage user accounts, databases, transactions, and content. We engineer high-performance Node.js or Python backend APIs along with an intuitive web-based Admin Panel so your staff can manage operations seamlessly.",
  },
  {
    ques: "What happens after the app is launched? Do you offer maintenance?",
    ans: "Every mobile project includes a 30-day complimentary post-launch warranty covering bug fixes. Beyond warranty, we offer comprehensive Annual Maintenance Contracts (AMC) covering iOS/Android new OS version updates, library upgrades, security patches, and ongoing feature development.",
  },
];

export default function MobileFaqCta() {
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
                <span className="text-[#00A8CC]">Mobile App Questions.</span>
              </h2>

              {/* Subtitle */}
              <p className="text-[#5A6E85] text-base leading-relaxed mb-8 font-normal">
                Everything you need to know about our mobile development stack, store submission process, and turnaround times.
              </p>

              {/* Direct Support Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs w-full">
                <h4 className="text-base font-bold text-[#033a69] mb-1">
                  Have a custom app scope?
                </h4>
                <p className="text-xs text-[#5A6E85] mb-4">
                  Our mobile architects will review your wireframes and provide a detailed estimate.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#033a69] hover:bg-[#071D37] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-2xs group"
                >
                  <span>Consult Mobile Architect</span>
                  <FiArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Service-Style Card Accordion */}
            <div className="lg:col-span-7 w-full" data-aos="fade-left">
              <div className="space-y-4">
                {mobileFaqs.map((faq, idx) => {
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

      {/* Final Enterprise Mobile CTA Section */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-[#033a69] text-white overflow-hidden">
        {/* Ambient Brand Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#00A8CC]/20 via-[#B0E0E9]/15 to-[#00A8CC]/20 blur-3xl rounded-full pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center" data-aos="fade-up">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 mb-5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#B0E0E9]">
            <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-pulse" />
            <span>DEPLOY YOUR NEXT MOBILE PRODUCT</span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.18] mb-4">
            Ready to Launch a High-Performance{" "}
            <span className="text-[#B0E0E9] relative inline-block">
              iOS &amp; Android App?
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto font-normal">
            Partner with Kodetri Technologies for end-to-end mobile development, seamless store submission, and robust backend engineering.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <Link
              href="/quotation?service=Mobile%20App"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#00A8CC] hover:bg-[#0297b8] text-white text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg group w-full sm:w-auto hover:-translate-y-0.5"
            >
              <span>Get Free Quotation</span>
              <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 w-full sm:w-auto"
            >
              <Mail className="text-[#B0E0E9]" size={15} />
              <span>Book Architecture Call</span>
            </Link>
          </div>

          {/* Reassurance Trust Signals */}
          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>Packages from ₹24,990</span>
            </div>
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>App Store &amp; Play Store Approval</span>
            </div>
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>100% Code &amp; Asset Ownership</span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
