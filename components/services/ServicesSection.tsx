"use client";
import React from "react";
import {
  Monitor,
  Code2,
  Smartphone,
  Globe,
  Palette,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Static Website Development",
    description: "Blazing fast, secure, and SEO-optimized static sites that deliver an exceptional user experience and instant load times.",
    icon: Globe,
    href: "/static-website",
  },
  {
    title: "Web Application Development",
    description: "Scalable and robust full-stack web applications built with modern frameworks to solve complex business challenges.",
    icon: Code2,
    href: "/dynamic-website",
  },
  {
    title: "Mobile App Development",
    description: "High-performance native and cross-platform mobile apps that provide seamless functionality across all devices.",
    icon: Smartphone,
    href: "/mobile-app",
  },
  {
    title: "WordPress Development",
    description: "Custom WordPress themes and plugins designed to give you full control over your content with ease of management.",
    icon: Monitor,
    href: "/wordpress-development",
  },
  {
    title: "Web Development in Indore",
    description: "Top-rated custom website design, e-commerce portals, and modern web apps built specifically for Indore businesses and startups.",
    icon: Globe,
    href: "/website-development-company-in-indore",
  },
  {
    title: "UI / UX Design",
    description: "User-centric design strategies that combine aesthetics with functionality to create intuitive and engaging digital journeys.",
    icon: Palette,
    href: "/logo-&-graphic-design",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            OUR EXPERTISE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6 text-center">
            What We <span className="text-[#4DB7FF]">Provide</span>
          </h2>
          <div className="w-24 h-1.5 bg-[#064268] mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-x-12 lg:gap-x-16 gap-y-16">
          {services.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_50px_rgba(6,66,104,0.12)] transition-all duration-500 hover:-translate-y-2 relative flex flex-col items-start text-left pt-20"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Hover Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-[#064268] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-3xl"></div>

              {/* Icon Container */}
              <div className="absolute -top-6 left-10 w-16 h-16 bg-white rounded-2xl shadow-lg shadow-[#4DB7FF]/10 flex items-center justify-center text-[#4DB7FF] group-hover:bg-[#064268] group-hover:text-white transition-all duration-500 overflow-hidden border border-gray-50 z-20">
                <item.icon size={28} />
              </div>

              <h3 className="text-xl font-bold text-[#064268] mb-4 group-hover:text-[#4DB7FF] transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-10 flex-grow">
                {item.description}
              </p>

              <Link
                href={item.href}
                className="inline-flex items-center gap-2 text-[#064268] font-bold text-xs uppercase tracking-widest group/link transition-all hover:gap-3 hover:text-[#4DB7FF]"
              >
                Learn More
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover/link:bg-[#0D6EFD] group-hover/link:text-white transition-all duration-300">
                  <ArrowRight size={14} />
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
