"use client";
import React from "react";

const StaticWebsitePricing = () => {
  const tiers = ["Basic", "Business", "Professional", "Creative", "Extra Creative"];
  const pricingData = [
    { label: "Price", values: ["₹2,990", "₹6,990", "₹14,990", "₹29,990", "₹59,990"], isHighlight: true },
    { label: "Design Quality", values: ["Basic", "Business", "Professional", "Creative", "Highly Animated"] },
    { label: "Home Page", values: ["✔", "✔", "✔", "✔", "✔"] },
    { label: "Number of Pages", values: ["5", "7", "15", "15", "15"] },
    { label: "Navigation System", values: ["✔", "✔", "✔", "✔", "✔"] },
    { label: "Domain (Billed Separately)", values: ["—", ".in", ".com / .in / .net", ".com / .in / .net / .org", ".com / .in / .net / .org"] },
    { label: "Web Space (Billed Separately)", values: ["100 MB", "1 GB", "5 GB", "Unlimited", "Unlimited"] },
    { label: "Email Accounts", values: ["1", "1", "2", "5", "5"] },
    { label: "Inquiry Page", values: ["1", "1", "1", "1", "1"] },
    { label: "Mobile & Tablet Friendly", values: ["—", "✔", "✔", "✔", "✔"] },
    { label: "Social Media Integration", values: ["—", "—", "✔", "✔", "✔"] },
    { label: "Google Map Integration", values: ["—", "—", "✔", "✔", "✔"] },
    { label: "Live Chat", values: ["—", "—", "—", "✔", "✔"] },
    { label: "WhatsApp Integration", values: ["—", "—", "✔", "✔", "✔"] },
  ];

  const handleGetQuote = (tierIndex: number) => {
    const tier = tiers[tierIndex];
    const price = pricingData[0].values[tierIndex];
    const features = pricingData
      .slice(1)
      .filter((row) => row.values[tierIndex] !== "—")
      .map((row) => {
        const val = row.values[tierIndex];
        return val === "✔" ? row.label : `${row.label}: ${val}`;
      })
      .join(",");

    const url = `/quotation?service=Static Website&package=${tier}&price=${price}&features=${encodeURIComponent(features)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            AFFORDABLE PLANS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Static Website <span className="text-[#4DB7FF]">Packages</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Kodetri offers affordable static website design packages in India, designed for startups and small businesses.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        <div className="overflow-x-auto rounded-3xl shadow-2xl border border-gray-100" data-aos="fade-up">
          <table className="w-full text-sm text-center border-collapse">
            <thead>
              <tr className="bg-[#064268] text-white">
                <th className="px-6 py-6 text-left font-bold uppercase tracking-wider">Features</th>
                {tiers.map((tier) => (
                  <th key={tier} className="px-4 py-6 font-bold uppercase tracking-wider">{tier}</th>
                ))}
              </tr>
            </thead>

            <tbody className="text-gray-700 bg-white">
              {pricingData.map((row, idx) => (
                <tr
                  key={idx}
                  className={`
                    border-b border-gray-50 transition-colors duration-200 hover:bg-gray-50/50
                    ${row.isHighlight ? "bg-[#f0f9ff] font-bold text-[#064268]" : ""}
                  `}
                >
                  <td className="px-6 py-4 text-left font-medium border-r border-gray-50">{row.label}</td>
                  {row.values.map((val, i) => (
                    <td key={i} className={`px-4 py-4 border-r border-gray-50 last:border-0 ${val === "✔" ? "text-green-500 font-bold text-lg" : ""}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              ))}

              <tr className="bg-gray-50/50 text-gray-900 font-medium">
                <td className="px-6 py-6 text-left font-bold text-[#064268]">Extra Pages</td>
                <td className="px-4 py-6 text-center" colSpan={5}>
                  Add more pages for just <span className="text-[#4DB7FF] font-bold">₹500</span> per page
                </td>
              </tr>

              <tr className="bg-[#064268]/5">
                <td className="px-6 py-8 text-left font-bold text-[#064268]">Start Your Site</td>
                {tiers.map((tier, i) => (
                  <td key={i} className="px-4 py-8">
                    <button 
                      onClick={() => handleGetQuote(i)}
                      className="w-full bg-[#064268] text-white py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:bg-[#4DB7FF] hover:shadow-lg hover:shadow-[#4DB7FF]/30 active:scale-95"
                    >
                      Get Quote
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default StaticWebsitePricing;
