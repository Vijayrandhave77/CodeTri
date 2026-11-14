"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";

const fallbackFaqs = [
  {
    ques: "What kind of projects does Kodetri work on?",
    ans: "Kodetri specializes in end-to-end custom web development, scalable SaaS platforms, enterprise web applications, e-commerce systems, and modern digital solutions tailored for startups and growing enterprises.",
  },
  {
    ques: "Can you redesign an existing website?",
    ans: "Yes, absolutely. We can redesign and upgrade your existing website with a modern user interface, faster loading speed, mobile-first responsiveness, and conversion-optimized architectures.",
  },
  {
    ques: "How do you decide project timelines?",
    ans: "We assess the scope, design complexity, feature set, and third-party integrations required for your project. After our initial discovery, we establish clear milestones and deliver updates in structured agile sprints.",
  },
  {
    ques: "Do you provide support after launch?",
    ans: "Yes. Support and maintenance options can be discussed according to the needs of your website or application.",
  },
  {
    ques: "Do I get full ownership of the source code and assets?",
    ans: "Yes, 100%. Upon completion and final milestone clearance, full ownership of the source code, design assets, and intellectual property is transferred to you.",
  },
  {
    ques: "Do you sign a Non-Disclosure Agreement (NDA)?",
    ans: "Yes, we sign a strict mutual NDA before project discovery and discussion to ensure your concept, business data, and ideas remain strictly confidential.",
  },
];

export default function Faq() {
  // Index 3 ("Do you provide support after launch?") is active by default to match the exact design preview
  const [activeIndex, setActiveIndex] = useState<number | null>(3);
  const [faqs, setFaqs] = useState<{ ques: string; ans: string }[]>(fallbackFaqs);
  const basicProvider: any = BasicProvider();

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await basicProvider.getMethod("/api/faq?type=home");
        const doc = response?.data;
        if (doc?.values && Array.isArray(doc.values) && doc.values.length > 0) {
          setFaqs(doc.values);
        } else if (doc?.docs && Array.isArray(doc.docs) && doc.docs.length > 0) {
          const homeFaq = doc.docs.find(
            (f: any) => f.type === "home" || f.title?.toLowerCase().includes("home")
          );
          if (homeFaq?.values && homeFaq.values.length > 0) {
            setFaqs(homeFaq.values);
          }
        }
      } catch (error) {
        // Fallback FAQs remain active
      }
    };

    fetchFaqs();
  }, []);

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Soft light-cyan decorative circle on the left background */}
      <div
        className="absolute -left-32 sm:-left-24 lg:-left-20 top-1/2 -translate-y-1/2 w-[420px] sm:w-[560px] lg:w-[650px] h-[420px] sm:h-[560px] lg:h-[650px] rounded-full bg-[#E5F5FB] pointer-events-none -z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* Left Column: Heading, Subtitle & CTA */}
          <div
            className="lg:col-span-5 flex flex-col items-start"
            data-aos="fade-right"
          >
            {/* Tag / Eyebrow */}
            <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                GOOD TO KNOW
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#0B2545] tracking-tight leading-[1.15] mb-4 sm:mb-5">
              Questions?
              <br />
              We&apos;ve got clarity.
            </h2>

            {/* Subtitle */}
            <p className="text-[#5A6E85] text-sm sm:text-base leading-relaxed mb-8 max-w-md font-normal">
              A few quick answers to help you understand how we work and what to
              expect when we build together.
            </p>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B2545] hover:bg-[#071D37] text-white text-sm sm:text-base font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow group"
            >
              <span>Ask us anything</span>
              <FiArrowUpRight className="text-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="lg:col-span-7 w-full" data-aos="fade-left">
            <div className="w-full">
              {faqs.map((item, index) => {
                const isOpen = activeIndex === index;
                return (
                  <div
                    key={index}
                    className="border-b border-[#E5E9F0] py-5 sm:py-6 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between text-left group cursor-pointer focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-semibold text-[#0B2545] group-hover:text-[#00A8CC] transition-colors pr-6">
                        {item.ques}
                      </span>
                      <span className="shrink-0 text-[#00A8CC]">
                        <FiPlus
                          size={20}
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                          style={{ strokeWidth: 2.3 }}
                        />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100 mt-3 sm:mt-4"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed pr-6">
                          {item.ans}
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
