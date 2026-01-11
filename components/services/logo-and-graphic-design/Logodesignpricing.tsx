import React from "react";

const Logodesignpricing = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#064268]">
            Logo & Graphic Design Pricing
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Affordable and transparent pricing for professional logo and
            graphic design services.
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-sm text-center">
            <thead className="bg-[#064268] text-white">
              <tr>
                <th className="border border-gray-300 px-4 py-4 text-left">
                  Work
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  Number of Page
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

              {[
                ["Logo (2 Samples)", "-", "₹4500", "-", "-"],
                ["Visiting Card", "-", "₹1500", "-", "-"],
                ["Brochure", "-", "₹2000", "1 Fold Brochure", "-"],
                ["Banners (Poster)", "-", "₹1500", "-", "-"],
                ["Facebook Poster / Banner", "-", "₹1000", "-", "-"],
                ["Letter Head", "-", "₹1000", "-", "-"],
                ["Envelope Design", "-", "₹800", "-", "-"],
                ["Mug Design", "-", "₹600", "-", "-"],
                ["CD Cover Design", "-", "₹700", "-", "-"],
                ["Company Profile", "For 5 Pages", "₹3000", "-", "Without Content Writing"],
                ["Product Catalogue", "For 5 Pages", "₹3000", "-", "-"],
                ["Restaurant Menu", "For 3 Pages", "₹2500", "₹500 Ex. per page", "-"],
                ["Invitation Card", "-", "₹2000", "-", "-"],
                ["Magazine", "12 Pages", "₹10000", "₹200 per page", "Without Content Writing"],
                ["Diary Cover Page", "-", "₹1000", "-", "-"],
                ["Website Banner / Slider", "-", "₹1000", "Per Slide", "-"],
                ["ID Card", "-", "₹500", "-", "-"],
                ["T-Shirt Design", "-", "₹1500", "-", "-"],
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

            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Logodesignpricing;
