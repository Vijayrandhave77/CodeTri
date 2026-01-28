import React from "react";

const DynamicWebsitePricing = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#033a69]">
            Cost of Dynamic Website Design in India
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Explore Kodetri’s dynamic website design packages, carefully crafted
            to meet your business needs at an affordable price. Our solutions
            deliver flexibility, performance, and scalability without
            compromising on quality.
          </p>
        </div>

        {/* Bordered Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-sm text-center">
            <thead className="bg-[#033a69] text-white">
              <tr>
                <th className="border border-gray-300 px-4 py-4 text-left">
                  Features
                </th>
                <th className="border border-gray-300 px-4 py-4">Basic</th>
                <th className="border border-gray-300 px-4 py-4">Business</th>
                <th className="border border-gray-300 px-4 py-4">
                  Professional
                </th>
                <th className="border border-gray-300 px-4 py-4">Creative</th>
                <th className="border border-gray-300 px-4 py-4">
                  Extra Creative
                </th>
              </tr>
            </thead>

            <tbody className="text-gray-700">

              {/* Price */}
              <tr className="bg-slate-100 font-semibold text-[#033a69]">
                <td className="border border-gray-300 px-4 py-4 texsst-left">
                  Price
                </td>
                <td className="border border-gray-300">₹4,490</td>
                <td className="border border-gray-300">₹9,990</td>
                <td className="border border-gray-300">₹19,990</td>
                <td className="border border-gray-300">₹39,990</td>
                <td className="border border-gray-300">₹79,990</td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-3 text-left">
                  Design Quality
                </td>
                <td className="border border-gray-300">Basic</td>
                <td className="border border-gray-300">Business</td>
                <td className="border border-gray-300">Professional</td>
                <td className="border border-gray-300">Creative</td>
                <td className="border border-gray-300 text-[#0d6efd] font-medium">
                  Highly Animated
                </td>
              </tr>

              {[
                ["Home Page", "✔", "✔", "✔", "✔", "✔"],
                ["Number of Pages", "5", "8", "12", "15", "Unlimited"],
                ["Navigation System", "✔", "✔", "✔", "✔", "Editable"],
                ["Domain (Free for 1 Year)", "—", ".in", ".com / .net / .in", ".com / .net / .in", ".com / .net / .in"],
                ["Web Space (Free for 1 Year)", "300 MB", "500 MB", "700 MB", "1 GB", "2 GB"],
                ["Email IDs (Free for 1 Year)", "1", "2", "3", "5", "7"],
                ["Inquiry Page", "✔", "✔", "✔", "✔", "✔"],
                ["Secure Admin Panel", "✔", "✔", "✔", "✔", "✔"],
                ["Editable Content", "✔", "✔", "✔", "✔", "✔"],
                ["Blog Page", "✔", "✔", "With Comments", "With Comments", "With Comments"],
                ["Zoom Gallery", "✔", "✔", "✔", "✔", "✔"],
                ["Editable Slider", "—", "—", "✔", "✔", "✔"],
                ["Number of Sliders", "1", "2", "3", "—", "Unlimited"],
                ["Parallax Effect", "No", "1", "2", "3", "Unlimited"],
                ["Menu Creation", "—", "—", "✔", "✔", "✔"],
                ["Free Android App", "—", "—", "—", "✔", "✔"],
                ["Multiple Users", "—", "—", "✔", "✔", "✔"],
                ["Mobile & Tablet Friendly", "—", "✔", "✔", "✔", "✔"],
                ["Search Engine Friendly", "✔", "✔", "✔", "✔", "✔"],
                ["Forms", "1", "1", "2", "2", "Multiple"],
                ["Social Media Integration", "—", "—", "✔", "✔", "✔"],
                ["Google Map Integration", "—", "—", "✔", "✔", "✔"],
                ["WhatsApp Chat Integration", "—", "—", "✔", "✔", "✔"],
                ["Live Chat Integration", "—", "—", "—", "—", "✔"],
                ["Free SSL Certificate", "—", "—", "—", "—", "✔"],
                ["On-Page SEO Optimization", "—", "—", "—", "—", "✔"],
              ].map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-slate-50" : ""}>
                  <td className="border border-gray-300 px-4 py-3 text-left">
                    {row[0]}
                  </td>
                  {row.slice(1).map((cell, i) => (
                    <td key={i} className="border border-gray-300">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}

              <tr className="bg-slate-100">
                <td className="border border-gray-300 px-4 py-3 text-left font-medium">
                  Extra Pages (Without Form)
                </td>
                <td className="border border-gray-300" colSpan={5}>
                  ₹500 per additional page
                </td>
              </tr>

              {/* CTA */}
              <tr className="bg-[#033a69] text-white">
                <td className="border border-gray-300 px-4 py-4 text-left font-semibold">
                  Get Started
                </td>
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <td key={i} className="border border-gray-300 px-4 py-4">
                    <button className="bg-[#0d6efd] hover:bg-blue-700 transition px-5 py-2 rounded-md font-medium">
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
