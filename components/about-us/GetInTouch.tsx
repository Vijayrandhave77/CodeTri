"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, Phone, MessageSquare, Clock, ShieldCheck } from "lucide-react";

const GetInTouch = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto" data-aos="fade-up">
        <div className="group relative rounded-3xl bg-gradient-to-br from-[#033a69] via-[#053554] to-[#0B2545] text-white p-7 md:p-11 lg:p-14 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#033a69]/20 border border-white/10 hover:border-[#00A8CC]/40 transition-all duration-500">
          
          {/* Subtle ambient lighting with hover pulse */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00A8CC]/15 group-hover:bg-[#00A8CC]/25 rounded-full blur-3xl transition-all duration-700 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#b0e0e9]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Eyebrow, Heading & Content */}
            <div className="lg:col-span-7">
              {/* Eyebrow Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 mb-4 text-xs font-bold tracking-[0.2em] uppercase text-[#b0e0e9]">
                <span className="w-2 h-2 rounded-full bg-[#00A8CC] animate-pulse" />
                <span>LET&apos;S CONNECT</span>
              </div>

              {/* Main Heading */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-3 tracking-tight">
                Have a project in mind? <br className="hidden sm:block" />
                <span className="text-[#b0e0e9]">Let&apos;s build together.</span>
              </h2>

              <p className="text-slate-200/90 text-sm sm:text-base leading-relaxed mb-6 max-w-xl font-normal">
                Share your requirements with us. Our technical team will review your project and get back to you within 24 hours with an honest assessment and clear roadmap.
              </p>

              {/* Quick Trust Points */}
              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300 pt-4 border-t border-white/15">
                <div className="flex items-center gap-2">
                  <Clock size={15} className="text-[#b0e0e9]" />
                  <span>24h Response Time</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare size={15} className="text-[#b0e0e9]" />
                  <span>Free Technical Consultation</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={15} className="text-[#b0e0e9]" />
                  <span>NDA Protection</span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Actions & Direct Contacts */}
            <div className="lg:col-span-5 flex flex-col gap-3.5 bg-white/5 p-6 md:p-7 rounded-3xl border border-white/10 backdrop-blur-md">
              <Link
                href="/contact"
                className="group/btn w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#00A8CC] hover:bg-[#0297b8] text-white font-bold rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-[#00A8CC]/25 hover:-translate-y-0.5 text-center text-sm"
              >
                <span>Send a Message</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>

              <Link
                href="/services"
                className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-2xl border border-white/15 hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300 text-center text-sm"
              >
                Explore All Services
              </Link>

              {/* Direct Reach */}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2 text-xs text-slate-300">
                <a
                  href="mailto:kodetritechnologies@gmail.com"
                  className="flex items-center gap-2 hover:text-[#b0e0e9] hover:translate-x-1 transition-all duration-200"
                >
                  <Mail size={14} className="text-[#b0e0e9]" />
                  <span>kodetritechnologies@gmail.com</span>
                </a>
                <a
                  href="tel:+918817854361"
                  className="flex items-center gap-2 hover:text-[#b0e0e9] hover:translate-x-1 transition-all duration-200"
                >
                  <Phone size={14} className="text-[#b0e0e9]" />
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
