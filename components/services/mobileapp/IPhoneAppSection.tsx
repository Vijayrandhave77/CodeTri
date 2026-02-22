"use client";
import React from "react";
import Image from "next/image";

const IPhoneAppSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8" data-aos="fade-right">
            <div>
              <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
                iOS EXCELLENCE
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight">
                Premier <span className="text-[#4DB7FF]">iPhone App</span> Development
              </h2>
            </div>

            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                At <span className="text-[#064268] font-bold">Kodetri</span>, we are a forward-thinking iOS development hub in India, delivering top-tier mobile solutions to a global clientele. We specialize in building distinctive, intuitive, and high-performance applications.
              </p>
              <p>
                Our expert iOS developers are dedicated to crafting <span className="text-[#4DB7FF] font-medium">flawless digital experiences</span>. By utilizing advanced frameworks, we ensure your application runs smoothly across the entire Apple ecosystem.
              </p>
            </div>

            <button className="inline-flex items-center justify-center px-8 py-4 bg-[#064268] text-white font-bold rounded-xl hover:bg-[#4DB7FF] transition-all duration-300 shadow-lg hover:shadow-[#4DB7FF]/30 group">
              Speak to our iOS Experts
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>

          {/* RIGHT IMAGES */}
          <div className="relative group" data-aos="fade-left">
            <div className="absolute inset-0 bg-[#064268] opacity-5 rounded-3xl transform -rotate-3 scale-[1.05] transition-transform duration-500 group-hover:-rotate-6"></div>
            <Image
              src="/img/iphone-dev-main.jpg"
              alt="iPhone App Development"
              width={600}
              height={460}
              className="relative rounded-3xl shadow-2xl object-cover w-full z-10"
            />
            <div className="absolute -bottom-8 -left-8 w-1/2 hidden lg:block z-20" data-aos="zoom-in" data-aos-delay="200">
              <div className="p-2 bg-white rounded-3xl shadow-2xl border border-gray-100">
                <Image
                  src="/img/iphone-ui-design.jpg"
                  alt="iPhone UI Design"
                  width={420}
                  height={260}
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default IPhoneAppSection;
