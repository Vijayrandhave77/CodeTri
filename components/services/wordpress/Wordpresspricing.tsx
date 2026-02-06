import React from "react";

const Wordpresspricing = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#033a69]">
            WordPress Website Development Packages
          </h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Choose the right WordPress package for your business, blog, or
            eCommerce store with transparent pricing and timelines.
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
                <th className="border border-gray-300 px-4 py-4">
                  Basic WP
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  Business
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  Blog
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  E-Commerce
                </th>
                <th className="border border-gray-300 px-4 py-4">
                  Custom
                </th>
              </tr>
            </thead>

            <tbody className="text-gray-700">
              {/* Price */}
              <tr className="bg-slate-100 font-semibold text-[#033a69]">
                <td className="border border-gray-300 px-4 py-4 text-left">
                  Price Range
                </td>
                <td className="border border-gray-300">₹8,000 – ₹15,000</td>
                <td className="border border-gray-300">₹15,000 – ₹30,000</td>
                <td className="border border-gray-300">₹20,000 – ₹35,000</td>
                <td className="border border-gray-300">₹25,000 – ₹60,000+</td>
                <td className="border border-gray-300">₹50,000 – ₹1,50,000+</td>
              </tr>

              {[
                ["Number of Pages", "5", "7–10", "Blog + Pages", "Products", "As Required"],
                ["Responsive Design", "✔", "✔", "✔", "✔", "✔"],
                ["Theme Type", "Basic", "Premium", "Premium", "WooCommerce Ready", "Custom Design"],
                ["Contact Form", "✔", "✔", "✔", "✔", "✔"],
                ["SEO Setup", "Basic", "SEO-Friendly", "RankMath / Yoast", "SEO-Friendly", "Advanced SEO"],
                ["Blog System", "—", "—", "✔", "✔", "✔"],
                ["Social Sharing", "—", "—", "✔", "✔", "✔"],
                ["Payment Gateway", "—", "—", "—", "✔", "✔"],
                ["Order Management", "—", "—", "—", "✔", "✔"],
                ["Custom Features", "—", "—", "—", "—", "✔"],
                ["API / 3rd-Party Integration", "—", "—", "—", "—", "✔"],
                ["Delivery Time", "5–7 Days", "7–12 Days", "10–15 Days", "15–25 Days", "Depends"],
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

export default Wordpresspricing;
