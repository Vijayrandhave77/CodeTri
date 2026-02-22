"use client";
import React from 'react';
import {
  Globe,
  TrendingUp,
  Users,
  DollarSign,
  Award,
  Zap,
  Smile,
  Smartphone,
  Lightbulb
} from 'lucide-react';

export default function InvestmentBenefits() {
  const benefits = [
    { title: "Market Presence", desc: "Tap into the world's most popular OS to reach a diverse, massive audience globally.", icon: <Smartphone /> },
    { title: "Business Growth", desc: "Transform your digital footprint into a growth engine by offering value directly on mobile.", icon: <TrendingUp /> },
    { title: "User Engagement", desc: "Build a 1-to-1 connection with customers through customized experiences.", icon: <Users /> },
    { title: "Revenue Streams", desc: "Unlock profitability through in-app ads, subscriptions, and specialized mobile commerce.", icon: <DollarSign /> },
    { title: "Brand Authority", desc: "Strengthen your identity and leave a lasting impression with a high-performance presence.", icon: <Award /> },
    { title: "Competitive Edge", desc: "Stay ahead in a crowded market by being where your customers spend most of their time.", icon: <Zap /> },
    { title: "Frictionless UX", desc: "Simplify how users interact with your products through intuitive, mobile-first navigation.", icon: <Smile /> },
    { title: "Global Reach", desc: "Expand effortlessly into international markets across different regions and languages.", icon: <Globe /> },
    { title: "Innovation", desc: "Leverage cutting-edge features to experiment and lead your industry with new ideas.", icon: <Lightbulb /> }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#4DB7FF]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            WHY CHOOSE US
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Investment <span className="text-[#4DB7FF]">Benefits</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Strategic advantages of building your mobile presence with our expert team.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] transition-all duration-300 relative overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              {/* Hover Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#064268] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="w-14 h-14 bg-[#f0f9ff] text-[#4DB7FF] group-hover:bg-[#064268] group-hover:text-white rounded-2xl flex items-center justify-center text-2xl mb-6 transition-colors duration-300">
                {React.cloneElement(item.icon as React.ReactElement<any>, { size: 28 })}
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

        <div className="mt-16 text-center" data-aos="fade-up">
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-10 py-4 bg-[#064268] text-white font-bold rounded-xl hover:bg-[#4DB7FF] transition-all duration-300 shadow-lg hover:shadow-[#4DB7FF]/30 group"
          >
            Start Your Journey
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
