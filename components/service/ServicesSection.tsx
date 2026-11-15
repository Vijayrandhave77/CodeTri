"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  Smartphone,
  Layers,
  ShoppingBag,
  Palette,
  Sparkles,
} from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  subServices: string[];
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  href: string;
  badge?: string;
  glowColor: string;
}

const coreServices: ServiceItem[] = [
  {
    number: "01",
    title: "Web Development",
    description: "Fast, secure, and conversion-optimized websites and web apps engineered with modern architectures.",
    subServices: ["Business Websites", "Web Applications", "Responsive Sites"],
    icon: Globe,
    href: "/website-development-company-in-indore",
    badge: "Core",
    glowColor: "group-hover:shadow-[0_20px_45px_rgba(0,168,204,0.15)]",
  },
  {
    number: "02",
    title: "Mobile App Development",
    description: "High-performance native and cross-platform mobile apps for iOS and Android built for seamless retention.",
    subServices: ["Android Apps", "iOS Apps", "Cross-Platform"],
    icon: Smartphone,
    href: "/mobile-app",
    glowColor: "group-hover:shadow-[0_20px_45px_rgba(3,58,105,0.15)]",
  },
  {
    number: "03",
    title: "Custom Software",
    description: "Purpose-built business platforms, admin portals, and cloud dashboards tailored to your workflows.",
    subServices: ["Admin Panels", "Dashboards", "Management Systems"],
    icon: Layers,
    href: "/dynamic-website",
    glowColor: "group-hover:shadow-[0_20px_45px_rgba(2,132,199,0.15)]",
  },
  {
    number: "04",
    title: "WordPress & E-commerce",
    description: "Custom WooCommerce storefronts and bespoke WordPress CMS solutions designed for speed and sales.",
    subServices: ["WordPress Themes", "WooCommerce", "Online Stores"],
    icon: ShoppingBag,
    href: "/wordpress-development",
    badge: "Popular",
    glowColor: "group-hover:shadow-[0_20px_45px_rgba(11,37,69,0.15)]",
  },
  {
    number: "05",
    title: "UI/UX Design",
    description: "Human-centric Figma design systems, intuitive wireframes, and interactive clickable prototypes.",
    subServices: ["UI Design", "App UX", "Figma Prototyping"],
    icon: Palette,
    href: "/logo-&-graphic-design",
    glowColor: "group-hover:shadow-[0_20px_45px_rgba(14,165,233,0.15)]",
  },
  {
    number: "06",
    title: "AI Development",
    description: "Smart automation features, custom AI chatbots, and workflow integrations that multiply efficiency.",
    subServices: ["AI Features", "Smart Chatbots", "Automation"],
    icon: Sparkles,
    href: "/contact",
    badge: "Next-Gen",
    glowColor: "group-hover:shadow-[0_20px_45px_rgba(0,168,204,0.18)]",
  },
];

export default function ServicesSection() {
  return (
    <section id="core-services" className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden scroll-mt-12">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="max-w-2xl mb-12 sm:mb-14">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              OUR CORE SERVICES
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Comprehensive Digital Capabilities
          </h2>

          <p className="text-[#5A6E85] text-sm sm:text-base mt-2 font-normal">
            Six focused engineering disciplines built to launch and scale your digital products.
          </p>
        </div>

        {/* 6 Services Grid with Elevated Hover Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {coreServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={service.href}
                data-aos="fade-up"
                data-aos-delay={index * 60}
                className={`group relative bg-[#F8FAFC] hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-[#00A8CC]/60 transition-all duration-400 shadow-[0_4px_18px_rgba(3,58,105,0.02)] flex flex-col justify-between hover:-translate-y-2 cursor-pointer overflow-hidden ${service.glowColor}`}
              >
                <div>
                  {/* Card Header Row: Icon + Number */}
                  <div className="flex items-center justify-between mb-5">
                    {/* Animated Icon Container */}
                    <div className="w-13 h-13 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-center text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white group-hover:border-[#033a69] transition-all duration-300 shadow-2xs group-hover:scale-110 group-hover:-rotate-6">
                      <Icon size={24} strokeWidth={2.2} />
                    </div>

                    <div className="flex items-center gap-2">
                      {service.badge && (
                        <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#b0e0e9]/40 text-[#033a69] border border-[#033a69]/10 group-hover:bg-[#00A8CC]/15 group-hover:border-[#00A8CC]/30 transition-colors">
                          {service.badge}
                        </span>
                      )}
                      <span className="text-xl font-black text-slate-300 group-hover:text-[#00A8CC] transition-all duration-300 font-mono group-hover:scale-110 inline-block">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#033a69] mb-2 group-hover:text-[#00A8CC] transition-colors">
                    {service.title}
                  </h3>

                  {/* Concise 1-Line Description */}
                  <p className="text-[#5A6E85] text-xs sm:text-[13.5px] leading-relaxed mb-5 font-normal">
                    {service.description}
                  </p>

                  {/* Sleek Sub-service Pills (No heavy bullet list) */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {service.subServices.map((sub, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-slate-200/80 text-slate-600 group-hover:bg-[#EEF8FC] group-hover:text-[#033a69] group-hover:border-[#00A8CC]/30 transition-all duration-200"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Row with Expanding Pill on Hover */}
                <div className="pt-3.5 border-t border-slate-200/70 mt-auto flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#033a69] group-hover:text-[#00A8CC] transition-colors">
                  <span>Explore Service</span>
                  <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white group-hover:border-[#033a69] group-hover:scale-110 transition-all duration-300">
                    <FiArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
