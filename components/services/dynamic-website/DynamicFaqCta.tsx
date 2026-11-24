"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FiArrowUpRight, FiCheckCircle, FiPlus } from "react-icons/fi";

const dynamicFaqs = [
  {
    ques: "What is a dynamic website, and how does it differ from a static website?",
    ans: "A dynamic website connects to a central database (such as PostgreSQL or MongoDB) and generates content in real time based on user interactions, searches, or database records. Unlike a static website where pages are fixed HTML files, dynamic websites feature a secure Admin Panel where you can update text, upload images, add products, or publish articles anytime without writing code.",
  },
  {
    ques: "Can I edit and update content without any coding or technical knowledge?",
    ans: "Yes, 100%. Every dynamic website developed by Kodetri includes an intuitive, password-protected custom Admin CMS dashboard. You can easily modify banners, edit service descriptions, add blog posts, manage product listings, and view visitor inquiries through a simple visual interface.",
  },
  {
    ques: "What backend and database technologies do you use?",
    ans: "We engineer dynamic applications using enterprise-grade tech stacks including Node.js, Next.js, React, Express, PostgreSQL, MongoDB, MySQL, and Redis Caching. This guarantees high concurrency, lightning-fast response times, and bulletproof database integrity.",
  },
  {
    ques: "How much does dynamic website development cost in India?",
    ans: "Our approved dynamic website packages start at ₹4,490 for our 5-page Basic plan with a CMS admin panel, ₹9,990 for an 8-page Business plan with a .in domain, ₹19,990 for a 12-page Professional package with Google Maps and WhatsApp integration, and ₹39,990 for high-end Creative applications with a free Android app.",
  },
  {
    ques: "Is a dynamic website secure against SQL injection and cyber threats?",
    ans: "Yes. Kodetri implements strict OWASP Top 10 security standards, including parameterized database queries (eliminating SQL injection), bcrypt password hashing, JWT session authentication, Cross-Site Scripting (XSS) prevention, and automated SSL/TLS encryption for all data-in-transit.",
  },
  {
    ques: "Will my dynamic website load fast and rank well on Google (SEO)?",
    ans: "Absolutely. We utilize Next.js Server-Side Rendering (SSR) and Incremental Static Regeneration (ISR), which allows search engine crawlers to read your content instantly. Combined with automated XML sitemaps, OpenGraph tags, semantic HTML5, and sub-second load times, your site is fully optimized to rank competitively on Google.",
  },
  {
    ques: "Can you integrate payment gateways and third-party APIs?",
    ans: "Yes. We regularly integrate popular Indian and global payment gateways such as Razorpay, Cashfree, Paytm, and Stripe, alongside WhatsApp Business APIs, SMS gateways, Google Maps, CRM platforms, and logistics tracking APIs.",
  },
  {
    ques: "Do you provide domain registration, cloud hosting, and technical support?",
    ans: "Yes. Our Business, Professional, and Creative packages include registered domain names (.in, .com, .net) and scalable cloud hosting. We also provide a 30-day post-launch warranty and ongoing annual maintenance agreements covering backups, security updates, and feature enhancements.",
  },
];

export default function DynamicFaqCta() {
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
                <span className="text-[#00A8CC]">Dynamic Web Questions.</span>
              </h2>

              {/* Subtitle */}
              <p className="text-[#5A6E85] text-base leading-relaxed mb-8 font-normal">
                Everything you need to know about dynamic architectures, CMS admin panels, database management, and development timelines.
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
                {dynamicFaqs.map((faq, idx) => {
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

      {/* Final Enterprise CTA Section */}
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
            <span>FULL-STACK WEB EXCELLENCE</span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.18] mb-4">
            Ready to Build Your Scalable{" "}
            <span className="text-[#B0E0E9] relative inline-block">
              Dynamic Web Platform?
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto font-normal">
            Partner with Kodetri Technologies to design, engineer, and deploy high-performance database-driven websites backed by full technical support.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <Link
              href="/quotation?service=Dynamic%20Website"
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
              <span>Schedule Architecture Call</span>
            </Link>
          </div>

          {/* Reassurance Trust Signals */}
          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>Packages from ₹4,490</span>
            </div>
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>CMS Admin Panel Included</span>
            </div>
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#B0E0E9]" size={14} />
              <span>100% Code &amp; Database Ownership</span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
