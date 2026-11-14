"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Rocket, Building2, Globe2, Code2, Terminal, CheckCircle2, Cpu } from "lucide-react";

const audiences = [
  {
    icon: Rocket,
    title: "Startups & Founders",
    desc: "Turning concepts and wireframes into reliable, production-ready MVPs for founders across India and globally.",
  },
  {
    icon: Building2,
    title: "Growing Businesses",
    desc: "Modernizing legacy systems, automating workflows, and engineering custom cloud portals for regional and overseas enterprises.",
  },
  {
    icon: Globe2,
    title: "Digital Brands & Global Teams",
    desc: "Building high-speed, SEO-optimized web and mobile apps that convert international visitors into paying clients.",
  },
];

const stats = [
  { value: "5+", label: "Years Experience", href: "/about" },
  { value: "150+", label: "Projects Shipped", href: "/portfolio" },
  { value: "24h", label: "Average Response", href: "/contact" },
];

const AboutCompany = () => {
  return (
    <section className="py-12 md:py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto space-y-12 md:space-y-16">
        
        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#064268] leading-tight mb-4">
              Honest Code. <span className="text-[#4DB7FF]">Global Digital Solutions.</span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3">
              Headquartered in Indore, <strong className="text-[#064268]">Kodetri Technologies</strong> is an IT services and digital product studio. We help visionary founders, local enterprises in Madhya Pradesh, and global businesses in the US, UK, and UAE turn ambitious ideas into dependable software without technical friction.
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-5">
              We are a dedicated team of software engineers, UI/UX designers, and cloud architects. Whether you require a <Link href="/website-development-company-in-indore" className="text-[#064268] font-semibold hover:text-[#4DB7FF] transition-colors">high-converting website in Indore</Link>, scalable <Link href="/services" className="text-[#064268] font-semibold hover:text-[#4DB7FF] transition-colors">custom software solutions</Link>, or a cross-platform <Link href="/mobile-app" className="text-[#064268] font-semibold hover:text-[#4DB7FF] transition-colors">mobile application</Link>, we manage the full development lifecycle from architecture to launch.
            </p>

            {/* Inline Stats with subtle hover lift */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-gray-100 mb-6">
              {stats.map((s, idx) => (
                <Link
                  key={idx}
                  href={s.href}
                  className="p-3 rounded-xl bg-gray-50/70 hover:bg-[#4DB7FF]/10 hover:-translate-y-0.5 border border-transparent hover:border-[#4DB7FF]/20 transition-all duration-300 group block"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-[#064268] group-hover:text-[#4DB7FF] transition-colors duration-300">
                    {s.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-gray-500 font-medium mt-0.5 group-hover:text-gray-700 transition-colors">
                    {s.label}
                  </div>
                </Link>
              ))}
            </div>

            <div>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-[#064268] hover:bg-[#4DB7FF] text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-[#4DB7FF]/25 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Start a conversation</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>

          {/* Sleek Vercel/Stripe-Style Live Code & Architecture Card */}
          <div className="relative group">
            {/* Ambient tech glow behind card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#064268]/30 via-[#4DB7FF]/25 to-[#064268]/30 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-700" />

            <div className="relative rounded-2xl md:rounded-3xl bg-[#031525] border border-[#4DB7FF]/25 shadow-2xl overflow-hidden text-left font-mono">
              {/* Window Titlebar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#020d18]/90 border-b border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  <span className="ml-2 text-[11px] text-gray-300 font-sans font-medium flex items-center gap-1.5">
                    <Terminal size={13} className="text-[#4DB7FF]" />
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
                  <span className="text-gray-500">// 1. Studio Identity & Global Reach</span>
                </div>
                <div>
                  <span className="text-[#4DB7FF]">export const</span>{" "}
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
                  <span className="text-[#4DB7FF]">99.8</span>, <span className="text-gray-500">// Ultra Fast</span>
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
                  <span className="flex items-center gap-1 text-[#4DB7FF] font-medium">
                    <Code2 size={13} />
                    <span>Next.js 15 &amp; React Native</span>
                  </span>
                  <span className="text-gray-600 hidden sm:inline">•</span>
                  <span className="text-gray-400 hidden sm:inline">TypeScript</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <CheckCircle2 size={13} />
                  <span>150+ Shipped</span>
                </div>
              </div>
            </div>

            {/* Floating Glassmorphism Metric Badge */}
            <div className="hidden sm:flex absolute -bottom-3 -right-3 bg-white/95 backdrop-blur-md text-[#064268] p-2.5 px-3.5 rounded-xl shadow-xl border border-gray-100 items-center gap-2.5 text-xs font-bold transition-transform duration-300 group-hover:scale-105">
              <div className="w-8 h-8 rounded-lg bg-[#064268] text-[#4DB7FF] flex items-center justify-center shadow-sm">
                <Cpu size={16} />
              </div>
              <div>
                <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Engineering Focus</div>
                <div className="text-xs font-extrabold text-[#064268]">Zero Technical Debt</div>
              </div>
            </div>
          </div>
        </div>

        {/* Who We Help Section with Card Hover Lift & Icon Animation */}
        <div className="pt-8 border-t border-gray-100">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#064268] mb-2">
              Who We Help
            </h3>
            <p className="text-gray-600 text-sm">
              We tailor our technical approach to meet the specific needs of your business stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((aud, idx) => {
              const Icon = aud.icon;
              return (
                <div
                  key={idx}
                  className="group p-6 rounded-2xl bg-gray-50/80 border border-gray-100 hover:bg-white hover:border-[#4DB7FF]/40 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#064268] text-[#4DB7FF] flex items-center justify-center mb-4 shadow-sm group-hover:bg-[#4DB7FF] group-hover:text-[#064268] group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Icon size={20} />
                    </div>
                    <h4 className="text-lg font-bold text-[#064268] mb-2 group-hover:text-[#4DB7FF] transition-colors duration-300">
                      {aud.title}
                    </h4>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {aud.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Founder / Team Quote Box with subtle hover */}
        <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-gray-50 to-blue-50/40 border border-blue-100/60 hover:border-[#4DB7FF]/40 hover:shadow-md transition-all duration-300">
          <p className="text-gray-700 text-sm sm:text-base italic leading-relaxed mb-3">
            &ldquo;We started Kodetri Technologies because we love building software that makes a real difference to our clients. When you work with us, you are not just hiring a vendor—you are getting a dedicated technical team that treats your project like its own.&rdquo;
          </p>
          <div className="text-xs font-bold text-[#064268] uppercase tracking-wider">
            — The Engineering Team at Kodetri Technologies, Indore
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutCompany;
