"use client";

import Link from "next/link";
import {
  FaUsers,
  FaBullhorn,
  FaBagShopping,
  FaClapperboard,
  FaBuildingColumns,
  FaBuilding,
  FaGraduationCap,
  FaPlaneDeparture,
  FaHandHoldingHeart,
  FaTicket,
  FaUtensils,
  FaUserTie,
} from "react-icons/fa6";

const industries = [
  {
    name: "Social Networking",
    icon: FaUsers,
    bg: "bg-[#E6F7FA]",
  },
  {
    name: "Digital Marketing",
    icon: FaBullhorn,
    bg: "bg-[#EDF5FA]",
  },
  {
    name: "Ecommerce Development",
    icon: FaBagShopping,
    bg: "bg-[#E2F7F2]",
  },
  {
    name: "Video Service",
    icon: FaClapperboard,
    bg: "bg-[#E8F1F7]",
  },
  {
    name: "Banking Service",
    icon: FaBuildingColumns,
    bg: "bg-[#EAF7FA]",
  },
  {
    name: "Enterprise Service",
    icon: FaBuilding,
    bg: "bg-[#E3EFF7]",
  },
  {
    name: "Education Service",
    icon: FaGraduationCap,
    bg: "bg-[#EAF2FC]",
  },
  {
    name: "Tour and Travels",
    icon: FaPlaneDeparture,
    bg: "bg-[#E5F7F0]",
  },
  {
    name: "Health Service",
    icon: FaHandHoldingHeart,
    bg: "bg-[#DEF4F8]",
  },
  {
    name: "Event & Ticket",
    icon: FaTicket,
    bg: "bg-[#E9F3FA]",
  },
  {
    name: "Restaurant Service",
    icon: FaUtensils,
    bg: "bg-[#F2F8FD]",
  },
  {
    name: "Business Consultant",
    icon: FaUserTie,
    bg: "bg-[#E7F5F8]",
  },
];

export default function Industries() {
  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      {/* Subtle background ambient glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#64bcd0]/15 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#064268]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN: Headings & Intro */}
          <div data-aos="fade-right" className="lg:col-span-5 text-left">
            {/* Badge: Industries We Work For */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#64bcd0]/40 shadow-xs text-[#064268] text-xs sm:text-sm font-semibold tracking-wide mb-4">
              <span className="text-sm text-[#64bcd0]">★</span>
              <span>Industries We Work For</span>
            </div>

            {/* Heading: 2 Colors (#064268 & #64bcd0) */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#064268] tracking-tight leading-[1.2]">
              Helping Businesses in
              <span className="text-[#64bcd0]"> All Domains</span>
            </h2>

            {/* Decorative Underline Bar */}
            <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#064268] to-[#64bcd0]" />

            {/* Subtitle / Description */}
            <p className="text-slate-600 mt-6 text-base sm:text-lg leading-relaxed font-normal max-w-lg">
              Successfully delivered digital products across diverse business verticals with modern, secure, and scalable technology solutions tailored to your unique market needs.
            </p>

            {/* CTA Button */}
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white bg-[#064268] hover:bg-[#084d79] shadow-[0_8px_20px_rgba(6,66,104,0.2)] hover:shadow-[0_12px_25px_rgba(6,66,104,0.3)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Discuss Your Industry</span>
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: 4x3 Grid of Industry Cards */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-4.5">
              {industries.map((item, index) => {
                const Icon = item.icon;
                // Asymmetric leaf/pebble alternating corners matching screenshot exactly:
                // Row and Col checkerboard pattern
                const isTypeA =
                  (Math.floor(index / 4) + (index % 4)) % 2 === 0;
                const roundedClass = isTypeA
                  ? "rounded-tl-[28px] sm:rounded-tl-[36px] rounded-br-[28px] sm:rounded-br-[36px] rounded-tr-[10px] sm:rounded-tr-[12px] rounded-bl-[10px] sm:rounded-bl-[12px]"
                  : "rounded-tr-[28px] sm:rounded-tr-[36px] rounded-bl-[28px] sm:rounded-bl-[36px] rounded-tl-[10px] sm:rounded-tl-[12px] rounded-br-[10px] sm:rounded-br-[12px]";

                return (
                  <div
                    key={item.name}
                    className={`relative ${item.bg} ${roundedClass} border-2 border-transparent hover:border-[#064268] p-4 sm:p-5 flex flex-col items-center justify-center text-center min-h-[135px] sm:min-h-[150px] shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_28px_rgba(6,66,104,0.16)] hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer`}
                  >
                    {/* Industry Icon */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 mb-2.5 sm:mb-3 flex items-center justify-center text-[#064268] group-hover:text-[#64bcd0] group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>

                    {/* Industry Label */}
                    <h3 className="text-xs sm:text-[13px] font-bold text-[#064268] leading-tight line-clamp-2 px-1">
                      {item.name}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
