import React from "react";
import {
  FaIdCard,
  FaUserTie,
  FaBullhorn,
  FaGem,
  FaUsersSlash,
  FaHandshake,
} from "react-icons/fa";

const services = [
  {
    title: "Establish Brand Identity",
    desc: "A well-designed logo is a visual representation of your brand's identity. It helps customers recognize your business and differentiate it from competitors.",
    icon: FaIdCard,
  },
  {
    title: "Enhance Professionalism",
    desc: "A professional-looking logo adds trustworthiness to your brand. It shows that you take your business seriously and are committed to providing high-quality services.",
    icon: FaUserTie,
  },
  {
    title: "Improve Marketing",
    desc: "A logo is an essential element of your marketing plan. You can use it on business cards, websites, social media accounts, and other marketing materials.",
    icon: FaBullhorn,
  },
  {
    title: "Increase Brand Value",
    desc: "A well-designed logo can increase the value of your brand. A strong and memorable logo makes your brand more attractive to customers and investors.",
    icon: FaGem,
  },
  {
    title: "Stand Out from Competitors",
    desc: "In a crowded market, a unique and memorable logo helps your brand stand out from competitors and makes it easier to recall.",
    icon: FaUsersSlash,
  },
  {
    title: "Build Customer Loyalty",
    desc: "A well-designed logo helps build customer loyalty by creating a positive emotional connection between the customer and the brand.",
    icon: FaHandshake,
  },
];

const WhyChooseForDesign = () => {
  return (
    <section className="py-20 ]">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14 max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-[#064268] mb-4">
            Reasons to Invest in Logo Design
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Investing in logo design is a smart business decision that provides long-term value. A professionally designed logo reflects your brand’s identity, values, and helps you achieve your business goals.
          </p>
        </div>

        {/* SAME DESIGN CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 hover:-translate-y-2
                transition-all duration-300 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)]
                hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] cursor-pointer relative overflow-hidden"
              >
                {/* Hover Accent Bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#064268] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Icon */}
                <div className="w-16 h-16 mb-6 flex items-center justify-center rounded-2xl bg-[#f0f9ff] group-hover:bg-[#064268] transition-colors duration-300">
                  <Icon className="text-3xl text-[#4DB7FF] group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 text-[#064268]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[#0A2540]/70 leading-relaxed group-hover:text-[#0A2540] transition-colors duration-300">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseForDesign;
