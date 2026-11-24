"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const StaticWebsiteSection = ({ heading }: any) => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8" data-aos="fade-right">
            <div>
              <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
                STATIC EXCELLENCE
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight">
                {heading || <>What is a <span className="text-[#4DB7FF]">Static Website?</span></>}
              </h2>
            </div>

            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                A static website is a type of website that consists of fixed web pages.
                The content remains the same for every visitor and does not change
                unless it is manually updated by a web developer.
              </p>
              <p>
                Static websites are <span className="text-[#064268] font-bold">non-editable</span> for end users.
                This means the website owner cannot update text, images, or layout
                without having basic knowledge of web technologies such as
                <strong> HTML, CSS, and JavaScript</strong>.
              </p>
              <p>
                If you are looking for a simple, fast, and cost-effective online presence,
                a static website is an excellent choice. However, if you need editable
                content or advanced functionality, we recommend exploring our
                <Link
                  href="/dynamic-website"
                  className="text-[#4DB7FF] font-medium hover:underline ml-1"
                >
                  Dynamic Website Solutions
                </Link>.
              </p>
              <p>
                At <span className="text-[#064268] font-bold">Kodetri</span>, we provide professionally designed static
                website solutions tailored to your business goals. Our static websites are optimized for performance,
                security, and modern design standards.
              </p>
            </div>

            <button className="inline-flex items-center justify-center px-8 py-4 bg-[#064268] text-white font-bold rounded-xl hover:bg-[#4DB7FF] transition-all duration-300 shadow-lg hover:shadow-[#4DB7FF]/30 group">
              Start Your Project
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>

          {/* RIGHT IMAGES */}
          <div className="relative group" data-aos="fade-left">
            <div className="absolute inset-0 bg-[#064268] opacity-5 rounded-3xl transform -rotate-3 scale-[1.05] transition-transform duration-500 group-hover:-rotate-6"></div>
            <Image
              src="/img/static-blue.webp"
              alt="Static Website Development"
              width={600}
              height={460}
              className="relative rounded-3xl shadow-2xl object-cover w-full z-10 transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute -bottom-8 -left-8 w-1/2 hidden lg:block z-20" data-aos="zoom-in" data-aos-delay="200">
              <div className="p-2 bg-white rounded-3xl shadow-2xl border border-gray-100">
                <Image
                  src="/img/static.webp"
                  alt="Static Website Design"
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

export default StaticWebsiteSection;
