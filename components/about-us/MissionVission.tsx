"use client";
import React from "react";
import Image from "next/image";
import { Target, Rocket, Award } from "lucide-react";

export default function MissionVision() {
  const content = [
    {
      title: "Our Mission",
      desc: "To deliver scalable, secure, and user-centric technology solutions by combining modern development practices, cutting-edge tools, and a dedicated team of experts.",
      icon: Rocket,
      image: "/img/ourmission.webp",
    },
    {
      title: "Our Core Values",
      desc: "Integrity, Customer Focus, Transparency, and Excellence are at the heart of everything we do. We strive for quality and accountability in every project.",
      icon: Award,
      isCore: true,
    },
    {
      title: "Our Vision",
      desc: "To be a leading Indian IT company that empowers businesses with innovative and reliable digital solutions, helping them thrive in the fast-evolving digital era.",
      icon: Target,
      image: "/img/ourvissionimg.webp",
    },
  ];

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            OUR PURPOSE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Purpose & <span className="text-[#4DB7FF]">Principles</span>
          </h2>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {content.map((item, index) => (
            <div
              key={index}
              className={`
                group bg-white rounded-[2.5rem] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_30px_70px_rgba(6,66,104,0.12)] transition-all duration-500 hover:-translate-y-3 relative flex flex-col
                ${item.isCore ? "bg-gradient-to-br from-[#064268] to-[#064268]/90 text-white border-transparent" : ""}
              `}
            >
              {/* Top Accent Bar */}
              {!item.isCore && (
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#064268] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}

              {/* Header Image or Icon */}
              {item.image ? (
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#064268]/20"></div>
                  <div className="absolute bottom-6 left-6 z-10">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#064268] shadow-xl group-hover:bg-[#4DB7FF] group-hover:text-white transition-all duration-300">
                      <item.icon size={28} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center text-[#4DB7FF] mb-8 group-hover:scale-110 transition-transform duration-500">
                    <item.icon size={40} />
                  </div>
                </div>
              )}

              {/* Content */}
              <div className={`p-10 ${item.image ? "pt-8" : "pt-0"} flex flex-col flex-grow`}>
                <h3 className={`text-2xl font-bold mb-6 ${item.isCore ? "text-white" : "text-[#064268] group-hover:text-[#4DB7FF] transition-colors"}`}>
                  {item.title}
                </h3>
                <p className={`text-lg leading-relaxed ${item.isCore ? "text-gray-200" : "text-gray-600"}`}>
                  {item.desc}
                </p>

                {item.isCore && (
                  <ul className="mt-8 space-y-3">
                    {["Integrity & Trust", "Customer Focus", "Continuous Innovation"].map((val, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-bold tracking-widest uppercase text-[#4DB7FF]">
                        <div className="w-1.5 h-1.5 bg-[#4DB7FF] rounded-full"></div>
                        {val}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

