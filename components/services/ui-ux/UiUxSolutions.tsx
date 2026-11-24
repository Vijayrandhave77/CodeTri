"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

interface UiUxSolution {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  delivery: string;
  quoteUrl: string;
  image: string;
  imageAlt: string;
}

const solutions: UiUxSolution[] = [
  {
    id: "saas-web",
    title: "SaaS & Web Application UI/UX",
    subtitle: "Complex Portals & Dashboards",
    summary:
      "Engineered for high data density, intuitive administrative dashboards, and seamless customer onboarding. We eliminate user cognitive load through structured information architecture.",
    delivery: "7–10 Days Delivery",
    quoteUrl: "/quotation?service=UI%20UX%20Design&package=Web%20App",
    image: "/img/uiux.webp",
    imageAlt: "SaaS and Web Application UI UX Design by Kodetri",
  },
  {
    id: "mobile-ux",
    title: "Mobile App Interface Design",
    subtitle: "iOS & Android Mobile UX",
    summary:
      "Thumb-friendly navigation, seamless gesture recognition, and responsive mobile layouts crafted strictly to Apple Human Interface and Google Material 3 standards with interactive prototypes.",
    delivery: "6–9 Days Delivery",
    quoteUrl: "/quotation?service=UI%20UX%20Design&package=Mobile%20App",
    image: "/img/appdevelopment.webp",
    imageAlt: "Mobile App UI UX Design by Kodetri",
  },
  {
    id: "design-system",
    title: "Figma Design Systems & Tokens",
    subtitle: "Reusable Component Libraries",
    summary:
      "A single source of truth for your development team. Includes scalable color tokens, typography scales, responsive auto-layout components, states (hover, focus, disabled), and dark mode variants.",
    delivery: "5–8 Days Delivery",
    quoteUrl: "/quotation?service=UI%20UX%20Design&package=Design%20System",
    image: "/img/static-web-2.webp",
    imageAlt: "Design System and Component Libraries by Kodetri",
  },
  {
    id: "brand-identity",
    title: "Brand Identity & Visual System",
    subtitle: "Logos, Vectors & Brand Books",
    summary:
      "Distinct corporate brand identity systems including modern geometric logos, official color palettes, font pairings, stationery vectors, and complete guidelines ready for digital and print use.",
    delivery: "3–5 Days Delivery",
    quoteUrl: "/quotation?service=UI%20UX%20Design&package=Brand%20Identity",
    image: "/img/logodesign.webp",
    imageAlt: "Brand Identity and Logo Design by Kodetri",
  },
];

export default function UiUxSolutions() {
  return (
    <section id="uiux-solutions" className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              DESIGN DISCIPLINES
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Comprehensive Digital Product Design Services
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            From initial user research and wireframing to full design system delivery and developer handoff.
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
                    <span>Get Design Proposal</span>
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
