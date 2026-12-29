"use client";

import { useState } from "react";
import Link from "next/link";
import { FiChevronDown, FiChevronUp, FiArrowUpRight } from "react-icons/fi";

const faqs = [
  {
    q: "Why choose WordPress for custom website development?",
    a: "WordPress powers over 40% of the web due to its flexibility, user-friendly CMS, extensive plugin ecosystem, and search-engine-friendly architecture. It is ideal for blogs, business websites, and scalable e-commerce portals."
  },
  {
    q: "Can you build custom WordPress themes and plugins?",
    a: "Yes. Our team develops bespoke, lightweight WordPress themes and tailored plugins from scratch to meet your exact business logic and design specifications without code bloat."
  },
  {
    q: "Is WordPress secure for business and e-commerce websites?",
    a: "Absolutely. We enforce enterprise-grade security protocols, including regular updates, secure authentication, SSL, web application firewalls, malware scanning, and sanitized inputs."
  },
  {
    q: "Can you migrate our existing website to WordPress without losing SEO?",
    a: "Yes. We specialize in zero-downtime website migrations to WordPress while strictly preserving your existing URL structures, 301 redirects, metadata, and search rankings."
  },
  {
    q: "Do you build online stores with WooCommerce?",
    a: "Yes. We create robust WooCommerce stores complete with custom product catalogs, inventory management, multi-currency support, and seamless payment gateway integrations like Razorpay, Stripe, and PayPal."
  },
  {
    q: "Will I be able to easily edit and update my content myself?",
    a: "Yes. We configure intuitive visual builders or custom Gutenberg blocks and provide full walkthrough training so your team can effortlessly manage pages, blogs, and media without technical knowledge."
  },
  {
    q: "Do you offer ongoing WordPress maintenance and support?",
    a: "Yes. We offer comprehensive support packages including regular core and plugin updates, daily cloud backups, speed optimization, uptime monitoring, and priority technical assistance."
  }
];

export default function WordpressFaq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Professional Parallax Background */}
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: "url('/img/external/faq-bg.webp')",
        }}
      />

      {/* Dark professional overlay */}
      <div className="absolute inset-0 bg-slate-900/60" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-24 flex justify-end">
        {/* FAQ CARD */}
        <div className="w-full max-w-xl rounded-2xl p-10 text-white bg-[#064268] border border-white/10 shadow-2xl">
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

