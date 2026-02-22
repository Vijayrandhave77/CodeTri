"use client";
import React from "react";

export default function DynamicContact() {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center text-center overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80')` }}>

      {/* AtmosphereOverlay - The Dark Tint with Deep Blue Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#064268]/90 to-slate-900/80 z-10"></div>

      {/* InteractionContainer */}
      <div className="relative z-20 text-white px-6 max-w-3xl" data-aos="fade-up">
        <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/20 text-[#4DB7FF] text-xs font-bold tracking-widest uppercase mb-6 border border-[#4DB7FF]/30 backdrop-blur-sm">
          GET IN TOUCH
        </span>
        <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
          Let’s Start a <span className="text-[#4DB7FF]">Conversation</span>
        </h2>

        <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed font-light">
          Whether you have a specific question or a big idea, our team is ready
          to provide the support you need to build something extraordinary.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/contact"
            className="px-10 py-4 bg-[#4DB7FF] text-[#064268] font-bold rounded-xl transition-all duration-300 hover:bg-white hover:shadow-[0_0_30px_rgba(77,183,255,0.4)] active:scale-95">
            Get Started Now
          </a>
          <a href="https://wa.me/yournumber"
            className="px-10 py-4 bg-transparent text-white border-2 border-white/30 rounded-xl font-bold transition-all duration-300 hover:bg-white/10 hover:border-white active:scale-95">
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}