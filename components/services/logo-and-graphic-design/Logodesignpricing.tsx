import React from "react";

const Logodesignpricing = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-4">
            Logo & Graphic Design <span className="text-[#4DB7FF]">Pricing</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Affordable and transparent pricing for professional logo and graphic
            design services.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* Styled Table */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center border-collapse">
              <thead className="bg-gradient-to-r from-[#064268] to-[#0A5688] text-white">
                <tr>
                  <th className="px-6 py-5 text-left font-semibold tracking-wide uppercase text-xs">Work</th>
                  <th className="px-6 py-5 font-semibold tracking-wide uppercase text-xs">Number of Pages</th>
                  <th className="px-6 py-5 font-semibold tracking-wide uppercase text-xs">Price</th>
                  <th className="px-6 py-5 font-semibold tracking-wide uppercase text-xs">Per Page Price</th>
                  <th className="px-6 py-5 font-semibold tracking-wide uppercase text-xs">Content Writing</th>
                </tr>
              </thead>

              <tbody className="text-gray-700 divide-y divide-gray-100">

                {/* Highlight Row */}
                <tr className="bg-[#f8fafc] group">
                  <td className="px-6 py-4 text-left font-bold text-[#4DB7FF]">Design Services</td>
                  <td className="px-6 py-4 text-gray-400">—</td>
                  <td className="px-6 py-4 font-semibold text-[#064268]">Starting From</td>
                  <td className="px-6 py-4 text-gray-400">—</td>
                  <td className="px-6 py-4 text-gray-400">—</td>
                </tr>

                {[
                  ["Logo (2 Samples)", "-", "₹4,500", "-", "-"],
                  ["Visiting Card", "-", "₹1,500", "-", "-"],
                  ["Brochure", "-", "₹2,000", "1 Fold Brochure", "-"],
                  ["Banners / Posters", "-", "₹1,500", "-", "-"],
                  ["Facebook Poster / Banner", "-", "₹1,000", "-", "-"],
                  ["Letter Head", "-", "₹1,000", "-", "-"],
                  ["Envelope Design", "-", "₹800", "-", "-"],
                  ["Mug Design", "-", "₹600", "-", "-"],
                  ["CD Cover Design", "-", "₹700", "-", "-"],
                  ["Company Profile", "5 Pages", "₹3,000", "-", "Without Content"],
                  ["Product Catalogue", "5 Pages", "₹3,000", "-", "-"],
                  ["Restaurant Menu", "3 Pages", "₹2,500", "₹500 / extra", "-"],
                  ["Invitation Card", "-", "₹2,000", "-", "-"],
                  ["Magazine", "12 Pages", "₹10,000", "₹200 / page", "Without Content"],
                  ["Diary Cover Page", "-", "₹1,000", "-", "-"],
                  ["Website Banner / Slider", "-", "₹1,000", "Per Slide", "-"],
                  ["ID Card", "-", "₹500", "-", "-"],
                  ["T-Shirt Design", "-", "₹1,500", "-", "-"],
                ].map((row, index) => (
                  <tr key={index} className="hover:bg-blue-50/50 transition-colors duration-200">
                    <td className="px-6 py-4 text-left font-medium text-gray-800">{row[0]}</td>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className="px-6 py-4 text-gray-500">{cell}</td>
                    ))}
                  </tr>
                ))}

              </tbody>
            </table>
          </div>

          {/* CTA Footer inside table card */}
          <div className="bg-gray-50 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100">
            <div>
              <h4 className="text-lg font-bold text-[#064268]">Need a Custom Package?</h4>
              <p className="text-sm text-gray-500">Contact us to get a tailored quote for your specific brand requirements.</p>
            </div>
            <button className="bg-[#064268] hover:bg-[#4DB7FF] text-white transition-colors duration-300 px-8 py-3 rounded-xl font-semibold shadow-[0_8px_20px_rgba(6,66,104,0.2)]">
              Get Started
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Logodesignpricing;
