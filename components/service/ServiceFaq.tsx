"use client";

import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const serviceFaqs = [
  {
    ques: "What services does Kodetri Technologies offer?",
    ans: "Kodetri Technologies delivers end-to-end IT services including custom web application development, responsive business websites, native & cross-platform mobile apps (Android & iOS), custom software & admin portals, custom WordPress & WooCommerce e-commerce development, human-centered UI/UX design, and AI automation workflows.",
  },
  {
    ques: "How much does website development cost?",
    ans: "Development costs are determined by the scope of features, design complexity, database architecture, and required third-party integrations. We offer clear, transparent fixed-price proposals based on defined milestones, as well as flexible sprint-based dedicated engineering models with zero hidden surprises.",
  },
  {
    ques: "How long does a development project take?",
    ans: "A standard responsive website or product MVP typically takes 3 to 6 weeks from discovery to launch. Larger full-stack web applications, custom management software, and mobile apps generally range from 8 to 14 weeks. We deliver working software in bi-weekly agile sprints so you see real progress continuously.",
  },
  {
    ques: "Do you provide custom software solutions?",
    ans: "Yes, custom software engineering is one of our primary core disciplines. We build tailor-made enterprise software, back-office admin dashboards, employee portals, customer management systems, and automated cloud workflows engineered exclusively around your operational requirements.",
  },
  {
    ques: "Can you redesign an existing website?",
    ans: "Yes, absolutely. We frequently audit and redesign legacy websites to elevate their visual aesthetics, optimize user journeys, accelerate page speed (Core Web Vitals), modernize tech stacks to Next.js/React, and improve conversion rates across all devices.",
  },
  {
    ques: "Do you provide ongoing maintenance and support?",
    ans: "Yes. Every project includes a post-launch warranty period followed by optional ongoing maintenance packages. Our support covers cloud monitoring, security updates, performance audits, database backups, and dedicated feature enhancement hours.",
  },
];

export default function ServiceFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-20 sm:py-24 lg:py-28 bg-[#F8FAFC] overflow-hidden border-t border-slate-200/80">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Help Note */}
          <div className="lg:col-span-5 flex flex-col items-start" data-aos="fade-right">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                FREQUENTLY ASKED QUESTIONS
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#033a69] tracking-tight leading-[1.18] mb-5">
              Clear Answers to Your{" "}
              <span className="text-[#00A8CC]">Project Questions.</span>
            </h2>

            <p className="text-[#5A6E85] text-base leading-relaxed mb-8 font-normal">
              Have specific technical requirements or need clarity on our sprint cycles? Here are the
              most common questions founders and managers ask before we begin building.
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

          {/* Right Column: Modern Accordion */}
          <div className="lg:col-span-7 w-full" data-aos="fade-left">
            <div className="space-y-4">
              {serviceFaqs.map((faq, idx) => {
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
                      <span className="text-base sm:text-lg font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors">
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
  );
}
