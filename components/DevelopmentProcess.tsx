"use client";
import React from "react";
import { Lightbulb, Layout, Code2, ShieldAlert, Rocket, Headphones } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    subtitle: "Project Planning & Roadmap",
    desc: "We analyze your business objectives, target audience, and competitive landscape to build a bulletproof technical scope and project roadmap.",
    icon: <Lightbulb className="w-6 h-6 text-[#1AA1BF]" />,
    deliverables: ["Requirement Specification", "Architecture Blueprint", "Timeline & Milestones"],
  },
  {
    step: "02",
    title: "UI/UX Design",
    subtitle: "Intuitive & Modern Prototyping",
    desc: "Our design team crafts modern, conversion-focused wireframes and clickable Figma prototypes that provide an effortless user journey.",
    icon: <Layout className="w-6 h-6 text-[#1AA1BF]" />,
    deliverables: ["Interactive Prototypes", "Design System & Tokens", "Mobile-First Layouts"],
  },
  {
    step: "03",
    title: "Agile Development",
    subtitle: "Clean, Scalable Codebase",
    desc: "We engineer your product with modern frameworks (Next.js, React, Node.js), writing clean, modular code with zero technical debt.",
    icon: <Code2 className="w-6 h-6 text-[#1AA1BF]" />,
    deliverables: ["2-Week Sprint Releases", "REST/GraphQL APIs", "Database Optimization"],
  },
  {
    step: "04",
    title: "Quality Assurance",
    subtitle: "Rigorous Multi-Device Testing",
    desc: "Every feature undergoes thorough testing across screen resolutions, browsers, security vectors, and performance benchmarks.",
    icon: <ShieldAlert className="w-6 h-6 text-[#1AA1BF]" />,
    deliverables: ["PageSpeed 90+ Score", "Cross-Browser Compatibility", "Vulnerability Scans"],
  },
  {
    step: "05",
    title: "Deployment & Launch",
    subtitle: "Zero-Downtime Go-Live",
    desc: "We deploy your application to high-performance cloud environments (AWS, Vercel, Cloudflare) with complete SEO and DNS configuration.",
    icon: <Rocket className="w-6 h-6 text-[#1AA1BF]" />,
    deliverables: ["Production CI/CD Setup", "Technical SEO Audit", "SSL & Domain Mapping"],
  },
  {
    step: "06",
    title: "Support & Evolution",
    subtitle: "24/7 Dedicated Maintenance",
    desc: "Our partnership continues after launch with proactive maintenance, security patches, analytics reviews, and continuous feature updates.",
    icon: <Headphones className="w-6 h-6 text-[#1AA1BF]" />,
    deliverables: ["24/7 Uptime Monitoring", "Monthly Backups & Updates", "Feature Enhancements"],
  },
];

export default function DevelopmentProcess() {
  return (
    <section className="relative w-full py-16 md:py-24 bg-white overflow-hidden border-b border-slate-100">
      {/* Decorative gradient accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#1AA1BF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#064268]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs md:text-sm font-bold tracking-[0.18em] uppercase text-[#1AA1BF] mb-2 block">
            — HOW WE DELIVER SUCCESS —
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Our Proven <span className="text-[#064268]">Development Process</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From initial concept to deployment and beyond, we follow a structured, agile development framework that guarantees transparency, rapid turnaround, and measurable business growth.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="relative p-8 rounded-2xl bg-slate-50/70 border border-slate-200/90 hover:bg-white hover:border-[#1AA1BF]/60 hover:shadow-[0_12px_32px_rgba(26,161,191,0.12)] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Step Top Bar */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center group-hover:scale-110 group-hover:border-[#1AA1BF]/30 transition-all duration-300">
                    {item.icon}
                  </div>
                  <span className="text-3xl font-extrabold text-slate-300 group-hover:text-[#1AA1BF] transition-colors font-mono">
                    {item.step}
                  </span>
                </div>

                <div className="text-xs font-bold text-[#1AA1BF] uppercase tracking-wider mb-1">
                  {item.subtitle}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#064268] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="pt-4 border-t border-slate-200/70">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Key Deliverables
                </span>
                <ul className="space-y-1.5">
                  {item.deliverables.map((del, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1AA1BF]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
