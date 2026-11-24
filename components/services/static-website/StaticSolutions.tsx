"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  delivery: string;
  quoteUrl: string;
  image: string;
  imageAlt: string;
}

const solutions: SolutionItem[] = [
  {
    id: "business",
    title: "Business Website Development",
    subtitle: "SMBs & Local Service Providers",
    summary:
      "A fast, authoritative digital storefront engineered to showcase your services, build brand credibility, and convert local visitors into qualified sales inquiries.",
    delivery: "3–5 Days Delivery",
    quoteUrl: "/quotation?service=Static%20Website&package=Business",
    image: "/img/homeabout.webp",
    imageAlt: "Business website development by Kodetri Technologies",
  },
  {
    id: "corporate",
    title: "Corporate Website Development",
    subtitle: "Enterprises & Growing Institutions",
    summary:
      "A multi-page corporate web presence designed to reflect executive leadership, stakeholder trust, regulatory compliance, and distinct brand guidelines.",
    delivery: "5–7 Days Delivery",
    quoteUrl: "/quotation?service=Static%20Website&package=Professional",
    image: "/img/homeabout2.webp",
    imageAlt: "Corporate website development by Kodetri Technologies",
  },
  {
    id: "portfolio",
    title: "Portfolio Website Development",
    subtitle: "Agencies, Creators & Architects",
    summary:
      "A high-impact visual showcase tailored for creative agencies and independent consultants to present case studies with optimized media and modern typography.",
    delivery: "4–6 Days Delivery",
    quoteUrl: "/quotation?service=Static%20Website&package=Creative",
    image: "/img/uiux.webp",
    imageAlt: "Portfolio website design by Kodetri Technologies",
  },
  {
    id: "landing-page",
    title: "Landing Page Development",
    subtitle: "PPC Campaigns & Product Launches",
    summary:
      "A conversion-focused single-page experience optimized for Google Ads and Meta campaigns, featuring sub-second load times and strategic lead capture triggers.",
    delivery: "2–3 Days Delivery",
    quoteUrl: "/quotation?service=Static%20Website&package=Basic",
    image: "/img/static-web-2.webp",
    imageAlt: "High-converting landing page by Kodetri Technologies",
  },
  {
    id: "educational",
    title: "Educational Website Development",
    subtitle: "Schools, Academies & EdTech",
    summary:
      "A structured informational portal organizing course directories, fee structures, faculty credentials, and prospective student admission inquiries.",
    delivery: "4–6 Days Delivery",
    quoteUrl: "/quotation?service=Static%20Website&package=Business",
    image: "/img/homeabout3.webp",
    imageAlt: "Educational website development by Kodetri Technologies",
  },
];

function SolutionCard({
  item,
  delay = 0,
}: {
  item: SolutionItem;
  delay?: number;
}) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A8CC] overflow-hidden shadow-[0_2px_12px_rgba(3,58,105,0.04)] hover:shadow-[0_16px_36px_rgba(3,58,105,0.1)] transition-all duration-300 flex flex-col justify-between"
    >
      {/* Full-width Edge-to-Edge Image */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#033a69]/30 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Eyebrow & Delivery Meta Row */}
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
          <h3 className="text-base sm:text-lg font-bold text-[#033A69] group-hover:text-[#00A8CC] transition-colors duration-200 leading-snug mb-2.5">
            {item.title}
          </h3>

          {/* Summary */}
          <p className="text-xs sm:text-[13px] text-[#5A6E85] leading-relaxed font-normal mb-5">
            {item.summary}
          </p>
        </div>

        {/* Single Action Button */}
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
  );
}

export default function StaticSolutions() {
  return (
    <section
      id="what-we-offer"
      className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          data-aos="fade-up"
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              WHAT WE OFFER
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Static Website Solutions for Every Business
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            Tailored, production-ready web engineering designed specifically for your industry and commercial goals.
          </p>
        </div>

        {/* Top Row: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {solutions.slice(0, 3).map((item, idx) => (
            <SolutionCard key={item.id} item={item} delay={idx * 80} />
          ))}
        </div>

        {/* Bottom Row: 2 Centered Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 sm:gap-8">
          {solutions.slice(3, 5).map((item, idx) => (
            <SolutionCard key={item.id} item={item} delay={(idx + 3) * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
