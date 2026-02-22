"use client";

import Link from "next/link";
import { useState } from "react";
import { FiChevronDown, FiArrowUpRight } from "react-icons/fi";

const faqs = [
  {
    q: "What services does Kodetri Technologies offer?",
    a: "Kodetri Technologies provides end-to-end IT services including website development, mobile app development, custom software solutions, UI/UX design, IT consulting, and scalable digital solutions for businesses.",
  },
  {
    q: "Do you work with startups, SMEs, and enterprises?",
    a: "Yes. We work with startups, small and medium businesses, and enterprise-level organizations, offering customized technology solutions based on project requirements, budget, and growth goals.",
  },
  {
    q: "Which technologies does your development team use?",
    a: "Our team works with modern technologies such as React, Next.js, Node.js, Laravel, Flutter, REST APIs, cloud platforms, and scalable databases.",
  },
  {
    q: "How does Kodetri Technologies ensure quality and security?",
    a: "We follow industry best practices including clean coding standards, secure architecture, code reviews, performance testing, and QA processes.",
  },
  {
    q: "How can I contact Kodetri Technologies for a project?",
    a: "You can reach us through our website contact form, email, or by clicking the Connect Us button.",
  },
];

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="faq-section relative overflow-hidden">
      {/* Background */}
      <div className="faq-bg" />
      <div className="faq-overlay" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 flex justify-end">
        <div data-aos="fade-left" className="faq-card w-full max-w-xl rounded-2xl p-10 text-white">
          <h2 className="text-3xl font-semibold mb-6">
            Frequently Asked Questions
          </h2>

          <div className="divide-y divide-white/20">
            {faqs.map((item, index) => (
              <div key={index} className="py-4">
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="
                    w-full
                    flex
                    justify-between
                    items-center
                    text-left
                    text-base
                    font-medium
                    cursor-pointer
                    px-2
                    py-3
                    rounded-lg
                    transition
                    hover:bg-white/10
                    hover:text-cyan-300
                  "
                >
                  {item.q}

                  <span
                    className={`transition-transform duration-300 ${activeIndex === index ? "rotate-180" : "rotate-0"
                      }`}
                  >
                    <FiChevronDown size={20} />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${activeIndex === index
                      ? "grid-rows-[1fr] opacity-100 mt-3"
                      : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-2 text-sm leading-relaxed text-white/90">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm text-white/80">
              Have more questions?
            </span>

            <Link
              href="/contact"
              className="
                bg-white
                text-[#0A3D91]
                px-5
                py-2
                rounded-lg
                flex
                items-center
                gap-2
                text-sm
                font-semibold
                hover:bg-gray-100
                transition
              "
            >
              CONNECT US <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
