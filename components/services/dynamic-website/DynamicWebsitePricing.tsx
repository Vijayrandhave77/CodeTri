"use client";
import React from "react";

const DynamicWebsitePricing = () => {
  const tiers = ["Basic", "Business", "Professional", "Creative", "Extra Creative"];
  const pricingData = [
    { label: "Price", values: ["₹4,490", "₹9,990", "₹19,990", "₹39,990", "₹79,990"], isHighlight: true },
    { label: "Design Quality", values: ["Basic", "Business", "Professional", "Creative", "Highly Animated"] },
    { label: "Home Page", values: ["✔", "✔", "✔", "✔", "✔"] },
    { label: "Number of Pages", values: ["5", "8", "12", "15", "Unlimited"] },
    { label: "Navigation System", values: ["✔", "✔", "✔", "✔", "Editable"] },
    { label: "Domain (Billed Separately)", values: ["—", ".in", ".com/.net/.in", ".com/.net/.in", ".com/.net/.in"] },
    { label: "Web Space (Billed Separately)", values: ["300 MB", "500 MB", "700 MB", "1 GB", "2 GB"] },
    { label: "Email IDs (1 Year)", values: ["1", "2", "3", "5", "7"] },
    { label: "Inquiry Page", values: ["✔", "✔", "✔", "✔", "✔"] },
    { label: "Secure Admin Panel", values: ["✔", "✔", "✔", "✔", "✔"] },
    { label: "Editable Content", values: ["✔", "✔", "✔", "✔", "✔"] },
    { label: "Blog Page", values: ["✔", "✔", "With Comments", "With Comments", "With Comments"] },
    { label: "Zoom Gallery", values: ["✔", "✔", "✔", "✔", "✔"] },
    { label: "Editable Slider", values: ["—", "—", "✔", "✔", "✔"] },
    { label: "Number of Sliders", values: ["1", "2", "3", "—", "Unlimited"] },
    { label: "Parallax Effect", values: ["No", "1", "2", "3", "Unlimited"] },
    { label: "Menu Creation", values: ["—", "—", "✔", "✔", "✔"] },
    { label: "Free Android App", values: ["—", "—", "—", "✔", "✔"] },
    { label: "Multiple Users", values: ["—", "—", "✔", "✔", "✔"] },
    { label: "Mobile Friendly", values: ["—", "✔", "✔", "✔", "✔"] },
    { label: "SEO Friendly", values: ["✔", "✔", "✔", "✔", "✔"] },
    { label: "Forms", values: ["1", "1", "2", "2", "Multiple"] },
    { label: "Social Integration", values: ["—", "—", "✔", "✔", "✔"] },
    { label: "Google Map", values: ["—", "—", "✔", "✔", "✔"] },
    { label: "WhatsApp Chat", values: ["—", "—", "✔", "✔", "✔"] },
    { label: "Live Chat", values: ["—", "—", "—", "—", "✔"] },
    { label: "SSL Certificate", values: ["—", "—", "—", "—", "✔"] },
    { label: "On-Page SEO", values: ["—", "—", "—", "—", "✔"] },
  ];

  const handleGetQuote = (tierIndex: number) => {
    const tier = tiers[tierIndex];
    const price = pricingData[0].values[tierIndex];
    const features = pricingData
      .slice(1)
      .filter((row) => row.values[tierIndex] !== "—" && row.values[tierIndex] !== "No")
      .map((row) => {
        const val = row.values[tierIndex];
        return val === "✔" ? row.label : `${row.label}: ${val}`;
      })
      .join(",");

    const url = `/quotation?service=Dynamic Website&package=${tier}&price=${price}&features=${encodeURIComponent(features)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            PRICING TABLES
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Dynamic Website <span className="text-[#4DB7FF]">Packages</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Scalable solutions carefully crafted to meet your business needs in India.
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

              <tr className="bg-gray-50/50">
                <td className="px-6 py-6 text-left font-bold text-[#064268]">Extra Pages</td>
                <td className="px-4 py-6 text-center font-medium" colSpan={5}>
                  Starting from <span className="text-[#4DB7FF] font-bold">₹500</span> per additional page
                </td>
              </tr>

              <tr className="bg-[#064268]/5">
                <td className="px-6 py-8 text-left font-bold text-[#064268]">Ready to Grow?</td>
                {tiers.map((_, i) => (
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

export default DynamicWebsitePricing;
