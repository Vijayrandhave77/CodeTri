"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle, FiShield, FiZap, FiShoppingBag } from "react-icons/fi";
import { SiWordpress, SiWoocommerce, SiPhp, SiReact } from "react-icons/si";

export default function WordpressHero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-gradient-to-b from-[#EEF8FC]/50 via-white to-white overflow-hidden border-b border-slate-200/80">
      {/* Decorative Brand Background Glow */}
      <div
        className="absolute top-10 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#00A8CC]/10 to-[#B0E0E9]/20 blur-3xl rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#033a69]/5 to-transparent blur-2xl rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start" data-aos="fade-right">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF8FC] border border-[#B0E0E9] text-[#033a69] text-xs font-bold tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-pulse" />
              <span>BESPOKE WORDPRESS &amp; WOOCOMMERCE ENGINEERING</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-[#033a69] tracking-tight leading-[1.12] mb-6">
              Custom WordPress &amp; WooCommerce Engineering{" "}
              <span className="text-[#00A8CC] relative">
                Without the Bloat.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-[#5A6E85] leading-relaxed mb-8 max-w-2xl font-normal">
              Say goodbye to fragile page builders and sluggish bloated themes. We engineer lean, hand-coded WordPress themes, custom Gutenberg blocks, and high-conversion WooCommerce stores optimized for 100/100 Core Web Vitals and effortless content management.
            </p>

            {/* Trust Pill Badges */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 text-xs font-semibold text-[#033a69]">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <FiZap className="text-[#00A8CC]" size={14} />
                <span>Zero Theme Bloat</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <FiShield className="text-[#00A8CC]" size={14} />
                <span>Enterprise Security Hardened</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <FiShoppingBag className="text-[#00A8CC]" size={14} />
                <span>WooCommerce Scaling Ready</span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/quotation?service=WordPress%20Development"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#033a69] hover:bg-[#00A8CC] text-white text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg group"
              >
                <span>Request WordPress Quote</span>
                <FiArrowUpRight className="text-base transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#033a69] text-sm font-semibold transition-all duration-200 shadow-xs"
              >
                <SiWordpress size={16} className="text-[#00A8CC]" />
                <span>Schedule Scope Consultation</span>
              </Link>
            </div>

            {/* Architecture Stack */}
            <div className="mt-10 pt-6 border-t border-slate-200/80 w-full flex flex-wrap items-center gap-6 text-slate-500 text-xs">
              <span className="font-semibold text-slate-400 uppercase tracking-wider text-[11px]">Specialization:</span>
              <div className="flex items-center gap-1.5 font-medium text-[#033a69]">
                <SiWordpress className="text-[#21759B]" size={16} />
                <span>Custom Themes &amp; Blocks</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-[#033a69]">
                <SiWoocommerce className="text-[#96588A]" size={16} />
                <span>WooCommerce E-Commerce</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-[#033a69]">
                <SiPhp className="text-[#777BB4]" size={16} />
                <span>PHP 8.2+ Architecture</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium text-[#033a69]">
                <SiReact className="text-[#61DAFB]" size={16} />
                <span>Headless WP / Next.js</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase Mockup */}
          <div className="lg:col-span-5 relative flex justify-center" data-aos="fade-left">
            <div className="relative w-full max-w-[420px]">
              {/* Back Glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#00A8CC]/20 to-[#033a69]/20 rounded-3xl blur-xl" />
              
              {/* Frame */}
              <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-2xl">
                <div className="relative h-[440px] w-full bg-slate-900">
                  <Image
                    src="/img/wordpress.webp"
                    alt="WordPress Development by Kodetri"
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#033a69]/85 via-[#033a69]/20 to-transparent pointer-events-none" />
                  
                  {/* Floating PageSpeed Badge */}
                  <div className="absolute top-5 right-5 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-base">
                      99
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#033a69]">Google PageSpeed</div>
                      <div className="text-[11px] text-emerald-600 font-semibold">100/100 Core Web Vitals</div>
                    </div>
                  </div>

                  {/* Floating Metric 2 */}
                  <div className="absolute bottom-5 right-5 left-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-[#033a69]">Custom Gutenberg CMS</span>
                      <span className="text-[11px] font-bold text-[#00A8CC]">Zero Bloat</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className="w-[100%] h-full bg-gradient-to-r from-[#00A8CC] to-[#033a69] rounded-full" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-[#5A6E85] mt-1.5">
                      <span>Instant Visual Editing</span>
                      <span>Sub-Second Page Load</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
