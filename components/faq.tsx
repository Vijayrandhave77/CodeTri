"use client";

import Link from "next/link";
import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiArrowUpRight } from "react-icons/fi";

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
    a: "Our team works with modern and reliable technologies such as React, Next.js, Node.js, Laravel, Flutter, REST APIs, cloud platforms, and scalable databases to build secure and high-performance applications.",
  },
  {
    q: "How does Kodetri Technologies ensure quality and security?",
    a: "We follow industry best practices including clean coding standards, code reviews, secure architecture, performance testing, and quality assurance processes to deliver reliable and secure solutions.",
  },
  {
    q: "How can I contact Kodetri Technologies for a project?",
    a: "You can reach us through our website contact form, email, or by clicking the Connect Us button to discuss your project requirements with our team.",
  },
];

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative min-h-screen overflow-hidden mb-15">
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000')",
        }}
      />

      <div className="absolute inset-0 bg-slate-900/60" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 flex justify-end">
        <div
          className="w-full max-w-xl rounded-2xl p-10 text-white
          bg-gradient-to-br from-[#0A3D91] via-[#0F6CBD] to-[#1FB6C9]"
        >
          <h2 className="text-3xl font-semibold mb-6">
            Frequently Asked Questions
          </h2>

          <div className="divide-y divide-white/30">
            {faqs.map((item, index) => (
              <div key={index} className="py-4">
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center text-left text-base font-medium"
                >
                  {item.q}
                  {activeIndex === index ? <FiChevronUp /> : <FiChevronDown />}
                </button>

                {activeIndex === index && (
                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    {item.a}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm text-white/80">Have more questions?</span>
            <Link
              href="/contact"
              className="bg-white text-[#0A3D91] px-5 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold hover:bg-gray-100 transition"
            >
              CONNECT US <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
