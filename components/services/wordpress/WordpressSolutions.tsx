"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

interface WordpressSolution {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  delivery: string;
  quoteUrl: string;
  image: string;
  imageAlt: string;
}

const solutions: WordpressSolution[] = [
  {
    id: "custom-wp",
    title: "Bespoke WordPress Theme Development",
    subtitle: "Custom Gutenberg & ACF Pro",
    summary:
      "Handcrafted, zero-bloat WordPress websites engineered with custom Gutenberg blocks and advanced custom fields. Clean code ensures blazing fast load speeds and an effortless editing experience.",
    delivery: "5–7 Days Delivery",
    quoteUrl: "/quotation?service=WordPress%20Development&package=Custom%20Theme",
    image: "/img/wordpress.webp",
    imageAlt: "Custom WordPress Theme Development by Kodetri",
  },
  {
    id: "woocommerce",
    title: "WooCommerce E-Commerce Stores",
    subtitle: "High-Conversion Online Stores",
    summary:
      "Scalable digital storefronts equipped with seamless Indian & Global payment gateways (Razorpay, Stripe), automated shipping calculations, inventory syncing, and 1-click checkout optimization.",
    delivery: "10–15 Days Delivery",
    quoteUrl: "/quotation?service=WordPress%20Development&package=WooCommerce",
    image: "/img/homeabout2.webp",
    imageAlt: "WooCommerce Store Development by Kodetri",
  },
  {
    id: "headless-wp",
    title: "Headless WordPress & Next.js",
    subtitle: "Enterprise Decoupled Web",
    summary:
      "The editorial flexibility of WordPress combined with the lightning-fast performance and bulletproof security of Next.js / React. Search engine crawlers receive instant static HTML.",
    delivery: "2–3 Weeks Delivery",
    quoteUrl: "/quotation?service=WordPress%20Development&package=Headless",
    image: "/img/uiux.webp",
    imageAlt: "Headless WordPress Next.js Development by Kodetri",
  },
  {
    id: "migration-speed",
    title: "Site Migration & Speed Hardening",
    subtitle: "Zero-Downtime & 100/100 Vitals",
    summary:
      "Seamlessly migrate legacy websites to high-speed WordPress without losing SEO rankings or metadata. Includes complete malware sanitization, database optimization, and caching setup.",
    delivery: "3–5 Days Delivery",
    quoteUrl: "/quotation?service=WordPress%20Development&package=Migration",
    image: "/img/homeabout.webp",
    imageAlt: "WordPress Migration and Speed Optimization by Kodetri",
  },
];

export default function WordpressSolutions() {
  return (
    <section id="wordpress-solutions" className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              WHAT WE OFFER
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Specialized WordPress Engineering Services
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Whether you need a high-converting corporate presence, an online shop, or enterprise headless architecture.
          </p>
        </div>

        {/* 2x2 Grid of Full-Width Image Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {solutions.map((item, idx) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A8CC] overflow-hidden shadow-[0_2px_12px_rgba(3,58,105,0.04)] hover:shadow-[0_16px_36px_rgba(3,58,105,0.1)] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Full-width Edge-to-Edge Image */}
              <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#033a69]/30 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  {/* Category Eyebrow & Delivery Meta Row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold text-[#00A8CC] uppercase tracking-wider">
                      {item.subtitle}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EEF8FC] text-[#033A69] text-[11px] font-semibold border border-[#B0E0E9]/60 shrink-0">
                      <Clock size={12} className="text-[#00A8CC]" />
                      <span>{item.delivery}</span>
                    </span>
                  </div>

                  {/* Title (No Icon) */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#033A69] group-hover:text-[#00A8CC] transition-colors duration-200 leading-snug mb-2.5">
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-[13px] text-[#5A6E85] leading-relaxed font-normal mb-6">
                    {item.summary}
                  </p>
                </div>

                {/* Single Button */}
                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={item.quoteUrl}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#033A69] hover:bg-[#00A8CC] text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-xs hover:shadow"
                  >
                    <span>Get Free Quote</span>
                    <FiArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
