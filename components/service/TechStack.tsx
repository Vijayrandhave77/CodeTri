"use client";

import React from "react";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiWordpress,
  SiWoocommerce,
  SiFigma,
  SiAdobephotoshop,
  SiAdobeillustrator,
} from "react-icons/si";

interface TechItem {
  name: string;
  category: string;
  icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
  brandColor: string;
}

const row1Technologies: TechItem[] = [
  { name: "React.js", category: "Frontend", icon: SiReact, brandColor: "#61DAFB" },
  { name: "Next.js", category: "Framework", icon: SiNextdotjs, brandColor: "#000000" },
  { name: "JavaScript", category: "Language", icon: SiJavascript, brandColor: "#F7DF1E" },
  { name: "HTML5", category: "Structure", icon: SiHtml5, brandColor: "#E34F26" },
  { name: "CSS3", category: "Styling", icon: SiCss3, brandColor: "#1572B6" },
  { name: "WordPress", category: "CMS", icon: SiWordpress, brandColor: "#21759B" },
  { name: "WooCommerce", category: "E-Commerce", icon: SiWoocommerce, brandColor: "#96588A" },
];

const row2Technologies: TechItem[] = [
  { name: "Node.js", category: "Backend", icon: SiNodedotjs, brandColor: "#5FA04E" },
  { name: "Express.js", category: "API Engine", icon: SiExpress, brandColor: "#000000" },
  { name: "MongoDB", category: "Database", icon: SiMongodb, brandColor: "#47A248" },
  { name: "Figma", category: "UI/UX Design", icon: SiFigma, brandColor: "#F24E1E" },
  { name: "Photoshop", category: "Graphics", icon: SiAdobephotoshop, brandColor: "#31A8FF" },
  { name: "Illustrator", category: "Vector Design", icon: SiAdobeillustrator, brandColor: "#FF9A00" },
];

export default function TechStack() {
  // Seamless duplication for infinite loop
  const row1Items = [...row1Technologies, ...row1Technologies, ...row1Technologies];
  const row2Items = [...row2Technologies, ...row2Technologies, ...row2Technologies];

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      {/* Marquee Keyframe Animations */}
      <style jsx global>{`
        @keyframes tech-marquee-left {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes tech-marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-tech-marquee-left {
          display: flex;
          width: max-content;
          animation: tech-marquee-left 32s linear infinite;
        }
        .animate-tech-marquee-right {
          display: flex;
          width: max-content;
          animation: tech-marquee-right 32s linear infinite;
        }
        .marquee-container:hover .animate-tech-marquee-left,
        .marquee-container:hover .animate-tech-marquee-right {
          animation-play-state: paused;
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-12 sm:mb-14 text-center">
        {/* Section Header */}
        <div data-aos="fade-up" className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              TECHNOLOGIES WE USE
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Battle-Tested Tech Stack
          </h2>

          <p className="text-[#5A6E85] text-sm sm:text-base mt-2 font-normal">
            Modern frameworks, cloud engines, and design suites powering our digital solutions.
          </p>
        </div>
      </div>

      {/* Full-Width Marquee Container with Left & Right Gradient Fade Masks */}
      <div className="relative w-full overflow-hidden marquee-container py-5 sm:py-6 space-y-2 sm:space-y-3">
        {/* Left Fade Mask */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-36 lg:w-48 bg-gradient-to-r from-white via-white/80 to-transparent z-20"
          aria-hidden="true"
        />
        {/* Right Fade Mask */}
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-36 lg:w-48 bg-gradient-to-l from-white via-white/80 to-transparent z-20"
          aria-hidden="true"
        />

        {/* Row 1: Leftward Continuous Marquee */}
        <div className="animate-tech-marquee-left flex gap-4 sm:gap-5 px-3 py-2.5">
          {row1Items.map((tech, idx) => {
            const Icon = tech.icon;

            return (
              <div
                key={`r1-${idx}`}
                className="group flex items-center gap-3.5 px-5 py-3 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-[#00A8CC] transition-all duration-300 shadow-[0_2px_10px_rgba(3,58,105,0.03)] hover:shadow-[0_10px_25px_rgba(3,58,105,0.1)] hover:-translate-y-1.5 shrink-0 cursor-pointer relative hover:z-10"
              >
                <div
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 transition-all duration-300 group-hover:scale-110 shadow-2xs"
                  style={{ color: tech.brandColor }}
                >
                  <Icon size={21} />
                </div>

                <div className="pr-1 text-left">
                  <div className="text-sm font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors whitespace-nowrap">
                    {tech.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium whitespace-nowrap">
                    {tech.category}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Row 2: Rightward Continuous Marquee */}
        <div className="animate-tech-marquee-right flex gap-4 sm:gap-5 px-3 py-2.5">
          {row2Items.map((tech, idx) => {
            const Icon = tech.icon;

            return (
              <div
                key={`r2-${idx}`}
                className="group flex items-center gap-3.5 px-5 py-3 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-[#00A8CC] transition-all duration-300 shadow-[0_2px_10px_rgba(3,58,105,0.03)] hover:shadow-[0_10px_25px_rgba(3,58,105,0.1)] hover:-translate-y-1.5 shrink-0 cursor-pointer relative hover:z-10"
              >
                <div
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 transition-all duration-300 group-hover:scale-110 shadow-2xs"
                  style={{ color: tech.brandColor }}
                >
                  <Icon size={21} />
                </div>

                <div className="pr-1 text-left">
                  <div className="text-sm font-bold text-[#033a69] group-hover:text-[#00A8CC] transition-colors whitespace-nowrap">
                    {tech.name}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium whitespace-nowrap">
                    {tech.category}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
