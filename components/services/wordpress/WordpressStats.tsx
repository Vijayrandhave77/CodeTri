"use client";

import React from "react";
import { FiCheckCircle, FiZap, FiAward, FiShield } from "react-icons/fi";

const stats = [
  {
    icon: FiCheckCircle,
    value: "150+",
    label: "WordPress Projects Delivered",
  },
  {
    icon: FiZap,
    value: "<1.2s",
    label: "Average Page Load Speed",
  },
  {
    icon: FiAward,
    value: "100/100",
    label: "Core Web Vitals Pass Rate",
  },
  {
    icon: FiShield,
    value: "0%",
    label: "Vulnerability Incident Rate",
  },
];

export default function WordpressStats() {
  return (
    <section className="py-14 sm:py-16 bg-[#EEF8FC]/40 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="group relative bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 hover:border-[#00A8CC] transition-all duration-300 hover:-translate-y-1.5 shadow-[0_2px_10px_rgba(3,58,105,0.03)] hover:shadow-[0_16px_32px_rgba(3,58,105,0.08)] flex flex-col items-center text-center overflow-hidden"
              >
                {/* Bottom Accent Hover Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#033a69] to-[#00A8CC] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-xl bg-[#EEF8FC] text-[#033a69] group-hover:bg-[#033a69] group-hover:text-white transition-all duration-300 flex items-center justify-center mb-4">
                  <Icon size={22} className="transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Uniform Stat Value */}
                <div className="text-2xl sm:text-3xl font-extrabold text-[#033a69] group-hover:text-[#00A8CC] transition-colors duration-200 mb-1.5">
                  {stat.value}
                </div>

                {/* Label */}
                <div className="text-xs sm:text-[13px] font-semibold text-[#5A6E85]">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
