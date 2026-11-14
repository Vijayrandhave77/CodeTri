"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FiChevronDown, FiArrowUpRight } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";

const fallbackFaqs = [
  {
    ques: "How long does it take to develop a custom website or mobile application?",
    ans: "Project timelines depend on scope and complexity. A standard business website typically takes 2 to 3 weeks, while complex web applications, SaaS platforms, or mobile apps range from 6 to 12 weeks with bi-weekly sprint deliverables.",
  },
  {
    ques: "Do I get 100% ownership of the source code and intellectual property?",
    ans: "Yes, absolutely. Once final delivery and payment milestones are completed, 100% of the intellectual property, source code, design assets, and database architecture are handed over to you with full commercial rights.",
  },
  {
    ques: "Do you sign a Non-Disclosure Agreement (NDA) before project discussion?",
    ans: "Yes, we sign a strict mutual NDA before any technical discussion or document exchange to ensure complete confidentiality of your business concept, data, and intellectual property.",
  },
  {
    ques: "What post-launch warranty, maintenance, and support do you offer?",
    ans: "Every project includes a 90-day complimentary post-launch support and bug warranty. We also provide flexible monthly SLA maintenance packages covering cloud monitoring, OS/library security updates, and performance tuning.",
  },
  {
    ques: "Can your team scale or integrate AI features into our existing software?",
    ans: "Yes. Our team specializes in modernizing legacy codebases, refactoring monolithic apps into microservices, and integrating custom AI models, OpenAI APIs, automated workflows, and CRM/payment gateways.",
  },
  {
    ques: "What engagement and payment models does Kodetri offer?",
    ans: "We offer both Milestone-based Fixed Cost (ideal for well-defined scopes) and Dedicated Developer / Agile Time & Material models (best for evolving products requiring dedicated full-time engineers).",
  },
];

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [faqs, setFaqs] = useState<{ ques: string; ans: string }[]>(fallbackFaqs);
  const basicProvider: any = BasicProvider();

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await basicProvider.getMethod("/api/faq/home?type=home");
        const doc = response?.data;
        if (doc?.values && Array.isArray(doc.values) && doc.values.length > 0) {
          setFaqs(doc.values);
        }
      } catch (error) {
        // Fallback FAQs remain active
      }
    };

    fetchFaqs();
  }, []);

  return (
    <section className="faq-section relative overflow-hidden">
      {/* Updated Background Image */}
      <div
        className="faq-bg"
        style={{
          backgroundImage: "url('/img/external/faq-bg.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="faq-overlay" />

      <div className="relative max-w-7xl mx-auto px-6 py-12 lg:py-16 flex justify-end">
        <div data-aos="fade-left" className="faq-card w-full max-w-2xl rounded-2xl p-7 sm:p-10 text-white shadow-2xl backdrop-blur-md">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6">
            Frequently Asked Questions
          </h2>

          <div className="divide-y divide-white/20">
            {faqs.map((item, index) => (
              <div key={index} className="py-3.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="
                    w-full
                    flex
                    justify-between
                    items-center
                    text-left
                    text-sm
                    sm:text-base
                    font-medium
                    cursor-pointer
                    px-2
                    py-2.5
                    rounded-lg
                    transition
                    hover:bg-white/10
                    hover:text-cyan-300
                  "
                >
                  <span className="pr-4">{item.ques}</span>

                  <span
                    className={`shrink-0 transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    <FiChevronDown size={20} />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    activeIndex === index
                      ? "grid-rows-[1fr] opacity-100 mt-2.5"
                      : "grid-rows-[0fr] opacity-0 mt-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-2 text-xs sm:text-sm leading-relaxed text-white/90">
                      {item.ans}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-5 border-t border-white/20 flex items-center justify-between">
            <span className="text-xs sm:text-sm text-white/80">
              Have more questions?
            </span>

            <Link
              href="/contact"
              className="
                bg-white
                text-[#0A3D91]
                px-5
                py-2.5
                rounded-xl
                flex
                items-center
                gap-2
                text-xs
                sm:text-sm
                font-bold
                hover:bg-gray-100
                transition
                shadow-md
              "
            >
              CONNECT US <FiArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
