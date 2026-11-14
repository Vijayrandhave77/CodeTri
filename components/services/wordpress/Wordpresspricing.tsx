"use client";
import React from "react";

const Wordpresspricing = () => {
  const handleGetQuote = (index: number) => {
    const tiers = ["Basic WP", "Business", "Blog", "E-Commerce", "Custom"];
    const prices = ["₹8,000 – ₹15,000", "₹15,000 – ₹30,000", "₹20,000 – ₹35,000", "₹25,000 – ₹60,000+", "₹50,000 – ₹1.5L+"];
    const featureRows = [
      ["Number of Pages", "5", "7–10", "Blog + Pages", "Products", "As Required"],
      ["Domain (Billed Separately)", "✔", "✔", "✔", "✔", "✔"],
      ["Hosting (Billed Separately)", "✔", "✔", "✔", "✔", "✔"],
      ["Responsive Design", "✔", "✔", "✔", "✔", "✔"],
      ["Theme Type", "Basic", "Premium", "Premium", "WooCommerce", "Custom"],
      ["Contact Form", "✔", "✔", "✔", "✔", "✔"],
      ["SEO Setup", "Basic", "Friendly", "Advanced", "Friendly", "Advanced"],
      ["Blog System", "—", "—", "✔", "✔", "✔"],
      ["Payment Gateway", "—", "—", "—", "✔", "✔"],
      ["Order Management", "—", "—", "—", "✔", "✔"],
      ["Delivery Time", "5–7 Days", "7–12 Days", "10-15 Days", "15-25 Days", "Custom"],
    ];

    const tier = tiers[index];
    const price = prices[index];
    const features = featureRows
      .filter((row) => row[index + 1] !== "—")
      .map((row) => {
        const val = row[index + 1];
        return val === "✔" ? row[0] : `${row[0]}: ${val}`;
      })
      .join(",");

    const url = `/quotation?service=WordPress Development&package=${tier}&price=${price}&features=${encodeURIComponent(features)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            PRICING PLANS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            WordPress Development <span className="text-[#4DB7FF]">Packages</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Choose the right WordPress package for your business, blog, or eCommerce store with transparent pricing and timelines.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100" data-aos="fade-up" data-aos-delay="100">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center border-collapse">
              <thead>
                <tr className="bg-[#064268] text-white">
                  <th className="px-6 py-6 text-left font-bold text-base border-b border-[#ffffff10]">Features</th>
                  <th className="px-6 py-6 font-bold text-base border-b border-[#ffffff10]">Basic WP</th>
                  <th className="px-6 py-6 font-bold text-base border-b border-[#ffffff10]">Business</th>
                  <th className="px-6 py-6 font-bold text-base border-b border-[#ffffff10]">Blog</th>
                  <th className="px-6 py-6 font-bold text-base border-b border-[#ffffff10]">E-Commerce</th>
                  <th className="px-6 py-6 font-bold text-base border-b border-[#ffffff10]">Custom</th>
                </tr>
              </thead>

              <tbody className="text-gray-700">
                {/* Price Row */}
                <tr className="bg-[#f0f9ff] font-bold text-[#064268]">
                  <td className="px-6 py-5 text-left border-b border-gray-100">Price Range</td>
                  <td className="px-6 py-5 border-b border-gray-100 text-[#4DB7FF]">₹8,000 – ₹15,000</td>
                  <td className="px-6 py-5 border-b border-gray-100 text-[#4DB7FF]">₹15,000 – ₹30,000</td>
                  <td className="px-6 py-5 border-b border-gray-100 text-[#4DB7FF]">₹20,000 – ₹35,000</td>
                  <td className="px-6 py-5 border-b border-gray-100 text-[#4DB7FF]">₹25,000 – ₹60,000+</td>
                  <td className="px-6 py-5 border-b border-gray-100 text-[#4DB7FF]">₹50,000 – ₹1.5L+</td>
                </tr>

                {[
                  ["Number of Pages", "5", "7–10", "Blog + Pages", "Products", "As Required"],
                  ["Domain (Billed Separately)", "✔", "✔", "✔", "✔", "✔"],
                  ["Hosting (Billed Separately)", "✔", "✔", "✔", "✔", "✔"],
                  ["Responsive Design", "✔", "✔", "✔", "✔", "✔"],
                  ["Theme Type", "Basic", "Premium", "Premium", "WooCommerce", "Custom"],
                  ["Contact Form", "✔", "✔", "✔", "✔", "✔"],
                  ["SEO Setup", "Basic", "Friendly", "Advanced", "Friendly", "Advanced"],
                  ["Blog System", "—", "—", "✔", "✔", "✔"],
                  ["Payment Gateway", "—", "—", "—", "✔", "✔"],
                  ["Order Management", "—", "—", "—", "✔", "✔"],
                  ["Delivery Time", "5–7 Days", "7–12 Days", "10-15 Days", "15-25 Days", "Custom"],
                ].map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 text-left border-b border-gray-100 font-medium text-[#064268]">{row[0]}</td>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className="px-6 py-4 border-b border-gray-100">{cell}</td>
                    ))}
                  </tr>
                ))}

                {/* CTA Row */}
                <tr className="bg-white">
                  <td className="px-6 py-8 text-left font-bold text-[#064268]">Action</td>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <td key={i} className="px-6 py-8">
                      <button 
                        onClick={() => handleGetQuote(i)}
                        className="bg-[#064268] hover:bg-[#4DB7FF] text-white transition-all duration-300 px-6 py-2.5 rounded-full font-bold shadow-md hover:shadow-lg hover:shadow-[#4DB7FF]/20 text-xs uppercase tracking-wider"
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
      </div>
    </section>
  );
};

export default Wordpresspricing;

