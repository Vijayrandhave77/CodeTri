import React from "react";

const Logodesignpricing = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#033a69]">
            Logo & Graphic Design Pricing
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Affordable and transparent pricing for professional logo and graphic
            design services.
          </p>
        </div>

        {/* Styled Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-sm text-center">
            <thead className="bg-[#033a69] text-white">
              <tr>
                <th className="border border-gray-300 px-4 py-4 text-left">
                  Work
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  Number of Pages
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  Price
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  Per Page Price
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  Content Writing
                </th>
              </tr>
            </thead>

            <tbody className="text-gray-700">

              {/* Highlight Row */}
              <tr className="bg-slate-100 font-semibold text-[#033a69]">
                <td className="border border-gray-300 px-4 py-4 text-left">
                  Design Services
                </td>
                <td className="border border-gray-300">—</td>
                <td className="border border-gray-300">Starting From</td>
                <td className="border border-gray-300">—</td>
                <td className="border border-gray-300">—</td>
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
                ["Company Profile", "5 Pages", "₹3,000", "-", "Without Content Writing"],
                ["Product Catalogue", "5 Pages", "₹3,000", "-", "-"],
                ["Restaurant Menu", "3 Pages", "₹2,500", "₹500 per extra page", "-"],
                ["Invitation Card", "-", "₹2,000", "-", "-"],
                ["Magazine", "12 Pages", "₹10,000", "₹200 per page", "Without Content Writing"],
                ["Diary Cover Page", "-", "₹1,000", "-", "-"],
                ["Website Banner / Slider", "-", "₹1,000", "Per Slide", "-"],
                ["ID Card", "-", "₹500", "-", "-"],
                ["T-Shirt Design", "-", "₹1,500", "-", "-"],
              ].map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-slate-50" : ""}>
                  <td className="border border-gray-300 px-4 py-3 text-left">
                    {row[0]}
                  </td>
                  {row.slice(1).map((cell, i) => (
                    <td key={i} className="border border-gray-300 px-4 py-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}

              {/* CTA Row */}
              <tr className="bg-[#033a69] text-white">
                <td className="border border-gray-300 px-4 py-4 text-left font-semibold">
                  Get Started
                </td>
                <td className="border border-gray-300 px-4 py-4" colSpan={4}>
                  <button className="bg-[#0d6efd] hover:bg-blue-700 transition px-6 py-2 rounded-md font-medium">
                    Get Quote
                  </button>
                </td>
              </tr>

            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Logodesignpricing;
