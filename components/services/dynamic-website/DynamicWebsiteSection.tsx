"use client";
import React from "react";
import Image from "next/image";

const DynamicWebsiteSection = ({
  heading,
}: any) => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8" data-aos="fade-right">
            <div>
              <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
                DYNAMIC SOLUTIONS
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight">
                {heading || <>What is a <span className="text-[#4DB7FF]">Dynamic Website?</span></>}
              </h2>
            </div>

            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                A dynamic website provides the flexibility to update and manage content whenever needed. Unlike static websites that display the same content to every visitor, dynamic websites can present different content across multiple pages.
              </p>
              <p>
                Dynamic websites are fully <span className="text-[#064268] font-bold">editable</span>, allowing users to update text, images, and other content without requiring any web design, development, or technical knowledge.
              </p>
              <p>
                These websites are ideal for businesses that require frequent updates, interactive features, blogs, service pages, or product management functionality.
              </p>
              <p>
                At <span className="text-[#064268] font-bold">Kodetri</span>, we offer affordable and scalable solutions designed to match your business goals. Our dynamic websites make content editing simple, secure, and efficient.
              </p>
            </div>

            <button className="inline-flex items-center justify-center px-8 py-4 bg-[#064268] text-white font-bold rounded-xl hover:bg-[#4DB7FF] transition-all duration-300 shadow-lg hover:shadow-[#4DB7FF]/30 group">
              Start Your Dynamic Journey
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>

          {/* RIGHT IMAGES */}
          <div className="relative group" data-aos="fade-left">
            <div className="absolute inset-0 bg-[#064268] opacity-5 rounded-3xl transform rotate-3 scale-[1.05] transition-transform duration-500 group-hover:rotate-6"></div>
            <Image
              src="/img/static-blue.webp"
              alt="Dynamic Website Development"
              width={600}
              height={460}
              className="relative rounded-3xl shadow-2xl object-cover w-full z-10 transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute -bottom-8 -right-8 w-1/2 hidden lg:block z-20" data-aos="zoom-in" data-aos-delay="200">
              <div className="p-2 bg-white rounded-3xl shadow-2xl border border-gray-100">
                <Image
                  src="/img/static.webp"
                  alt="Dynamic Website Design"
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

export default DynamicWebsiteSection;
