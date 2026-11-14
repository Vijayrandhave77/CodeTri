"use client";
import React from "react";
import Image from "next/image";
import { Target, Rocket, Award } from "lucide-react";

interface PurposeCard {
  title: string;
  desc: string;
  image: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const items: PurposeCard[] = [
  {
    title: "Our Mission",
    desc: "To deliver clean, secure, and user-friendly web and mobile applications that solve everyday business challenges for startups and growing enterprises worldwide.",
    image: "/img/mission_modern.jpg",
    icon: Rocket,
  },
  {
    title: "Our Values",
    desc: "Transparent communication, reliable milestones, and zero technical shortcuts. Whether you are in Indore or collaborating across global timezones, we keep you in the loop.",
    image: "/img/values_modern.jpg",
    icon: Award,
  },
  {
    title: "Our Vision",
    desc: "To be central India’s leading digital product studio, trusted internationally by founders and businesses for engineering excellence and lasting partnerships.",
    image: "/img/vision_modern.jpg",
    icon: Target,
  },
];

export default function MissionVision() {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-8 md:mb-10 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#064268] leading-tight mb-2">
            Purpose & <span className="text-[#4DB7FF]">Principles</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            The foundation that guides how we write code, treat our partners, and deliver long-term value.
          </p>
        </div>

        {/* 3 Purpose Cards with Rich Micro-Interactions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl md:rounded-3xl p-5 md:p-6 border border-gray-100 hover:border-[#4DB7FF]/40 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between cursor-default"
              >
                <div>
                  {/* Image Container with Zoom & Sheen */}
                  <div className="relative h-44 sm:h-48 w-full rounded-xl md:rounded-2xl overflow-hidden mb-4 bg-gray-100">
                    <Image
                      src={item.image}
                      alt={`${item.title} - Kodetri Technologies Software Engineering`}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    
                    {/* Floating Icon Badge with Hover Rotation & Color Shift */}
                    <div className="absolute bottom-2.5 left-2.5 w-10 h-10 rounded-xl bg-[#064268]/90 group-hover:bg-[#4DB7FF] backdrop-blur-md text-[#4DB7FF] group-hover:text-[#064268] group-hover:scale-110 group-hover:rotate-6 flex items-center justify-center shadow-md border border-white/20 transition-all duration-300">
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#064268] mb-2 group-hover:text-[#4DB7FF] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
