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
      {
        q: "What are the benefits of PPC advertising?",
        a: "PPC gives instant visibility, precise targeting, and measurable ROI.",
      },
      {
        q: "How do you measure campaign success?",
        a: "By tracking conversions, CTR, engagement, and ROI using analytics tools.",
      },
    ],
  },
  {
    title: "Mobile App Development Questions",
    icon: "https://cdn-icons-png.flaticon.com/512/599/599305.png",
    questions: [
      {
        q: "What is the typical timeline for developing a mobile app?",
        a: "Usually 8–16 weeks depending on features and complexity.",
      },
      {
        q: "Do you build both Android and iOS apps?",
        a: "Yes, we build native and cross-platform apps for both Android and iOS.",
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
  const [open, setOpen] = useState(null);

  const toggle = (key: any) => {
    setOpen(open === key ? null : key);
  };

  return (
    <>
      <CommonBanner
        title="Faq's"
        imageUrl="/img/aboutbanner.png"
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <section className="py-24 bg-gradient-to-br from-[#eef4ff] to-[#f8fbff]">
        <div className="max-w-5xl mx-auto px-5 space-y-20">
          {/* FAQ CATEGORIES */}
          {faqData.map((section, sIdx) => (
            <div
              key={sIdx}
              className="
              relative rounded-2xl
              bg-transparent
              backdrop-blur-md
              shadow-[0_25px_70px_rgba(59,130,246,0.18)]
              pt-8
            "
            >
              {/* CATEGORY HEADER (MERGED LOOK) */}
              <div className="px-6 pb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <img src={section.icon} alt="" className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800">
                    {section.title}
                  </h3>
                </div>

                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-md text-white text-xl">
                  +
                </div>
              </div>

              {/* QUESTIONS */}
              <div className="divide-y divide-slate-200/60 px-6 pb-6">
                {section.questions.map((item, qIdx) => {
                  const key = `${sIdx}-${qIdx}`;
                  const isOpen = open === key;

                  return (
                    <div key={key} className="py-5">
                      <button
                        onClick={() => toggle(key)}
                        className="flex w-full items-center justify-between text-left"
                      >
                        <span className="font-medium text-slate-700">
                          {item.q}
                        </span>
                        <span
                          className="
                          w-9 h-9 rounded-full
                          bg-blue-500 text-white
                          flex items-center justify-center
                          transition-transform
                        "
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="mt-3 text-sm text-slate-600 max-w-3xl">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* 🔥 CONTACT CTA SECTION (FAQ BOTTOM) */}
          <div className="pt-10">
            <div
              className="
              relative overflow-hidden
              rounded-full
              px-10 py-14
              bg-gradient-to-r from-[#edf3ff] via-[#f4f8ff] to-[#edf3ff]
              shadow-[0_30px_80px_rgba(59,130,246,0.25)]
              flex flex-col items-center text-center
            "
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.12),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.12),transparent_40%)]" />

              <div className="relative z-10">
                <p className="text-2xl font-medium text-slate-700">
                  Can’t find the answer?{" "}
                  <span className="text-blue-600 font-semibold">
                    Contact us for more info.
                  </span>
                </p>

                <button
                  className="
                  mt-8 inline-flex items-center gap-3
                  px-10 py-4 rounded-xl
                  bg-gradient-to-r from-blue-600 to-blue-500
                  text-white text-lg font-semibold
                  shadow-lg
                  transition-all duration-300
                  hover:scale-105 hover:shadow-xl
                "
                >
                  Contact Us
                  <span className="text-2xl leading-none">›</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
