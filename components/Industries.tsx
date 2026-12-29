"use client";

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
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
    name: "Social & Community",
    icon: FaUsers,
  },
  {
    name: "Digital Marketing",
    icon: FaBullhorn,
  },
  {
    name: "E-Commerce & Retail",
    icon: FaBagShopping,
  },
  {
    name: "Media & Streaming",
    icon: FaClapperboard,
  },
  {
    name: "FinTech & Banking",
    icon: FaBuildingColumns,
  },
  {
    name: "Enterprise SaaS",
    icon: FaBuilding,
  },
  {
    name: "EdTech & Learning",
    icon: FaGraduationCap,
  },
  {
    name: "Travel & Logistics",
    icon: FaPlaneDeparture,
  },
  {
    name: "Healthcare & MedTech",
    icon: FaHandHoldingHeart,
  },
  {
    name: "Events & Ticketing",
    icon: FaTicket,
  },
  {
    name: "Restaurant & Food",
    icon: FaUtensils,
  },
  {
    name: "Business Consulting",
    icon: FaUserTie,
  },
];

export default function Industries() {
  return (
    <section className="relative py-14 lg:py-20 bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN: Headings & Intro */}
          <div data-aos="fade-right" className="lg:col-span-5 text-left">
            {/* Tag / Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                INDUSTRIES WE EMPOWER
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0B2545] tracking-tight leading-[1.18] mb-4">
              Helping Businesses in
              <br />
              <span className="text-[#00A8CC]">All Domains.</span>
            </h2>

            {/* Subtitle / Description */}
            <p className="text-[#5A6E85] text-sm sm:text-base leading-relaxed font-normal max-w-lg mb-8">
              Successfully delivered digital products across diverse business
              verticals with modern, secure, and scalable technology solutions
              tailored to your unique market needs.
            </p>

            {/* CTA Button */}
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B2545] hover:bg-[#071D37] text-white text-sm sm:text-base font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow group"
              >
                <span>Discuss Your Industry</span>
                <FiArrowUpRight className="text-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: 4x3 Grid of Clean Modern Industry Cards */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
              {industries.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.name}
                    className="relative bg-[#FAFCFE] hover:bg-white rounded-2xl border border-[#E5E9F0] hover:border-[#00A8CC]/40 p-4 sm:p-4.5 flex flex-col items-center justify-center text-center min-h-[125px] sm:min-h-[135px] shadow-[0_4px_16px_rgba(11,37,69,0.02)] hover:shadow-[0_12px_28px_rgba(11,37,69,0.08)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                  >
                    {/* Industry Icon Box */}
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#E5F5FB] group-hover:bg-[#00A8CC] mb-2.5 flex items-center justify-center text-[#00A8CC] group-hover:text-white transition-all duration-300 shadow-2xs">
                      <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    {/* Industry Label */}
                    <h3 className="text-xs sm:text-[12.5px] font-bold text-[#0B2545] group-hover:text-[#00A8CC] leading-snug line-clamp-2 px-1 transition-colors">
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
