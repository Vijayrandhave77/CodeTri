"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiShield, FiZap } from "react-icons/fi";

const features = [
  {
    id: "custom-corporate",
    eyebrow: "BESPOKE ARCHITECTURE",
    title: "Handcrafted Corporate WordPress Without Third-Party Bloat",
    description:
      "We design and build proprietary WordPress themes engineered specifically around your corporate identity. By utilizing native Gutenberg blocks and Advanced Custom Fields Pro, we grant your marketing department total visual editing freedom without compromising codebase security or speed.",
    bullets: [
      "Custom Gutenberg blocks tailored to your design system",
      "Inline critical CSS and automated WebP media pipelines",
      "Sub-second First Contentful Paint (FCP) on mobile",
      "Zero reliance on Elementor, Divi, or slow marketplace templates",
    ],
    image: "/img/wordpress.webp",
    quoteUrl: "/quotation?service=WordPress%20Development&package=Corporate%20Theme",
    reverse: false,
  },
  {
    id: "woocommerce-engine",
    eyebrow: "E-COMMERCE EXCELLENCE",
    title: "High-Volume WooCommerce Stores Engineered to Convert",
    description:
      "Transform your store with a custom WooCommerce experience optimized for maximum cart conversion. We eliminate multi-step checkout friction with 1-click checkout flows, direct UPI & payment gateway integration, and real-time ERP inventory synchronization.",
    bullets: [
      "Seamless Razorpay, Stripe, and UPI checkout deep links",
      "Automated shipping tier calculations & GST invoicing",
      "Abandoned cart recovery email & WhatsApp automation",
      "Redis object caching handling 10,000+ SKU catalogs smoothly",
    ],
    image: "/img/homeabout2.webp",
    quoteUrl: "/quotation?service=WordPress%20Development&package=WooCommerce%20Store",
    reverse: true,
  },
  {
    id: "headless-nextjs",
    eyebrow: "DECOUPLED ARCHITECTURE",
    title: "Headless WordPress with Next.js Frontend Speed",
    description:
      "For enterprise platforms seeking bulletproof security and instant page transitions. Your team manages articles and media inside the familiar WordPress admin, while our Next.js frontend renders static HTML at edge CDN servers worldwide.",
    bullets: [
      "Zero WordPress vulnerability exposure to public visitors",
      "GraphQL & REST API data fetching in milliseconds",
      "Instant page transitions with Next.js client routing",
      "Unlimited scalability during massive traffic spikes",
    ],
    image: "/img/uiux.webp",
    quoteUrl: "/quotation?service=WordPress%20Development&package=Headless%20WordPress",
    reverse: false,
  },
];

export default function WordpressFeatureRows() {
  return (
    <section className="py-20 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              DEEP SPECIALIZATION
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Tailored Engineering for Publishing &amp; Commerce
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Bespoke implementations engineered for performance, security, and effortless daily administration.
          </p>
        </div>

        {/* Alternating Feature Rows */}
        <div className="space-y-20 sm:space-y-24">
          {features.map((item, idx) => (
            <div
              key={item.id}
              data-aos="fade-up"
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                item.reverse ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Media Col */}
              <div
                className={`lg:col-span-6 relative ${
                  item.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="relative h-[340px] sm:h-[420px] w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200 group">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#033a69]/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Text Col */}
              <div
                className={`lg:col-span-6 flex flex-col items-start ${
                  item.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <span className="text-xs font-bold text-[#00A8CC] tracking-widest uppercase mb-2">
                  {item.eyebrow}
                </span>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#033a69] tracking-tight leading-snug mb-4">
                  {item.title}
                </h3>

                <p className="text-sm text-[#5A6E85] leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>

                {/* Bullets */}
                <div className="space-y-2.5 mb-8 w-full">
                  {item.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2.5 text-xs text-[#033a69] font-semibold">
                      <FiCheckCircle className="text-[#00A8CC] shrink-0 mt-0.5" size={15} />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={item.quoteUrl}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#033a69] hover:bg-[#00A8CC] text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
                >
                  <span>Explore This Solution</span>
                  <FiArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
