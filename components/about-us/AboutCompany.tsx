"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Rocket, Building2, Globe2, Code2, Terminal, CheckCircle2, Cpu } from "lucide-react";

const audiences = [
  {
    icon: Rocket,
    title: "Startups & Founders",
    desc: "Turning concepts and wireframes into reliable, production-ready MVPs for founders across India and globally.",
    badge: "MVP & Scale",
  },
  {
    icon: Building2,
    title: "Growing Businesses",
    desc: "Modernizing legacy systems, automating workflows, and engineering custom cloud portals for regional and overseas enterprises.",
    badge: "Automation & Cloud",
  },
  {
    icon: Globe2,
    title: "Digital Brands & Global Teams",
    desc: "Building high-speed, SEO-optimized web and mobile apps that convert international visitors into paying clients.",
    badge: "Enterprise Web",
  },
];

const stats = [
  { value: "5+", label: "Years Team Experience", href: "/about" },
  { value: "5", label: "Projects Shipped", href: "/portfolio" },
  { value: "24h", label: "Average Response", href: "/contact" },
];

const AboutCompany = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20">
        
        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div data-aos="fade-right">
            {/* Section Eyebrow Tag */}
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                OUR STORY & PHILOSOPHY
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight leading-[1.18] mb-5">
              Honest Code.{" "}
              <span className="text-[#00A8CC]">Global Digital Solutions.</span>
            </h2>

            <p className="text-[#5A6E85] text-sm sm:text-base leading-relaxed mb-4">
              Headquartered in Indore, <strong className="text-[#033a69]">Kodetri Technologies</strong> is an IT services and digital product studio. We help visionary founders, local enterprises in Madhya Pradesh, and global businesses in the US, UK, and UAE turn ambitious ideas into dependable software without technical friction.
            </p>

            <p className="text-[#5A6E85] text-sm sm:text-base leading-relaxed mb-6">
              We are a dedicated team of software engineers, UI/UX designers, and cloud architects. Whether you require a <Link href="/website-development-company-in-indore" className="text-[#00A8CC] font-semibold hover:text-[#033a69] transition-colors">high-converting website in Indore</Link>, scalable <Link href="/services" className="text-[#00A8CC] font-semibold hover:text-[#033a69] transition-colors">custom software solutions</Link>, or a cross-platform <Link href="/mobile-app" className="text-[#00A8CC] font-semibold hover:text-[#033a69] transition-colors">mobile application</Link>, we manage the full development lifecycle from architecture to launch.
            </p>

            {/* Inline Stats with elevated hover design */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-slate-200/80 mb-8">
              {stats.map((s, idx) => (
                <Link
                  key={idx}
                  href={s.href}
                  className="p-3.5 sm:p-4 rounded-2xl bg-[#F8FAFC] hover:bg-white hover:-translate-y-1 border border-slate-200/80 hover:border-[#00A8CC]/50 shadow-[0_2px_10px_rgba(3,58,105,0.02)] hover:shadow-[0_10px_25px_rgba(3,58,105,0.08)] transition-all duration-300 group block"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-[#033a69] group-hover:text-[#00A8CC] transition-colors duration-300 font-mono">
                    {s.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#5A6E85] font-medium mt-1 group-hover:text-[#033a69] transition-colors">
                    {s.label}
                  </div>
                </Link>
              ))}
            </div>

            <div>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#033a69] hover:bg-[#071D37] text-white text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow group"
              >
                <span>Start a conversation</span>
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Sleek Live Code & Architecture Card */}
          <div className="relative group" data-aos="fade-left">
            {/* Ambient tech glow behind card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#033a69]/20 via-[#00A8CC]/20 to-[#b0e0e9]/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-700" />

            <div className="relative rounded-2xl md:rounded-3xl bg-[#031525] border border-[#00A8CC]/25 shadow-2xl overflow-hidden text-left font-mono">
              {/* Window Titlebar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#020d18]/90 border-b border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                  <span className="ml-2 text-[11px] text-gray-300 font-sans font-medium flex items-center gap-1.5">
                    <Terminal size={13} className="text-[#00A8CC]" />
                    kodetri-architecture.ts
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-sans font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Production Ready
                </div>
              </div>

              {/* Code Area */}
              <div className="p-4 sm:p-6 text-xs sm:text-[13px] leading-relaxed overflow-x-auto space-y-1.5 bg-gradient-to-b from-[#031525] to-[#020d18]">
                <div>
                  <span className="text-gray-500">// 1. Studio Identity &amp; Global Reach</span>
                </div>
                <div>
                  <span className="text-[#b0e0e9]">export const</span>{" "}
                  <span className="text-amber-300">kodetriStudio</span> = {"{"}
                </div>
                <div className="pl-4">
                  <span className="text-gray-300">origin:</span>{" "}
                  <span className="text-emerald-300">&quot;Indore, MP, India&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-gray-300">globalClients:</span>{" "}
                  <span className="text-emerald-300">[&quot;India&quot;, &quot;USA&quot;, &quot;UAE&quot;, &quot;UK&quot;]</span>,
                </div>
                <div className="pl-4">
                  <span className="text-gray-300">engineeringStandards:</span> {"{"}
                </div>
                <div className="pl-8">
                  <span className="text-gray-300">architecture:</span>{" "}
                  <span className="text-emerald-300">&quot;Clean, Modular &amp; Type-Safe&quot;</span>,
                </div>
                <div className="pl-8">
                  <span className="text-gray-300">lighthouseSpeed:</span>{" "}
                  <span className="text-[#b0e0e9]">99.8</span>, <span className="text-gray-500">// Ultra Fast</span>
                </div>
                <div className="pl-8">
                  <span className="text-gray-300">seoOptimized:</span>{" "}
                  <span className="text-purple-400">true</span>,
                </div>
                <div className="pl-4">
                  {"}"},
                </div>
                <div>
                  {"};"}
                </div>
              </div>

              {/* Terminal Footer with Live Tech Pills */}
              <div className="bg-[#020d18] px-4 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans">
                <div className="flex items-center gap-2.5 text-gray-300">
                  <span className="flex items-center gap-1 text-[#b0e0e9] font-medium">
                    <Code2 size={13} />
                    <span>Next.js 16 &amp; React Native</span>
                  </span>
                  <span className="text-gray-600 hidden sm:inline">•</span>
                  <span className="text-gray-400 hidden sm:inline">TypeScript</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <CheckCircle2 size={13} />
                  <span>5 Projects Shipped</span>
                </div>
              </div>
            </div>

            {/* Floating Metric Badge */}
            <div className="hidden sm:flex absolute -bottom-3 -right-3 bg-white text-[#033a69] p-2.5 px-3.5 rounded-2xl shadow-xl border border-slate-100 items-center gap-2.5 text-xs font-bold transition-transform duration-300 group-hover:scale-105">
              <div className="w-8 h-8 rounded-xl bg-[#033a69] text-[#00A8CC] flex items-center justify-center shadow-xs">
                <Cpu size={16} />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Engineering Focus</div>
                <div className="text-xs font-extrabold text-[#033a69]">Zero Technical Debt</div>
              </div>
            </div>
          </div>
        </div>

        {/* Who We Help Section */}
        <div className="pt-12 border-t border-slate-200/80" data-aos="fade-up">
          {/* Centered Heading with Consistent Eyebrow */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                WHO WE EMPOWER
              </span>
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight mb-3">
              Built For Every Stage of Growth
            </h3>

            <p className="text-[#5A6E85] text-sm sm:text-base font-normal">
              We tailor our engineering approach to meet the specific operational demands of your business.
            </p>
          </div>

          {/* 3 Audience Cards with Enhanced Hover Animation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {audiences.map((aud, idx) => {
              const Icon = aud.icon;
              return (
                <div
                  key={idx}
                  className="group relative p-7 sm:p-8 rounded-3xl bg-[#F8FAFC] hover:bg-white border border-slate-200/90 hover:border-[#00A8CC] hover:shadow-[0_16px_36px_rgba(3,58,105,0.08)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    {/* Top Row: Icon + Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/90 text-[#033a69] flex items-center justify-center shadow-2xs group-hover:bg-[#033a69] group-hover:text-white group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                        <Icon size={22} />
                      </div>

                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[#033a69] group-hover:bg-[#EEF8FC] group-hover:border-[#00A8CC]/30 transition-colors">
                        {aud.badge}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-[#033a69] mb-2.5 group-hover:text-[#00A8CC] transition-colors duration-300">
                      {aud.title}
                    </h4>

                    <p className="text-[#5A6E85] text-xs sm:text-[13.5px] leading-relaxed font-normal">
                      {aud.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold text-[#033a69] group-hover:text-[#00A8CC] transition-colors">
                    <span>Explore Solutions</span>
                    <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Founder / Team Quote Box */}
        <div
          data-aos="fade-up"
          className="p-7 sm:p-9 rounded-3xl bg-[#EEF8FC] border border-[#b0e0e9]/70 hover:border-[#00A8CC]/40 transition-all duration-300 shadow-2xs"
        >
          <p className="text-[#033a69] text-sm sm:text-base italic leading-relaxed mb-4">
            &ldquo;We started Kodetri Technologies because we love building software that makes a real difference to our clients. When you work with us, you are not just hiring a vendor—you are getting a dedicated technical team that treats your project like its own.&rdquo;
          </p>
          <div className="text-xs font-bold text-[#00A8CC] uppercase tracking-wider">
            — The Engineering Team at Kodetri Technologies, Indore
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutCompany;
