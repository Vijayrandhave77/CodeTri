"use client";
import React from "react";

export default function AppDevelopmentPricing() {
  const plans = [
    { title: "Static", costInr: "5,999", costUsd: "79", perks: ["1-2 Screens", "Basic UI/UX", "No Backend", "WhatsApp Integration", "Domain & Hosting (Billed Separately)"] },
    { title: "Standard", costInr: "34,999", costUsd: "429", perks: ["Up to 10 Screens", "User Login", "Admin Dashboard", "Push Notifications", "Domain & Hosting (Billed Separately)"], highlight: true },
    { title: "Ecommerce", costInr: "79,999", costUsd: "949", perks: ["Unlimited Products", "Payment Gateway", "Order Management", "Inventory Sync", "Domain & Hosting (Billed Separately)"] },
    { title: "Custom", costInr: "Ask Us", costUsd: "", perks: ["AI/ML Features", "Bespoke Architecture", "Multi-Platform", "Dedicated Support", "Domain & Hosting (Billed Separately)"] }
  ];

  const handleGetQuote = (plan: any) => {
    const service = "Mobile App Development";
    const tier = plan.title;
    const price = plan.costInr !== "Ask Us" ? `₹${plan.costInr}` : "Custom Quote";
    const features = plan.perks.join(",");

    const url = `/quotation?service=${encodeURIComponent(service)}&package=${encodeURIComponent(tier)}&price=${encodeURIComponent(price)}&features=${encodeURIComponent(features)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            PRICING OPTIONS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Mobile App Development <span className="text-[#4DB7FF]">Investment</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Transparent pricing models tailored for startups and global enterprises.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`group relative bg-white border border-gray-100 rounded-3xl p-8 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(6,66,104,0.1)] ${plan.highlight ? 'ring-2 ring-[#4DB7FF] shadow-xl' : 'shadow-md'}`}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Hover Accent Bar - Only for non-highlighted cards to avoid clash with badge */}
              {!plan.highlight && (
                <div className="absolute top-0 left-0 w-full h-1 bg-[#064268] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-3xl"></div>
              )}

              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#064268] text-white px-6 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest z-10 shadow-lg border border-[#4DB7FF]">
                  Most Popular
                </div>
              )}

              <h3 className="text-[#064268] text-sm font-bold uppercase tracking-widest mb-4">
                {plan.title}
              </h3>

              <div className="flex items-baseline mb-8" style={{ gap: '4px', flexWrap: 'nowrap' }}>
                <span className="text-4xl font-extrabold text-[#064268] group-hover:text-[#4DB7FF] transition-colors duration-300 whitespace-nowrap">
                  {plan.costInr !== "Ask Us" ? `₹${plan.costInr}` : plan.costInr}
                </span>
                {plan.costUsd && (
                  <span className="text-[#6b7280] font-medium whitespace-nowrap" style={{ fontSize: '1.2rem' }}>
                    /${plan.costUsd}
                  </span>
                )}
                {plan.costInr !== "Ask Us" && <span className="text-gray-400 text-sm ml-1 whitespace-nowrap">/start</span>}
              </div>

              <ul className="flex-grow space-y-4 mb-10">
                {plan.perks.map((perk, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 text-sm leading-tight border-b border-gray-50 pb-3 last:border-0">
                    <div className="w-5 h-5 rounded-full bg-[#f0f9ff] flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-[#4DB7FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {perk}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleGetQuote(plan)}
                className="w-full text-center py-4 bg-[#064268] text-white rounded-xl font-bold text-sm tracking-wide transition-all duration-300 hover:bg-[#4DB7FF] hover:shadow-lg hover:shadow-[#4DB7FF]/20 active:scale-95"
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
