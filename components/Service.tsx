"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FaCode,
  FaMobileScreenButton,
  FaCubes,
  FaRobot,
  FaPalette,
  FaWordpress,
} from "react-icons/fa6";

const services = [
  {
    title: "Web Development",
    desc: "We build responsive, high-performance websites and web applications tailored to your business needs.",
    icon: FaCode,
    link: "/contact",
  },
  {
    title: "Mobile App Development",
    desc: "We create user-friendly mobile applications that deliver seamless experiences across Android and iOS devices.",
    icon: FaMobileScreenButton,
    link: "/contact",
  },
  {
    title: "Custom Software Development",
    desc: "We develop scalable software solutions, admin dashboards, and business systems to streamline your operations.",
    icon: FaCubes,
    link: "/contact",
  },
  {
    title: "AI Development & Integration",
    desc: "We integrate AI-powered chatbots, intelligent tools, and automation to make your business smarter and more efficient.",
    icon: FaRobot,
    link: "/contact",
  },
  {
    title: "UI/UX Design",
    desc: "We design intuitive, visually engaging interfaces that improve user experience and drive customer engagement.",
    icon: FaPalette,
    link: "/contact",
  },
  {
    title: "WordPress & E-commerce",
    desc: "We create easy-to-manage WordPress websites and powerful e-commerce stores that help your business grow online.",
    icon: FaWordpress,
    link: "/contact",
  },
];

export default function ServicesUI() {
  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      {/* Subtle ambient light gradient background decoration */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-[#64bcd0]/10 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-[#064268]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#64bcd0]/40 shadow-xs text-[#064268] text-xs sm:text-sm font-semibold tracking-wide mb-4">
            <span className="text-sm text-[#64bcd0]">★</span>
            <span>What We Offer</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#064268] tracking-tight leading-[1.2]">
            Transforming Ideas Into{" "}
            <span className="text-[#64bcd0]">Scalable Solutions</span>
          </h2>

          <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-[#064268] to-[#64bcd0]" />

          <p className="text-slate-600 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            Empowering startups, SMEs, and enterprises with end-to-end digital engineering and future-ready technology services.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_24px_rgba(6,66,104,0.04)] hover:shadow-[0_20px_40px_rgba(6,66,104,0.12)] p-7 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              >
                {/* Top Border Animated from Left on Hover */}
                <span className="absolute top-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#064268] via-[#64bcd0] to-[#064268] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out pointer-events-none" />

                {/* Bottom Border Animated from Left on Hover */}
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#064268] via-[#64bcd0] to-[#064268] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out delay-75 pointer-events-none" />

                {/* Subtle top-right ambient glow on hover */}
                <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-[#64bcd0]/15 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                <div>
                  {/* Icon Box (Icon turns white on hover) */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#064268]/5 border border-[#064268]/10 group-hover:bg-[#064268] group-hover:border-[#064268] flex items-center justify-center text-[#064268] group-hover:text-white shadow-xs mb-6 transition-all duration-500">
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 group-hover:scale-110 transition-transform duration-500" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-[22px] font-bold text-[#064268] mb-3 leading-snug transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm sm:text-[14.5px] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Link Action */}
                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-2 text-[#064268] font-bold text-sm group-hover:text-[#64bcd0] transition-colors"
                  >
                    <span>Explore Service</span>
                    <span className="w-7 h-7 rounded-full bg-[#064268]/5 flex items-center justify-center text-[#064268] group-hover:bg-[#064268] group-hover:text-white transition-all duration-300 group-hover:translate-x-1">
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
