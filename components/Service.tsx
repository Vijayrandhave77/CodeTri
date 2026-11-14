"use client";

import Link from "next/link";
import { Command, AppWindow, Component, Asterisk, Move } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const services = [
  {
    title: "Web Development",
    desc: "Fast, responsive and conversion-focused websites built to make your brand stand out.",
    icon: Command,
    link: "/website-development-company-in-indore",
  },
  {
    title: "Mobile App Development",
    desc: "Intuitive mobile experiences that keep your customers connected wherever they go.",
    icon: AppWindow,
    link: "/mobile-app",
  },
  {
    title: "Custom Software",
    desc: "Purpose-built digital systems designed around your workflows, teams and goals.",
    icon: Component,
    link: "/dynamic-website",
  },
  {
    title: "AI & Automation",
    desc: "Smart automation and AI solutions that eliminate manual work and accelerate business growth.",
    icon: Asterisk,
    link: "/contact",
  },
  {
    title: "UI/UX Design",
    desc: "Human-centered design that turns complex digital interactions into simple, engaging journeys.",
    icon: Move,
    link: "/logo-&-graphic-design",
  },
  {
    title: "WordPress & E-commerce",
    desc: "Custom WordPress builds and scalable e-commerce stores engineered for seamless online selling.",
    isWIcon: true,
    link: "/wordpress-development",
  },
];

export default function ServicesUI() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#FAFCFE] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Compact, Clean Section Header */}
        <div data-aos="fade-up" className="mb-8 sm:mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-4 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.18em] uppercase">
              WHAT WE DELIVER
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#0B2545] tracking-tight leading-[1.18]">
            Transforming Ideas Into{" "}
            <span className="text-[#00A8CC]">Scalable Solutions.</span>
          </h2>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.link}
                data-aos="fade-up"
                data-aos-delay={index * 60}
                className="group relative rounded-2xl bg-white border border-[#E5E9F0] p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_4px_20px_rgba(11,37,69,0.03)] hover:shadow-[0_16px_36px_rgba(11,37,69,0.08)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
              >
                {/* Top-Right Soft Cyan Decorative Corner Arc */}
                <div
                  className="absolute -top-10 -right-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E5F5FB] pointer-events-none transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Icon Box */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#E5F5FB] flex items-center justify-center text-[#00A8CC] mb-5 transition-all duration-300 group-hover:bg-[#00A8CC] group-hover:text-white shadow-2xs">
                    {item.isWIcon ? (
                      <span className="font-bold text-xl leading-none font-sans">
                        W
                      </span>
                    ) : Icon ? (
                      <Icon size={21} strokeWidth={2.2} />
                    ) : null}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B2545] mb-2.5 leading-snug group-hover:text-[#00A8CC] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#64748B] text-xs sm:text-[13.5px] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div className="relative z-10 mt-5 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00A8CC] group-hover:text-[#0B2545] transition-colors">
                    <span>Explore service</span>
                    <FiArrowUpRight className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
