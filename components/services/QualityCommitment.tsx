"use client";
import React from "react";
import { CheckCircle2 } from "lucide-react";

const commitments = [
  "A dedicated team of skilled web designers focused on building modern static websites.",
  "Cost-effective pricing plans tailored for startups and growing businesses.",
  "Clean, elegant, and user-friendly website designs that create a strong first impression.",
  "Implementation of the latest web technologies to stay aligned with current market trends.",
  "High-performance websites with fast loading speed and optimized visuals.",
  "Responsive layouts that work seamlessly across all devices and screen sizes.",
  "Designs developed following modern web standards and best practices.",
  "Clear communication and a friendly team for smooth project collaboration.",
  "Timely project delivery with attention to quality and detail.",
  "Ongoing maintenance and support to ensure long-term website reliability."
];

export default function QualityCommitment() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#4DB7FF]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            OUR PROMISE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Commitment to <span className="text-[#4DB7FF]">Excellence</span>
          </h2>
          <p className="text-gray-600 text-lg">
            We build high-quality websites that are fast, secure, and tailored to grow your business with modern standards.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] transition-all duration-300 relative overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              {/* Hover Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#064268] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="flex items-start gap-5">
                <div className="mt-1 w-8 h-8 rounded-lg bg-[#f0f9ff] text-[#4DB7FF] flex items-center justify-center flex-shrink-0 group-hover:bg-[#4DB7FF] group-hover:text-white transition-colors duration-300">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <p className="text-gray-600 leading-relaxed font-medium group-hover:text-gray-900 transition-colors duration-300">
                  {item}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
