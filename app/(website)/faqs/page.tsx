"use client";

import CommonBanner from "@/components/about-us/CommonBanner";
import { useState, useEffect } from "react";
import { ChevronDown, Globe, Code, LifeBuoy, Zap, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import BasicProvider from "@/utils/BasicProvider";

const iconsList = [
  <Globe size={28} className="text-[#4DB7FF]" key="globe" />,
  <Code size={28} className="text-[#4DB7FF]" key="code" />,
  <LifeBuoy size={28} className="text-[#4DB7FF]" key="lifebuoy" />,
  <Zap size={28} className="text-[#4DB7FF]" key="zap" />,
  <MessageCircle size={28} className="text-[#4DB7FF]" key="msg" />
];

export default function FAQPage() {
  const [open, setOpen] = useState<string | null>(null);
  const [faqs, setFaqs] = useState<any[]>([]);
  const basicProvider: any = BasicProvider();
  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await basicProvider.getMethod("/api/faq?type=faq&count=100");
        if (response?.data?.data) {
          setFaqs(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching FAQs:", error);
      }
    };

    fetchFaqs();
  }, []);

  const toggle = (key: string) => {
    setOpen(open === key ? null : key);
  };

  return (
    <div className="bg-[#fcfcfc] min-h-screen">
      <CommonBanner
        title="FAQ's"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Find answers to your questions about our specialized IT solutions and digital strategies."
      />

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold uppercase tracking-widest rounded-full mb-4 italic">
              Knowledge Base
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#064268]">
              Frequently Asked <span className="text-[#4DB7FF]">Questions</span>
            </h2>
          </div>

          <div className="space-y-12">
            {faqs.map((section, sIdx) => {
              const Icon = iconsList[sIdx % iconsList.length];
              return (
                <div key={sIdx} className="space-y-6">
                  <div className="flex items-center gap-4 mb-4 border-l-4 border-[#4DB7FF] pl-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#064268] flex items-center justify-center shadow-lg">
                      {Icon}
                    </div>
                    <h3 className="text-2xl font-bold text-[#064268] tracking-tight">{section.title}</h3>
                  </div>

                  <div className="grid gap-4">
                    {section?.values?.map((item: any, qIdx: number) => {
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
                              {item.ques}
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
                                "{item.ans}"
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Premium CTA */}
          <div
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
