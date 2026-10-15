"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiArrowUpRight } from "react-icons/fi";

const faqs = [
  {
    q: "What is a static website?",
    a: "A static website displays fixed content and does not rely on databases or server-side processing. This makes it fast, secure, and easy to maintain."
  },
  {
    q: "Who should choose a static website?",
    a: "Static websites are ideal for startups, small businesses, portfolios, and informational websites that do not require frequent updates or complex features."
  },
  {
    q: "Are static websites mobile-friendly?",
    a: "Yes. We design static websites with responsive layouts so they work seamlessly on mobiles, tablets, and desktops."
  },
  {
    q: "Is a static website good for SEO?",
    a: "Absolutely. Static websites are SEO-friendly because search engines can easily crawl and index their content, helping improve search visibility."
  },
  {
    q: "How secure is a static website?",
    a: "Static websites are highly secure since they do not use databases or server-side scripts, reducing the risk of common security threats."
  },
  {
    q: "Can my static website be updated later?",
    a: "Yes. Content updates, design changes, and enhancements can be done anytime with our maintenance and support services."
  },
  {
    q: "Is a static website cost-effective?",
    a: "Yes. Static websites are affordable to develop and host, making them a budget-friendly solution for businesses."
  }
];


export default function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Professional Parallax Background */}
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage:
            "url('/img/external/faq-bg.webp')",
        }}
      />

      {/* Dark professional overlay */}
      <div className="absolute inset-0 bg-slate-900/60" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-24 flex justify-end">
        {/* FAQ CARD */}
        <div className="w-full max-w-xl rounded-2xl p-10 text-white
          bg-gradient-to-br from-[#0A3D91] via-[#0F6CBD] to-[#1FB6C9]">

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
                  {activeIndex === index ? (
                    <FiChevronUp />
                  ) : (
                    <FiChevronDown />
                  )}
                </button>

                {activeIndex === index && (
                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    {item.a}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm text-white/80">
              Have more questions?
            </span>

            <button className="bg-white text-[#0A3D91] px-5 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold hover:bg-gray-100 transition">
              CONNECT US <FiArrowUpRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
