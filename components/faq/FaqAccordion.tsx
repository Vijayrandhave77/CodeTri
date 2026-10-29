"use client";

import { useState } from "react";
import { ChevronDown, Globe, Code, LifeBuoy, Zap, MessageCircle } from "lucide-react";

interface FaqItem {
  ques: string;
  ans: string;
}

interface FaqSection {
  title: string;
  values?: FaqItem[];
}

interface FaqAccordionProps {
  initialFaqs: FaqSection[];
}

const iconsList = [
  <Globe size={28} className="text-[#4DB7FF]" key="globe" />,
  <Code size={28} className="text-[#4DB7FF]" key="code" />,
  <LifeBuoy size={28} className="text-[#4DB7FF]" key="lifebuoy" />,
  <Zap size={28} className="text-[#4DB7FF]" key="zap" />,
  <MessageCircle size={28} className="text-[#4DB7FF]" key="msg" />
];

export default function FaqAccordion({ initialFaqs }: FaqAccordionProps) {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpen(open === key ? null : key);
  };

  return (
    <div className="space-y-12">
      {initialFaqs.map((section, sIdx) => {
        const Icon = iconsList[sIdx % iconsList.length];
        return (
          <div key={sIdx} className="space-y-6" data-aos="fade-up" data-aos-delay={sIdx * 100}>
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
                    className={`group border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen ? "bg-white shadow-xl ring-1 ring-[#4DB7FF]/10" : "bg-white hover:border-[#4DB7FF]/30 shadow-sm"
                    }`}
                  >
                    <button
                      onClick={() => toggle(key)}
                      className="w-full text-left px-8 py-6 flex items-center justify-between gap-4 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className={`text-lg font-bold transition-colors ${isOpen ? "text-[#4DB7FF]" : "text-[#064268] group-hover:text-[#4DB7FF]"}`}>
                        {item.ques}
                      </span>
                      <div
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isOpen ? "bg-[#4DB7FF] text-white rotate-180" : "bg-gray-50 text-[#064268] group-hover:bg-[#064268] group-hover:text-white"
                        }`}
                      >
                        <ChevronDown size={18} />
                      </div>
                    </button>

                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden ${
                        isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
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
  );
}

