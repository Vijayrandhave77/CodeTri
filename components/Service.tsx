"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Website Design & Development",
    desc: "Business websites, corporate websites, landing pages and custom website redesign.",
    image: "/img/services/ill-web-design.svg",
    link: "/static-website",
  },
  {
    title: "WordPress Website Development",
    desc: "Custom WordPress websites, business websites, portfolio websites, theme customization and CMS solutions.",
    image: "/img/services/ill-wordpress.svg",
    link: "/word-press",
  },
  {
    title: "E-commerce Development",
    desc: "Online stores, product catalogues, payment gateway integration and order management.",
    image: "/img/services/ill-ecommerce.svg",
    link: "/dynamic-website",
  },
  {
    title: "Custom Web Application Development",
    desc: "Business portals, admin panels, dashboards, booking systems and custom web platforms.",
    image: "/img/services/ill-web-app.svg",
    link: "/services",
  },
  {
    title: "Mobile App Development",
    desc: "Android apps, iOS apps, cross-platform applications and custom mobile solutions.",
    image: "/img/services/ill-mobile-app.svg",
    link: "/mobile-app",
  },
  {
    title: "AI-Based Platform Development",
    desc: "AI-powered platforms, intelligent business solutions, AI integration and workflow automation.",
    image: "/img/services/ill-ai-platform.svg",
    link: "/services",
  },
  {
    title: "UI/UX Design",
    desc: "Wireframes, prototypes, user-friendly interfaces and responsive design systems.",
    image: "/img/services/ill-ui-ux.svg",
    link: "/logo-&-graphic-design",
  },
  {
    title: "SEO & Website Optimization",
    desc: "On-page SEO, technical SEO, website performance, speed optimization and search ranking improvement.",
    image: "/img/services/ill-seo.svg",
    link: "/services",
  },
];

export default function ServiceUI() {
  return (
    <section className="relative w-full py-14 md:py-18 px-4 sm:px-6 flex flex-col items-center justify-center bg-[#F8FAFC] border-t border-slate-100">
      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto flex flex-col items-center">
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mb-11 md:mb-13 px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-2.5">
            Our Services
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-500 font-normal italic">
            Transforming Ideas Into Scalable Solutions
          </p>
        </div>

        {/* 8 CARDS GRID (4 columns x 2 rows) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 w-full mb-10 md:mb-12">
          {services.map((item, index) => (
            <div
              key={index}
              onClick={() => (window.location.href = item.link)}
              className="group bg-white rounded-[22px] p-[18px] pb-6 flex flex-col items-center text-center border border-slate-100/90 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.06),0_4px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-8px_rgba(0,0,0,0.12)] hover:border-slate-200 hover:-translate-y-2 transition-all duration-300 cursor-pointer relative"
            >
              {/* Card Top Image Thumbnail */}
              <div className="relative w-full h-[155px] rounded-[16px] overflow-hidden mb-[18px] bg-[#091E33]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority={index < 4}
                />
              </div>

              {/* Title */}
              <h3 className="text-[17px] font-bold text-slate-900 mb-2 tracking-tight group-hover:text-[#0D6EFD] transition-colors">
                {item.title}
              </h3>

              {/* Description (Italic style matching demo) */}
              <p className="text-[13px] text-slate-500 italic leading-relaxed mb-5 px-1 min-h-[48px] line-clamp-3">
                {item.desc}
              </p>

              {/* MORE Button */}
              <Link
                href={item.link}
                onClick={(e) => e.stopPropagation()}
                className="mt-auto inline-block text-[11px] font-bold tracking-[0.14em] uppercase text-slate-800 border-b-2 border-slate-800 pb-0.5 group-hover:text-[#0D6EFD] group-hover:border-[#0D6EFD] transition-all"
              >
                MORE
              </Link>
            </div>
          ))}
        </div>

        {/* BOTTOM ACTION BUTTON */}
        <div className="flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-9 py-3.5 rounded-full font-bold text-white text-sm md:text-base bg-[#1AA1BF] hover:bg-[#148A9F] shadow-[0_4px_18px_rgba(26,161,191,0.35)] hover:shadow-[0_8px_26px_rgba(26,161,191,0.5)] transition-all duration-200 group"
          >
            View More Services
            <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
