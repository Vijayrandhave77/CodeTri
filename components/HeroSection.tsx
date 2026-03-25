"use client";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiNextdotjs } from "react-icons/si";
import Link from "next/link";
import Hero3DVisual from "./Hero3DVisual";

export default function HeroSection() {
  return (
    <section className="relative w-full pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>

      <div className="absolute top-[-150px] right-[-100px] w-[450px] h-[450px] bg-[#0D6EFD] opacity-30 rounded-full blur-[160px] animate-pulse"></div>
      <div className="absolute bottom-[-180px] left-[-120px] w-[420px] h-[420px] bg-[#4DB7FF] opacity-30 rounded-full blur-[180px] animate-pulse"></div>

      <div className="absolute top-[40%] left-[45%] w-40 h-40 bg-[#064268] opacity-20 rounded-full blur-[100px]"></div>

      <FaReact className="hidden md:block absolute top-32 left-20 text-[#0D6EFD] opacity-70 animate-float text-5xl" />
      <FaNodeJs className="hidden md:block absolute bottom-32 right-24 text-green-600 opacity-70 animate-float-slow text-5xl" />
      <SiMongodb className="hidden md:block absolute top-1/2 right-10 text-green-700 opacity-70 animate-float text-4xl" />
      <SiNextdotjs className="hidden md:block absolute top-[15%] left-[60%] text-gray-800 opacity-60 animate-float text-5xl z-0" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-20">
          <div data-aos="fade-right" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D6EFD11] border border-[#0D6EFD22] text-[#0D6EFD] text-sm font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D6EFD] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D6EFD]"></span>
            </span>
            Innovation Starts Here
          </div>

          <h1 data-aos="fade-up" className="text-4xl md:text-6xl font-extrabold text-[#064268] leading-[1.1] tracking-tight">
            Modern. Scalable.
            <span className="block mt-2 bg-gradient-to-r from-[#0D6EFD] via-[#4DB7FF] to-[#0D6EFD] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Digital Solutions by Kodetri
            </span>
          </h1>

          <p data-aos="fade-up" data-aos-delay="100" className="mt-8 text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed font-medium">
            Helping startups and enterprises build <span className="text-[#064268] font-bold">secure, scalable,</span> and future-ready digital products with clean architecture and world-class UI/UX.
          </p>

          <div data-aos="fade-up" data-aos-delay="200" className="mt-12 flex flex-wrap gap-5">
            <Link
              href="/contact"
              className="group relative px-8 py-4 rounded-2xl font-bold text-white bg-[#064268] overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-[#06426844]"
            >
              <span className="relative z-10">Start Your Project</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0D6EFD] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            <Link
              href="/portfolio"
              className="px-8 py-4 rounded-2xl font-bold text-[#064268] bg-white border border-slate-200 hover:border-[#0D6EFD] hover:text-[#0D6EFD] transition-all hover:bg-slate-50 shadow-lg shadow-slate-200/50"
            >
              View Our Work
            </Link>
          </div>

          <div data-aos="fade-up" data-aos-delay="300" className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt={`Kodetri Technologies client avatar ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500 font-semibold">
              Trusted by <span className="text-[#064268]">50+ companies</span> worldwide
            </p>
          </div>
        </div>

        <div data-aos="zoom-in" data-aos-delay="300" className="relative z-20 flex justify-center w-full">
          <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center">
            {/* Main Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#0D6EFD11] to-[#4DB7FF11] blur-[120px] rounded-full pointer-events-none animate-pulse"></div>

            <Hero3DVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
