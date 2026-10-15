"use client";
import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AosInit from "@/components/AosInit";
import { FiHome, FiMail, FiArrowRight } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-r from-white via-[#E9F3FA] to-white">
      <AosInit />
      <Header />

      <section className="flex-grow flex items-center justify-center py-32 px-6 overflow-hidden relative min-h-[50vh]">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-[#4DB7FF]/10 rounded-full blur-[80px] animate-float-slow pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#064268]/5 rounded-full blur-[100px] animate-float pointer-events-none"></div>

        <div className="max-w-4xl w-full text-center relative z-10">
          <div className="relative mb-8">
            {/* 404 Text with 3D Effect */}
            <h1 className="text-[150px] md:text-[220px] font-extrabold text-[#064268] opacity-10 select-none leading-none animate-3d-float">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl md:text-6xl font-bold text-[#064268] tracking-tight">
                Oops! Page Lost
              </span>
            </div>
          </div>

            <div className="flex items-center justify-center mt-6">
              <Link
                href="/"
                className="group flex items-center gap-2 px-10 py-4 bg-[#064268] text-white rounded-full font-bold shadow-xl shadow-[#064268]/20 hover:shadow-2xl hover:shadow-[#064268]/30 hover:-translate-y-1 transition-all duration-300"
              >
                <FiHome className="text-xl" />
                Back to Home
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

      <Footer />
    </main>
  );
}
