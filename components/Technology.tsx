"use client";

import React, { useState } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiKubernetes,
  SiAmazonwebservices,
  SiGraphql,
  SiFlutter,
  SiFigma,
  SiGit,
} from "react-icons/si";
import { Cpu, Zap, ShieldCheck, TrendingUp, CheckCircle2 } from "lucide-react";

interface TechItem {
  name: string;
  category: "frontend" | "backend" | "database" | "cloud" | "mobile";
  categoryLabel: string;
  description: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  iconColor: string;
  badge: string;
}

const technologies: TechItem[] = [
  // FRONTEND
  {
    name: "Next.js",
    category: "frontend",
    categoryLabel: "Frontend & UI",
    description: "Server-side rendering, App Router, and search engine optimized web platforms.",
    icon: SiNextdotjs,
    iconColor: "#000000",
    badge: "Core Framework",
  },
  {
    name: "React",
    category: "frontend",
    categoryLabel: "Frontend & UI",
    description: "Component-driven reactive user interfaces with sub-second responsiveness.",
    icon: SiReact,
    iconColor: "#149ECA",
    badge: "UI Architecture",
  },
  {
    name: "TypeScript",
    category: "frontend",
    categoryLabel: "Frontend & UI",
    description: "Strict static typing ensuring robust codebases and eliminating runtime defects.",
    icon: SiTypescript,
    iconColor: "#3178C6",
    badge: "Type Safety",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    categoryLabel: "Frontend & UI",
    description: "Utility-first design systems delivering modern, lightweight, responsive styling.",
    icon: SiTailwindcss,
    iconColor: "#06B6D4",
    badge: "Styling & UX",
  },

  // BACKEND
  {
    name: "Node.js",
    category: "backend",
    categoryLabel: "Backend & APIs",
    description: "Event-driven, high-concurrency JavaScript runtime powering resilient backends.",
    icon: SiNodedotjs,
    iconColor: "#5FA04E",
    badge: "High Throughput",
  },
  {
    name: "Python",
    category: "backend",
    categoryLabel: "Backend & APIs",
    description: "Clean, versatile language used for automation, data processing, and AI services.",
    icon: SiPython,
    iconColor: "#3776AB",
    badge: "Data & Automation",
  },
  {
    name: "GraphQL",
    category: "backend",
    categoryLabel: "Backend & APIs",
    description: "Declarative API query language minimizing payload size and network round-trips.",
    icon: SiGraphql,
    iconColor: "#E10098",
    badge: "Flexible APIs",
  },
  {
    name: "Git",
    category: "backend",
    categoryLabel: "Backend & APIs",
    description: "Enterprise version control with branch protection and collaborative workflows.",
    icon: SiGit,
    iconColor: "#F05032",
    badge: "Version Control",
  },

  // DATABASE
  {
    name: "PostgreSQL",
    category: "database",
    categoryLabel: "Database & Storage",
    description: "ACID-compliant relational database engineered for complex schemas and scale.",
    icon: SiPostgresql,
    iconColor: "#4169E1",
    badge: "Relational DB",
  },
  {
    name: "MongoDB",
    category: "database",
    categoryLabel: "Database & Storage",
    description: "Document-oriented NoSQL database optimized for rapid schema iteration and scale.",
    icon: SiMongodb,
    iconColor: "#47A248",
    badge: "NoSQL DB",
  },
  {
    name: "Redis",
    category: "database",
    categoryLabel: "Database & Storage",
    description: "In-memory caching and session store delivering ultra-low sub-millisecond latency.",
    icon: SiRedis,
    iconColor: "#DC382D",
    badge: "High-Speed Cache",
  },

  // CLOUD & DEVOPS
  {
    name: "AWS Cloud",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    description: "Scalable cloud infrastructure (S3, EC2, Lambda) configured for 99.9% uptime.",
    icon: SiAmazonwebservices,
    iconColor: "#FF9900",
    badge: "Cloud Hosting",
  },
  {
    name: "Docker",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    description: "Containerization guaranteeing parity between local development and production.",
    icon: SiDocker,
    iconColor: "#2496ED",
    badge: "Containerization",
  },
  {
    name: "Kubernetes",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    description: "Automated container orchestration, dynamic auto-scaling, and self-healing nodes.",
    icon: SiKubernetes,
    iconColor: "#326CE5",
    badge: "Orchestration",
  },

  // MOBILE & DESIGN
  {
    name: "Flutter",
    category: "mobile",
    categoryLabel: "Mobile & Design",
    description: "Cross-platform mobile development delivering native performance for iOS and Android.",
    icon: SiFlutter,
    iconColor: "#02569B",
    badge: "Mobile Apps",
  },
  {
    name: "Figma",
    category: "mobile",
    categoryLabel: "Mobile & Design",
    description: "Collaborative interface design systems, interactive prototypes, and UX testing.",
    icon: SiFigma,
    iconColor: "#F24E1E",
    badge: "Design Systems",
  },
];

const categories = [
  { id: "all", label: "All Technologies", count: technologies.length },
  { id: "frontend", label: "Frontend & UI", count: technologies.filter((t) => t.category === "frontend").length },
  { id: "backend", label: "Backend & APIs", count: technologies.filter((t) => t.category === "backend").length },
  { id: "database", label: "Database & Cache", count: technologies.filter((t) => t.category === "database").length },
  { id: "cloud", label: "Cloud & DevOps", count: technologies.filter((t) => t.category === "cloud").length },
  { id: "mobile", label: "Mobile & Design", count: technologies.filter((t) => t.category === "mobile").length },
];

export default function Technology() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredTechs =
    activeTab === "all"
      ? technologies
      : technologies.filter((item) => item.category === activeTab);

  return (
    <section className="py-20 md:py-28 bg-[#f8fafc] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14" data-aos="fade-up">
          <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-white text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-slate-200 shadow-2xs">
            <Cpu className="w-3.5 h-3.5 text-[#064268]" />
            Core Technology Stack
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#064268] tracking-tight leading-tight mb-4">
            Technologies We Build With
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Handpicked battle-tested frameworks, modern databases, and scalable cloud architectures chosen for long-term stability and performance.
          </p>
        </div>

        {/* Category Tabs Filter */}
        <div data-aos="fade-up" className="flex items-center justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs overflow-x-auto max-w-full no-scrollbar gap-1">
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  type="button"
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors duration-150 flex items-center gap-2 ${
                    isActive
                      ? "bg-[#064268] text-white"
                      : "text-slate-600 hover:text-[#064268] hover:bg-slate-50"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {filteredTechs.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 50}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-[#064268] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Icon and Category Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                      <Icon
                        className="text-2xl"
                        style={{ color: tech.iconColor }}
                      />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                      {tech.badge}
                    </span>
                  </div>

                  {/* Name and Description */}
                  <h3 className="text-lg font-bold text-[#064268] mb-1.5">
                    {tech.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {tech.description}
                  </p>
                </div>

                {/* Footer Tag */}
                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-400">
                    {tech.categoryLabel}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Architecture Standards (Clean Solid Navy) */}
        <div
          data-aos="fade-up"
          className="p-8 sm:p-10 rounded-3xl bg-[#064268] text-white border border-[#085282] shadow-lg"
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block py-1 px-3.5 rounded-full bg-white/10 text-white text-[11px] font-bold tracking-widest uppercase mb-3 border border-white/15">
              Engineering Principles
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
              How We Build for Scalability & Reliability
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 rounded-2xl bg-[#084f7c] border border-white/10">
              <Zap className="w-5 h-5 text-amber-300 mb-3" />
              <h4 className="font-bold text-white text-base mb-1">
                Sub-Second Speed
              </h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                Server-side rendering, code-splitting, and asset compression for top Core Web Vitals.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#084f7c] border border-white/10">
              <ShieldCheck className="w-5 h-5 text-emerald-400 mb-3" />
              <h4 className="font-bold text-white text-base mb-1">
                Enterprise Security
              </h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                Strict TypeScript typing, encrypted data stores, and OWASP-compliant API protections.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#084f7c] border border-white/10">
              <TrendingUp className="w-5 h-5 text-cyan-300 mb-3" />
              <h4 className="font-bold text-white text-base mb-1">
                99.9% Cloud Uptime
              </h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                Auto-scaling clusters, redundant cloud backups, and sub-100ms API response latency.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#084f7c] border border-white/10">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 mb-3" />
              <h4 className="font-bold text-white text-base mb-1">
                Zero Technical Debt
              </h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                Clean modular architecture, documented codebases, and automated CI/CD test suites.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
