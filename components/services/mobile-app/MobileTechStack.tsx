"use client";

import React from "react";
import { SiFlutter, SiReact, SiApple, SiAndroid, SiFirebase, SiNodedotjs, SiPostgresql, SiDocker } from "react-icons/si";
import { FiLayers, FiServer, FiLock, FiCpu } from "react-icons/fi";

const techCategories = [
  {
    icon: FiLayers,
    category: "Mobile Frameworks",
    desc: "Single codebase & native high-efficiency runtimes.",
    items: [
      { name: "Flutter & Dart", icon: SiFlutter, tag: "Cross-Platform" },
      { name: "React Native", icon: SiReact, tag: "Cross-Platform" },
      { name: "Swift / SwiftUI", icon: SiApple, tag: "iOS Native" },
      { name: "Kotlin / Compose", icon: SiAndroid, tag: "Android Native" },
    ],
  },
  {
    icon: FiServer,
    category: "Backend & Cloud Architecture",
    desc: "Scalable APIs, automated databases, and auth layers.",
    items: [
      { name: "Node.js & Express", icon: SiNodedotjs, tag: "REST & GraphQL" },
      { name: "Firebase Suite", icon: SiFirebase, tag: "Realtime & Push" },
      { name: "PostgreSQL & Supabase", icon: SiPostgresql, tag: "ACID Database" },
      { name: "Docker & AWS", icon: SiDocker, tag: "Container Deploy" },
    ],
  },
];

export default function MobileTechStack() {
  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs font-bold tracking-[0.2em] uppercase">
              TECHNOLOGY STACK
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
            Modern Mobile Engineering Stacks
          </h2>

          <p className="text-[#5A6E85] text-xs sm:text-sm mt-2 font-normal">
            We build strictly with battle-tested frameworks to guarantee backward compatibility, battery optimization, and low latency.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {techCategories.map((cat, idx) => {
            const CatIcon = cat.icon;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_2px_12px_rgba(3,58,105,0.03)]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF8FC] text-[#033a69] flex items-center justify-center">
                    <CatIcon size={20} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#033a69]">
                      {cat.category}
                    </h3>
                    <p className="text-xs text-[#5A6E85]">{cat.desc}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  {cat.items.map((tech, tIdx) => {
                    const TechIcon = tech.icon;
                    return (
                      <div
                        key={tIdx}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#00A8CC]/50 hover:bg-[#EEF8FC]/30 transition-all duration-200"
                      >
                        <TechIcon size={18} className="text-[#033a69] shrink-0" />
                        <div className="truncate">
                          <div className="text-xs font-bold text-[#033a69] truncate">
                            {tech.name}
                          </div>
                          <div className="text-[10px] text-[#5A6E85] font-medium">
                            {tech.tag}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
