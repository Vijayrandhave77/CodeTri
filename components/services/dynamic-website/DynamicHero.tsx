"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DynamicHero() {
  const scrollToPricing = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("dynamic-pricing");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#031d38]">
      {/* Background Image: Senior IT Consultant at Modern Executive Tech Desk */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/dynamic_hero_consultant.jpg"
          alt="Senior software consultant and IT engineer at Kodetri Technologies developing custom dynamic web applications"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] lg:object-[82%_center]"
        />

        {/* Sophisticated Corporate Gradient Fade (Matching Reference Image) */}
        {/* Solid deep navy on the left, softly transitioning to transparent on the right */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#031B33] via-[#032342] via-[52%] lg:via-[48%] to-transparent"
          aria-hidden="true"
        />

        {/* Mobile & Tablet Gradient Overlay for Perfect Text Contrast */}
        <div
          className="lg:hidden absolute inset-0 bg-[#031B33]/80"
          aria-hidden="true"
        />

        {/* Subtle Ambient Vignette at Bottom */}
        <div
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#031B33] to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Hero Content Container (Left Aligned Matching Reference) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-32 lg:pb-28">
        <div className="max-w-xl lg:max-w-2xl">
          
          {/* Eyebrow with Top Accent Line */}
          <div data-aos="fade-down" className="mb-4">
            <span className="w-9 h-[2px] bg-[#00A8CC] block mb-3" />
            <span className="text-[#B0E0E9] text-xs font-bold tracking-[0.22em] uppercase font-mono">
              DYNAMIC WEB ENGINEERING YOU CAN TRUST
            </span>
          </div>

          {/* Main Display Heading (Classy Serif-Style Display Font) */}
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl sm:text-5xl lg:text-[54px] font-serif font-bold text-white tracking-tight leading-[1.12] mb-6"
          >
            Smart Dynamic Web{" "}
            <span className="block mt-1">
              Solutions for a{" "}
              <span className="italic font-normal text-[#B0E0E9]">Stronger</span> Future
            </span>
          </h1>

          {/* Description Paragraph */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-slate-200 text-sm sm:text-base lg:text-lg leading-relaxed mb-9 max-w-xl font-normal"
          >
            We help growing businesses and enterprises create custom database-driven web platforms,
            secure CMS admin dashboards, and scalable cloud architectures to streamline operations and engage customers.
          </p>

          {/* Action Buttons Matching Reference Layout */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            {/* Primary Solid Action Button */}
            <Link
              href="/quotation?service=Dynamic%20Website"
              className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 bg-[#00A8CC] hover:bg-[#0297b8] text-white text-xs sm:text-sm font-bold tracking-wider uppercase rounded-md shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              Schedule a Consultation
            </Link>

            {/* Secondary Transparent Outline Button */}
            <a
              href="#dynamic-pricing"
              onClick={scrollToPricing}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-white text-xs sm:text-sm font-bold tracking-wider uppercase rounded-md transition-all duration-200 group"
            >
              <span>Our Packages</span>
              <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
