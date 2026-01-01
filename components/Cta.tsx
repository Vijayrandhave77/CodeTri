"use client"
import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const Cta = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#EAF4FF] to-[#D9EEFF] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-56 h-56 bg-[#2EC4D6]/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0B5ED7]/20 rounded-full blur-3xl" />

          {/* ===== Image Section ===== */}
          <div className="relative z-10">
            <div className="relative w-full h-[320px] rounded-[36px] overflow-hidden clip-kodetri">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
                alt="Indian IT professionals"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating Brand Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white shadow-xl rounded-2xl px-5 py-4 flex items-center gap-3 border border-[#EAF4FF]">
              <div className="w-10 h-10 rounded-full bg-[#0B5ED7] text-white flex items-center justify-center font-bold">
                K
              </div>
              <p className="text-sm font-semibold text-[#0A2540]">
                Kodetri Certified Experts
              </p>
            </div>
          </div>

          {/* ===== Content Section ===== */}
          <div className="relative z-10">
            <p className="text-[#1BA9B5] font-semibold uppercase tracking-wide">
              Get In Touch
            </p>

            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#0A2540] leading-snug">
              Hire Expert Indian Website <br />
              Developers & Designers
            </h2>

            <p className="mt-5 text-[#334155] leading-relaxed max-w-xl">
              Looking for a professional Indian web development company? Our
              skilled developers and designers build secure, scalable, and
              high-performance digital solutions aligned with your business
              vision.
            </p>

            <button className="mt-7 inline-flex items-center gap-3 bg-[#0B5ED7] text-white px-7 py-3 rounded-xl font-medium hover:bg-[#094bb3] transition shadow-lg">
              Contact Us
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Custom Image Shape */}
      <style jsx>{`
        .clip-kodetri {
          clip-path: polygon(
            0% 12%,
            12% 0%,
            88% 0%,
            100% 12%,
            100% 88%,
            88% 100%,
            12% 100%,
            0% 88%
          );
        }
      `}</style>
    </section>
  );
};

export default Cta;
