"use client";

import CommonBanner from "@/components/about-us/CommonBanner";
import { useState } from "react";

const faqData = [
  {
    title: "Online Marketing Questions",
    icon: "https://cdn-icons-png.flaticon.com/512/2983/2983788.png",
    questions: [
      {
        q: "What is the best way to increase website traffic?",
        a: "SEO, content marketing, PPC advertising, and social media together increase quality traffic.",
      },
      {
        q: "How can online marketing improve lead generation?",
        a: "Targeted campaigns, landing pages, analytics, and automation improve lead quality.",
      },
    ],
  },
  {
    title: "Web Development Questions",
    icon: "https://cdn-icons-png.flaticon.com/512/841/841364.png",
    questions: [
      {
        q: "Which technologies do you use?",
        a: "We use React, Next.js, Node.js, MongoDB, and modern frameworks.",
      },
      {
        q: "Do you provide custom admin dashboards?",
        a: "Yes, we design scalable and secure custom dashboards.",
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
    <>
      <CommonBanner
        title="Faq's"
        imageUrl="/img/banner.jpeg"
        lineColor="border-primary"
        height="h-[400px]"
        subtitle="We are dedicated to providing the best service with our professional team."
      />

      <section className="faq-page py-24">
        <div className="max-w-5xl mx-auto px-5 space-y-20">
          {faqData.map((section, sIdx) => (
            <div key={sIdx} className="faq-page-card">
              {/* Header */}
              <div className="faq-page-header">
                <div className="flex items-center gap-4">
                  <div className="faq-page-icon">
                    <img src={section.icon} alt="" />
                  </div>
                  <h3>{section.title}</h3>
                </div>
                <span className="faq-page-plus">+</span>
              </div>

              {/* Body */}
              <div className="faq-page-body">
                {section.questions.map((item, qIdx) => {
                  const key = `${sIdx}-${qIdx}`;
                  const isOpen = open === key;

                  return (
                    <div key={key} className="faq-page-item">
                      <button
                        onClick={() => toggle(key)}
                        className="faq-page-question"
                      >
                        <span>{item.q}</span>
                        <span
                          className={`faq-page-toggle ${
                            isOpen ? "open" : ""
                          }`}
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="faq-page-answer">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* CTA */}
          <div className="faq-page-cta">
            <p>
              Can’t find the answer?{" "}
              <span>Contact us for more info.</span>
            </p>
            <button>Contact Us →</button>
          </div>
        </div>
      </section>
    </>
  );
}
