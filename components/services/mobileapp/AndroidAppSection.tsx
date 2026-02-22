"use client";
import React from "react";
import Image from "next/image";

const AndroidAppSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGES */}
          <div className="relative group order-2 lg:order-1" data-aos="fade-right">
            <div className="absolute inset-0 bg-[#4DB7FF] opacity-5 rounded-3xl transform rotate-3 scale-[1.05] transition-transform duration-500 group-hover:rotate-6"></div>
            <Image
              src="/img/android-dev-main.jpg"
              alt="Android App Development"
              width={600}
              height={460}
              className="relative rounded-3xl shadow-2xl object-cover w-full z-10 transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute -bottom-8 -right-8 w-1/2 hidden lg:block z-20" data-aos="zoom-in" data-aos-delay="200">
              <div className="p-2 bg-white rounded-3xl shadow-2xl border border-gray-100">
                <Image
                  src="/img/android-interface.jpg"
                  alt="Android Interface Design"
                  width={420}
                  height={260}
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="space-y-8 order-1 lg:order-2" data-aos="fade-left">
            <div>
              <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
                ANDROID EXPERTISE
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight">
                Top Android <span className="text-[#4DB7FF]">Development</span> Agency
              </h2>
            </div>

            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                As a top-rated Android development agency, <span className="text-[#064268] font-bold">Kodetri</span> excels in creating bespoke mobile solutions. We transform complex ideas into user-centric applications that drive growth.
              </p>
              <p>
                Our seasoned developers harness <span className="text-[#4DB7FF] font-medium">cutting-edge technologies</span> to build secure, scalable, and robust apps, ensuring maximum user engagement.
              </p>
            </div>

            <button className="inline-flex items-center justify-center px-8 py-4 bg-[#064268] text-white font-bold rounded-xl hover:bg-[#4DB7FF] transition-all duration-300 shadow-lg hover:shadow-[#4DB7FF]/30 group">
              Start Your Android Project
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AndroidAppSection;