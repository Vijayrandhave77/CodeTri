import React from "react";

const StaticWebsitePricing = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#064268]">
            Static Website Design Packages
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Kodetri offers affordable static website design packages in India,
            designed for startups and small businesses with a focus on quality
            and performance.
          </p>
        </div>

        {/* Bordered Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-sm text-center">
            <thead className="bg-[#064268] text-white">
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
              <tr className="bg-slate-100 font-semibold text-[#064268]">
                <td className="border border-gray-300 px-4 py-4 text-left">
                  Price
                </td>
                <td className="border border-gray-300">₹2,990</td>
                <td className="border border-gray-300">₹6,990</td>
                <td className="border border-gray-300">₹14,990</td>
                <td className="border border-gray-300">₹29,990</td>
                <td className="border border-gray-300">₹59,990</td>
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
                ["Number of Pages", "5", "7", "15", "15", "15"],
                ["Navigation System", "✔", "✔", "✔", "✔", "✔"],
                ["Domain", "—", ".in", ".com / .in / .net", ".com / .in / .net / .org", ".com / .in / .net / .org"],
                ["Web Space (Free for 1 Year)", "100 MB", "1 GB", "5 GB", "Unlimited", "Unlimited"],
                ["Email Accounts", "1", "1", "2", "5", "5"],
                ["Inquiry Page", "1", "1", "1", "1", "1"],
                ["Mobile & Tablet Friendly", "—", "✔", "✔", "✔", "✔"],
                ["Social Media Integration", "—", "—", "✔", "✔", "✔"],
                ["Google Map Integration", "—", "—", "✔", "✔", "✔"],
                ["Live Chat", "—", "—", "—", "✔", "✔"],
                ["WhatsApp Integration", "—", "—", "✔", "✔", "✔"],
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
                  Extra Pages
                </td>
                <td className="border border-gray-300" colSpan={5}>
                  ₹500 per additional page
                </td>
              </tr>

              {/* CTA */}
              <tr className="bg-[#064268] text-white">
                <td className="border border-gray-300 px-4 py-4 text-left font-semibold">
                  Get Started
                </td>
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <td
                    key={i}
                    className="border border-gray-300 px-4 py-4"
                  >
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

export default StaticWebsitePricing;
