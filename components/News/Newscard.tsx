"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, User, Calendar, Clock } from "lucide-react";

const newsData = [
  {
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    date: "20 Dec, 2024",
    author: "Admin",
    title: "Advancing Global Connectivity: Kodetri's Strategic IT Roadmap",
    desc: "Explore how we are redefining digital boundaries through innovative software architecture and cloud-native solutions.",
    category: "Strategic Insight"
  },
  {
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
    date: "15 Jan, 2025",
    author: "Tech Lead",
    title: "The Future of Scalable Architecture in Enterprise Systems",
    desc: "Delve into the complexities of building robust systems that stand the test of time and massive user concurrency.",
    category: "Architecture"
  },
  {
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    date: "02 Feb, 2025",
    author: "Admin",
    title: "Transforming User Experience with AI-Driven Design",
    desc: "How artificial intelligence is revolutionizing the way we perceive and interact with modern digital interfaces.",
    category: "UI/UX & AI"
  },
];

export default function Newscard() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {newsData.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="group bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(6,66,104,0.12)] transition-all duration-500 hover:-translate-y-3"
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Category Badge */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="bg-[#4DB7FF] text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-lg">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-10">
                {/* Meta Info */}
                <div className="flex items-center gap-6 mb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <div className="flex items-center gap-2 group-hover:text-[#4DB7FF] transition-colors">
                    <Calendar size={14} className="text-[#4DB7FF]" />
                    {item.date}
                  </div>
                  <div className="flex items-center gap-2 group-hover:text-[#4DB7FF] transition-colors">
                    <User size={14} className="text-[#4DB7FF]" />
                    {item.author}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-[#064268] mb-4 leading-tight group-hover:text-[#4DB7FF] transition-colors line-clamp-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3">
                  {item.desc}
                </p>

                {/* Read More Link */}
                <Link
                  href={`/news/${index}`}
                  className="inline-flex items-center gap-4 text-[#064268] font-black text-xs uppercase tracking-[0.2em] group/link"
                >
                  <span className="relative">
                    Read Disclosure
                    <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#4DB7FF] group-hover/link:w-full transition-all duration-300"></div>
                  </span>
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover/link:bg-[#064268] group-hover/link:text-white transition-all duration-300 shadow-sm">
                    <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
