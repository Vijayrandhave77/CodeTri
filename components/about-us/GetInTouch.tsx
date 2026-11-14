"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, Phone, MessageSquare, Clock } from "lucide-react";

const GetInTouch = () => {
  return (
    <section className="py-12 md:py-16 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="group relative rounded-3xl bg-gradient-to-br from-[#064268] via-[#053554] to-[#042840] text-white p-6 md:p-10 lg:p-12 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#064268]/20 border border-[#4DB7FF]/20 hover:border-[#4DB7FF]/40 transition-all duration-500">
          
          {/* Subtle glow effect with hover pulse */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#4DB7FF]/15 group-hover:bg-[#4DB7FF]/25 rounded-full blur-3xl transition-all duration-700 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#4DB7FF]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Content */}
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-3">
                Have a project in mind? <br className="hidden sm:block" />
                <span className="text-[#4DB7FF]">Let’s talk.</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-5 max-w-xl">
                Share your requirements with us. We will review your project and get back to you within 24 hours with an honest assessment and clear roadmap.
              </p>

              {/* Quick Trust Points with hover glow */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-300 pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5 hover:text-white transition-colors duration-200">
                  <Clock size={15} className="text-[#4DB7FF]" />
                  <span>24h Response Worldwide</span>
                </div>
                <div className="flex items-center gap-1.5 hover:text-white transition-colors duration-200">
                  <MessageSquare size={15} className="text-[#4DB7FF]" />
                  <span>Free Technical Consultation</span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Actions & Direct Contacts */}
            <div className="lg:col-span-5 flex flex-col gap-3 bg-white/5 p-5 md:p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
              <Link
                href="/contact"
                className="group/btn w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#4DB7FF] hover:bg-white text-[#064268] font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-white/20 hover:-translate-y-0.5 active:translate-y-0 text-center text-sm"
              >
                <span>Send a Message</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1.5" />
              </Link>

              <Link
                href="/portfolio"
                className="w-full inline-flex items-center justify-center px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300 text-center text-sm"
              >
                View Our Recent Work
              </Link>

              {/* Direct Reach with hover slide */}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-1.5 text-xs text-gray-300">
                <a
                  href="mailto:kodetritechnologies@gmail.com"
                  className="flex items-center gap-2 hover:text-[#4DB7FF] hover:translate-x-1 transition-all duration-200"
                >
                  <Mail size={14} className="text-[#4DB7FF]" />
                  <span>kodetritechnologies@gmail.com</span>
                </a>
                <a
                  href="tel:+918817854361"
                  className="flex items-center gap-2 hover:text-[#4DB7FF] hover:translate-x-1 transition-all duration-200"
                >
                  <Phone size={14} className="text-[#4DB7FF]" />
                  <span>+91 88178 54361 (Indore, MP)</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
