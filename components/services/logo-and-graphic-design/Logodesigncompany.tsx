"use client";
import React from "react";
import Image from "next/image";

const Logodesigncompany = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-4">
            Best Logo Designing Company for your <span className="text-[#4DB7FF]">Business Brand</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Kodetri is a professional graphic and logo designing company that offers innovative, effective, unique, and creative logo and graphic design services to companies of all sizes. We strongly believe that creative and smart graphic design helps communicate your company's message more than words.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <div className="relative group">
            <div className="absolute inset-0 bg-[#4DB7FF] opacity-10 rounded-3xl transform rotate-3 scale-[1.05] transition-transform duration-500 group-hover:rotate-6"></div>
            <Image
              src="/img/logodesign.webp"
              alt="Logo Design Presentation"
              width={500}
              height={500}
              className="relative w-full max-w-md mx-auto object-cover rounded-3xl shadow-xl z-10 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="space-y-6">

            <p className="text-gray-600 leading-relaxed text-lg">
              Our highly experienced, talented and professional graphic designers
              assist in illuminating your brand and enhancing your company recognition. Our{" "}
              <strong className="text-[#064268]">logo & graphic designers</strong> put a lot of effort into
              converting visual language into functional language and are
              constantly looking for new ways to define brand experiences
              through various forms of engagement.
            </p>

            <p className="text-gray-600 leading-relaxed text-lg">
              At <span className="font-bold text-[#4DB7FF]">Kodetri</span>, we aim to provide you
              with a beautiful logo for your brand by utilizing our design expertise to generate thousands of
              professional concepts and develop a matching website to fully
              establish your online brand. We offer our innovative graphic
              solutions to give your brand a powerful push.
            </p>

            {/* TWO COLUMN LIST */}
            <ul className="grid grid-cols-2 gap-x-8 gap-y-4 mt-8">
              {["Minimal and Clean Designs", "Unique & Fresh Concept", "Timely Delivery", "Affordable Prices"].map((point, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-[#4DB7FF]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#064268]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {point}
                </li>
              ))}
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Logodesigncompany;
