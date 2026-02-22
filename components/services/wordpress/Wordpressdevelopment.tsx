"use client";
import React from "react";
import Image from "next/image";

const Wordpressdevelopment = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE COLUMN */}
          <div className="relative group" data-aos="fade-right">
            <div className="absolute inset-0 bg-[#4DB7FF] opacity-10 rounded-3xl transform rotate-3 scale-[1.05] transition-transform duration-500 group-hover:rotate-6"></div>
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"
              alt="WordPress Team Discussion"
              width={600}
              height={400}
              className="relative w-full object-cover rounded-3xl shadow-xl z-10 transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {/* FLOATING STATS CARD */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 border border-gray-100 hidden md:block transition-transform duration-500 group-hover:-translate-y-2" data-aos="zoom-in" data-aos-delay="200">
              <h3 className="text-3xl font-bold text-[#064268]">97%</h3>
              <p className="text-gray-600 text-sm font-medium">Customer Satisfaction</p>
              <div className="text-yellow-400 mt-1">★★★★★</div>
            </div>
          </div>

          {/* CONTENT COLUMN */}
          <div className="space-y-8" data-aos="fade-left">
            <div>
              <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
                GROW YOUR BUSINESS
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight">
                Premium WordPress <span className="text-[#4DB7FF]">Development</span>
              </h2>
            </div>

            <p className="text-gray-600 leading-relaxed text-lg">
              Kodetri Technology is a leading end-to-end web services provider specializing in WordPress website development. We help businesses establish a strong online presence and scale from local platforms to a global audience. With a strategic and well-planned approach, we design and develop visually attractive, high-performing websites.
            </p>

            <p className="text-gray-600 leading-relaxed text-lg">
              Our team delivers reliable service options and customized solutions for small to mid-size businesses, start-ups, enterprise organizations, and industry agencies. We combine creative design with robust functionality to ensure your site stands out.
            </p>

            <button className="inline-flex items-center justify-center px-8 py-4 bg-[#064268] text-white font-bold rounded-xl hover:bg-[#4DB7FF] transition-all duration-300 shadow-lg hover:shadow-[#4DB7FF]/30 group">
              Contact Us
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Wordpressdevelopment;

