"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const GetInTouch = () => {
  return (
    <section className="relative w-full py-32 overflow-hidden flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[#064268] z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30 mix-blend-overlay"
          style={{ backgroundImage: `url('/img/getintouch2.webp')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#064268]/80 via-transparent to-[#064268]/80" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <span className="inline-block py-1.5 px-6 rounded-full bg-[#4DB7FF]/10 text-[#4DB7FF] text-[10px] font-bold tracking-[0.3em] uppercase mb-8 border border-[#4DB7FF]/20 backdrop-blur-md">
          LET'S COLLABORATE
        </span>

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-8">
          Ready to Transform Your <br className="hidden md:block" />
          <span className="text-[#4DB7FF]">Digital Presence?</span>
        </h2>

        <p className="text-gray-300 text-lg md:text-xl mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
          Whether you have a specific project in mind or just want to explore possibilities, our team is ready to help you innovate and grow.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center px-10 py-5 bg-[#4DB7FF] text-[#064268] font-extrabold rounded-2xl transition-all duration-300 hover:bg-white hover:scale-105 shadow-2xl hover:shadow-[#4DB7FF]/40 active:scale-95"
          >
            Connect With Us Now
            <ArrowRight className="ml-3 transition-transform duration-300 group-hover:translate-x-1" size={20} />
          </Link>

          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-10 py-5 bg-white/10 text-white font-extrabold rounded-2xl backdrop-blur-lg border border-white/20 transition-all duration-300 hover:bg-white/20 active:scale-95"
          >
            View Our Work
          </Link>
        </div>
      </div>

      {/* Animated Accents */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#4DB7FF]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#4DB7FF]/10 rounded-full blur-3xl animate-pulse delay-700"></div>
    </section>
  );
};

export default GetInTouch;
