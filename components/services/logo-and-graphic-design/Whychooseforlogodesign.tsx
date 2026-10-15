"use client";
import React from "react";
import Image from "next/image";

const Whychooseforlogodesign = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Top Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
              Why Choose Kodetri for the Best <span className="text-[#4DB7FF]">Graphic and Logo Design Services</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              High-caliber, eye-catching, and reasonably priced graphic and logo
              design services are offered by <strong className="text-[#064268]">Kodetri Technologies</strong>.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              With the aid of our logo design services, we help you communicate
              your brand story clearly and powerfully to your audience.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Branding plays a vital role for startups, businesses, and
              enterprises. We deliver custom logo design solutions backed by
              experience. Explore our{" "}
              <span className="text-[#4DB7FF] font-bold cursor-pointer hover:underline decoration-2 underline-offset-4">logo design portfolio</span>.
            </p>
          </div>

          {/* Right Illustration */}
          <div className="relative group">
            <div className="absolute inset-0 bg-[#064268] opacity-5 rounded-[3rem] transform -rotate-3 scale-[1.05] transition-transform duration-500 group-hover:-rotate-6"></div>
            <Image
              src="/img/logodesign-v2.png"
              alt="Branding Illustration"
              width={500}
              height={500}
              className="relative w-full max-w-lg mx-auto object-cover rounded-[3rem] shadow-2xl z-10 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Whychooseforlogodesign;
