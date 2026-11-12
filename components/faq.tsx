"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FiChevronDown, FiArrowUpRight } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";

const fallbackFaqs = [
  {
    ques: "What services does Kodetri Technologies provide in Indore?",
    ans: "Kodetri Technologies specializes in custom website development, mobile app development (Android & iOS), scalable web applications, WordPress websites, UI/UX design, and tailored software solutions for businesses in Indore and globally.",
  },
  {
    ques: "How much does it cost to develop a website or software?",
    ans: "Our static website packages start at ₹4,999, dynamic websites at ₹8,999, and customized WordPress websites at ₹12,999. Custom software applications and mobile apps are quoted based on specific business features and project scope.",
  },
  {
    ques: "How long does it take to complete a web development project?",
    ans: "A standard business website typically takes 1 to 2 weeks. Custom web platforms, dynamic portals, and mobile applications generally take 3 to 6 weeks depending on requirements and custom design revisions.",
  },
  {
    ques: "Do you build SEO-friendly and mobile-responsive websites?",
    ans: "Yes, 100%. Every website and application we develop is fully responsive across mobile, tablet, and desktop devices, and built following Google's Core Web Vitals, fast loading speeds, and on-page SEO best practices.",
  },
  {
    ques: "Do you provide post-launch support and maintenance?",
    ans: "Yes, we provide dedicated ongoing support, security updates, regular backups, and feature enhancements to ensure your digital platform runs smoothly without downtime.",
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
        console.error("Error fetching FAQ by slug:", error);
      }
    };

    fetchFaqs();
  }, []);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.ques,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.ans,
      },
    })),
  };

  return (
    <section className="faq-section relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="faq-bg" />
      <div className="faq-overlay" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 flex justify-end">
        <div data-aos="fade-left" className="faq-card w-full max-w-xl rounded-2xl p-10 text-white">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <span>Frequently Asked Questions</span>
          </div>

          <h2 className="text-3xl font-bold mb-6">
            Got Questions? We Have Answers.
          </h2>

          <div className="divide-y divide-white/20">
            {faqs.map((item, index) => (
              <div key={index} className="py-4">
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="
                    w-full
                    flex
                    justify-between
                    items-center
                    text-left
                    text-base
                    font-medium
                    cursor-pointer
                    px-2
                    py-3
                    rounded-lg
                    transition
                    hover:bg-white/10
                    hover:text-cyan-300
                  "
                >
                  {item.ques}

                  <span
                    className={`transition-transform duration-300 ${activeIndex === index ? "rotate-180" : "rotate-0"
                      }`}
                  >
                    <FiChevronDown size={20} />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${activeIndex === index
                    ? "grid-rows-[1fr] opacity-100 mt-3"
                    : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-2 text-sm leading-relaxed text-white/90">
                      {item.ans}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm text-white/80">
              Have more questions?
            </span>

            <Link
              href="/contact"
              className="
                bg-white
                text-[#0A3D91]
                px-5
                py-2
                rounded-lg
                flex
                items-center
                gap-2
                text-sm
                font-semibold
                hover:bg-gray-100
                transition
              "
            >
              CONNECT US <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
