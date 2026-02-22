"use client";
import React from "react";
import {
  Zap,
  ShieldCheck,
  LayoutTemplate,
  Store,
  Search,
  Wallet
} from "lucide-react";

const features = [
  {
    title: "Easy to Manage",
    desc: "Update pages, content, and media anytime without technical expertise, keeping your site fresh and engaging.",
    icon: LayoutTemplate
  },
  {
    title: "SEO Supportive",
    desc: "Built with SEO-friendly architecture that helps search engines index your content efficiently and improve visibility.",
    icon: Search
  },
  {
    title: "Cost-Efficient",
    desc: "Dynamic websites offer long-term value with scalable features, making them a budget-friendly solution for growth.",
    icon: Wallet
  },
  {
    title: "Multi-Functional",
    desc: "Supports blogs, contact forms, admin panels, and galleries—designed to keep visitors engaged longer.",
    icon: Store
  },
  {
    title: "Responsive Design",
    desc: "Delivers a seamless experience across mobiles, tablets, and desktops with advanced responsive layouts.",
    icon: Zap
  },
  {
    title: "User Interaction",
    desc: "Interactive elements and modern visuals encourage users to explore and interact more with your website.",
    icon: ShieldCheck
  }
];

export default function DynamicWebsiteFeatures() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#4DB7FF]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            POWERFUL FEATURES
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Dynamic Site <span className="text-[#4DB7FF]">Capabilities</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Flexible, interactive, and scalable features designed to grow alongside your business.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] transition-all duration-300 relative overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              {/* Hover Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#064268] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="w-14 h-14 bg-[#f0f9ff] text-[#4DB7FF] group-hover:bg-[#064268] group-hover:text-white rounded-2xl flex items-center justify-center text-2xl mb-6 transition-colors duration-300">
                <item.icon className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-[#064268] mb-4 group-hover:text-[#4DB7FF] transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
