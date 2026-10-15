"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MoveRight } from "lucide-react";

const AboutCompany = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4DB7FF]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">

        {/* TEXT CONTENT */}
        <div className="space-y-8">
          <div>
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
              OUR STORY
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
              Empowering Businesses with <span className="text-[#4DB7FF]">Innovation</span>
            </h2>
            <div className="w-20 h-1.5 bg-[#4DB7FF] rounded-full"></div>
          </div>

          <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
            <p>
              <span className="font-extrabold text-[#064268]">
                Kodetri Technologies
              </span>{" "}
              is a premier Indian IT services company founded with a vision to revolutionize the digital landscape. We provide innovative and reliable digital solutions for startups, SMEs, and enterprises globally.
            </p>
            <p>
              We specialize in <span className="text-[#064268] font-bold">web development, mobile applications, and UI/UX design</span>, utilizing modern technologies to build products that are scalable, secure, and user-centric.
            </p>
            <p>
              At Kodetri, we don't just build software; we build <span className="text-[#4DB7FF] font-bold">partnerships</span>. Our mission is to help businesses strengthen their online presence and achieve sustainable growth through cutting-edge technology and a dedicated team of experts.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-6 items-center">
            <Link href="/contact">
              <button className="inline-flex items-center justify-center px-10 py-4 bg-[#064268] text-white font-bold rounded-xl hover:bg-[#4DB7FF] transition-all duration-300 shadow-xl hover:shadow-[#4DB7FF]/30 group">
                Start a Project
                <MoveRight className="ml-3 transition-transform duration-300 group-hover:translate-x-2" size={20} />
              </button>
            </Link>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                    <div className="w-full h-full bg-[#064268]/10 animate-pulse"></div>
                  </div>
                ))}
              </div>
              <p className="text-[#064268] font-bold text-sm tracking-wide">
                Trusted by 50+ Clients
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE CONTENT */}
        <div className="relative group">
          {/* Main Image Frame */}
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#064268]/20 to-transparent z-10 pointer-events-none"></div>
            <Image
              src="/img/about12.webp"
              alt="Kodetri Technologies Team"
              width={700}
              height={500}
              className="object-cover w-full h-[500px]"
              priority
            />
          </div>

          {/* Secondary Floating Image */}
          <div className="absolute -bottom-12 -left-12 z-20 hidden md:block w-72 h-56 rounded-3xl overflow-hidden border-[8px] border-white shadow-2xl transition-all duration-500 group-hover:-translate-y-4 group-hover:rotate-3">
            <Image
              src="/img/about11.webp"
              alt="IT Solutions"
              width={350}
              height={250}
              className="object-cover h-full w-full"
            />
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border-[16px] border-[#4DB7FF]/10 rounded-full lg:block hidden animate-spin-slow"></div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#064268]/5 rounded-[3rem] -z-10 transform rotate-12 group-hover:rotate-45 transition-transform duration-700"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;
