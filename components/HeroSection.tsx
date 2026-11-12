"use client";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiNextdotjs } from "react-icons/si";
import Link from "next/link";
import Hero3DVisual from "./Hero3DVisual";

export default function HeroSection() {
  return (
    <section className="relative w-full pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>

      <div className="absolute top-[-150px] right-[-100px] w-[450px] h-[450px] bg-[#0D6EFD] opacity-30 rounded-full blur-[160px]"></div>
      <div className="absolute bottom-[-180px] left-[-120px] w-[420px] h-[420px] bg-[#4DB7FF] opacity-30 rounded-full blur-[180px]"></div>

      <div className="absolute top-[40%] left-[45%] w-40 h-40 bg-[#064268] opacity-20 rounded-full blur-[100px]"></div>

      <FaReact className="hidden md:block absolute top-32 left-20 text-[#0D6EFD] opacity-70 text-5xl" />
      <FaNodeJs className="hidden md:block absolute bottom-32 right-24 text-green-600 opacity-70 text-5xl" />
      <SiMongodb className="hidden md:block absolute top-1/2 right-10 text-green-700 opacity-70 text-4xl" />
      <SiNextdotjs className="hidden md:block absolute top-[15%] left-[60%] text-gray-800 opacity-60 text-5xl z-0" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D6EFD11] border border-[#0D6EFD22] text-[#0D6EFD] text-sm font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D6EFD]"></span>
            </span>
            Top Web Development Company in Indore
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-[#064268] leading-[1.1] tracking-tight">
            Modern. Scalable.
            <span className="block mt-2 text-[#0D6EFD]">
              Digital Solutions by Kodetri
            </span>
          </h1>

          <p data-aos="fade-up" data-aos-delay="100" className="mt-8 text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed font-medium">
            Helping businesses in <span className="text-[#064268] font-bold">Indore</span> and worldwide build <span className="text-[#064268] font-bold">secure, scalable,</span> and future-ready digital products with clean architecture and world-class UI/UX.
          </p>

          <div data-aos="fade-up" data-aos-delay="200" className="mt-12 flex flex-wrap gap-5">
            <Link
              href="/contact"
              className="group relative px-8 py-4 rounded-2xl font-bold text-white bg-[#064268] overflow-hidden transition-all hover:bg-[#085282] active:scale-95 shadow-xl shadow-[#06426844]"
            >
              <span className="relative z-10">Start Your Project</span>
              
            </Link>

            <Link
              href="/portfolio"
              className="px-8 py-4 rounded-2xl font-bold text-[#064268] bg-white border border-slate-200 hover:border-[#0D6EFD] hover:text-[#0D6EFD] transition-all hover:bg-slate-50 shadow-lg shadow-slate-200/50"
            >
              View Our Work
            </Link>
          </div>


        </div>

        <div data-aos="zoom-in" data-aos-delay="300" className="relative z-20 flex justify-center w-full">
          <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center">
            
            <Hero3DVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
