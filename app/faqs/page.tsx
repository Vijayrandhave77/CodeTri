"use client";

import CommonBanner from "@/components/about-us/CommonBanner";
import { useState } from "react";
import { ChevronDown, Globe, Code, LifeBuoy, Zap, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const faqData = [
  {
    title: "Digital Marketing & Strategy",
    icon: <Globe size={28} className="text-[#4DB7FF]" />,
    questions: [
      {
        q: "How does Kodetri help increase website traffic?",
        a: "We deploy a multi-faceted approach combining advanced SEO techniques, strategic content marketing, and targeted PPC campaigns to drive high-quality, relevant traffic to your platform.",
      },
      {
        q: "What is your approach to lead generation?",
        a: "We focus on data-driven lead generation through optimized landing pages, precise conversion rate optimization (CRO), and automated nurture sequences that turn visitors into loyal customers.",
      },
    ],
  },
  {
    title: "Technology & Web Excellence",
    icon: <Code size={28} className="text-[#4DB7FF]" />,
    questions: [
      {
        q: "What technologies do you specialize in?",
        a: "Our core stack includes React, Next.js, Node.js, and MongoDB. We also leverage cloud solutions (AWS/Azure) and modern DevOps practices to ensure scalable and secure deployments.",
      },
      {
        q: "Can you build custom administrative dashboards?",
        a: "Absolutely. We specialize in creating bespoke, high-performance dashboards that provide real-time analytics and intuitive control over your entire digital infrastructure.",
      },
    ],
  },
  {
    title: "Support & Infrastructure",
    icon: <LifeBuoy size={28} className="text-[#4DB7FF]" />,
    questions: [
      {
        q: "Do you provide post-launch maintenance?",
        a: "Yes, we offer comprehensive 24/7 maintenance and support packages to ensure your platform remains secure, updated, and performing at its peak potential.",
      },
      {
        q: "How do you handle security protocols?",
        a: "Security is built into our DNA. We implement end-to-end encryption, regular security audits, and follow industry best practices like OWASP to protect your data integrity.",
      },
    ],
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpen(open === key ? null : key);
  };

  return (
    <div className="bg-[#fcfcfc] min-h-screen">
      <CommonBanner
        title="FAQ's"
        imageUrl="/img/banner.jpeg"
        height="h-[450px]"
        subtitle="Find answers to your questions about our specialized IT solutions and digital strategies."
      />

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold uppercase tracking-widest rounded-full mb-4 italic">
              Knowledge Base
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#064268]">
              Frequently Asked <span className="text-[#4DB7FF]">Questions</span>
            </h2>
          </div>

          <div className="space-y-12">
            {faqData.map((section, sIdx) => (
              <div key={sIdx} className="space-y-6" data-aos="fade-up" data-aos-delay={sIdx * 100}>
                <div className="flex items-center gap-4 mb-4 border-l-4 border-[#4DB7FF] pl-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#064268] flex items-center justify-center shadow-lg">
                    {section.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-[#064268] tracking-tight">{section.title}</h3>
                </div>

                <div className="grid gap-4">
                  {section.questions.map((item, qIdx) => {
                    const key = `${sIdx}-${qIdx}`;
                    const isOpen = open === key;

                    return (
                      <div
                        key={key}
                        className={`group border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? "bg-white shadow-xl ring-1 ring-[#4DB7FF]/10" : "bg-white hover:border-[#4DB7FF]/30 shadow-sm"
                          }`}
                      >
                        <button
                          onClick={() => toggle(key)}
                          className="w-full text-left px-8 py-6 flex items-center justify-between gap-4 transition-colors"
                        >
                          <span className={`text-lg font-bold transition-colors ${isOpen ? "text-[#4DB7FF]" : "text-[#064268] group-hover:text-[#4DB7FF]"}`}>
                            {item.q}
                          </span>
                          <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#4DB7FF] text-white rotate-180" : "bg-gray-50 text-[#064268] group-hover:bg-[#064268] group-hover:text-white"
                            }`}>
                            <ChevronDown size={18} />
                          </div>
                        </button>

                        <div
                          className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
                            }`}
                        >
                          <div className="px-8 pb-8">
                            <div className="h-px bg-gray-100 mb-6 w-1/4"></div>
                            <p className="text-gray-500 font-medium leading-relaxed text-base italic">
                              "{item.a}"
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Premium CTA */}
          <div
            data-aos="zoom-in"
            className="mt-24 relative overflow-hidden bg-[#064268] rounded-[40px] p-10 md:p-16 text-center text-white shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#4DB7FF]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#4DB7FF]/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10 space-y-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-[#4DB7FF]/10 text-[#4DB7FF] mb-2 border border-white/5 shadow-inner">
                <MessageCircle size={36} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-extrabold mb-4">Still Have Questions?</h3>
                <p className="text-gray-300 text-lg font-medium max-w-2xl mx-auto">
                  Our strategic advisors are ready to help you navigate your digital transformation journey with clarity and expertise.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-10 py-5 bg-[#4DB7FF] text-[#064268] font-black uppercase tracking-widest rounded-2xl hover:bg-white transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-[#4DB7FF]/20 group"
              >
                Connect with us
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
