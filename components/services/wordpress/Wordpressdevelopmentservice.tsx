"use client";
import React from "react";
import {
  FiPackage,
  FiLayout,
  FiMonitor,
  FiSettings,
  FiCreditCard,
  FiShoppingCart,
  FiLink,
  FiFileText,
  FiGrid
} from "react-icons/fi";

const services = [
  {
    title: "WordPress Plugin Development",
    desc: "Our skilled WordPress developers build reliable plugins that boost website performance. We optimize WordPress plugin integration for performance and usability.",
    icon: <FiPackage />,
  },
  {
    title: "Responsive WordPress Web Design",
    desc: "Our team excels in crafting responsive websites optimized for every device—from desktops to tablets and smartphones—ensuring smooth functionality.",
    icon: <FiLayout />,
  },
  {
    title: "Custom WordPress Development",
    desc: "Our developers craft custom WordPress websites tailored to your needs, from simple blogs to complex platforms with advanced features.",
    icon: <FiMonitor />,
  },
  {
    title: "WordPress Support & Maintenance",
    desc: "We provide continuous maintenance and support services to ensure your WordPress website remains secure, fast, and fully updated.",
    icon: <FiSettings />,
  },
  {
    title: "Payment Integration Service",
    desc: "We seamlessly integrate secure payment gateways such as PayPal and Stripe into your WordPress website, ensuring a smooth checkout experience.",
    icon: <FiCreditCard />,
  },
  {
    title: "E-Commerce Website Development",
    desc: "Our WordPress and WooCommerce experts build powerful eCommerce platforms with secure payments, product catalogs, and personalized online stores.",
    icon: <FiShoppingCart />,
  },
  {
    title: "WordPress API Integration",
    desc: "We integrate WordPress with third-party systems through APIs, connecting CRMs, email marketing platforms, and social media channels.",
    icon: <FiLink />,
  },
  {
    title: "PSD To WordPress Conversion",
    desc: "We transform PSD designs into fully functional WordPress websites by converting designs into HTML/CSS and integrating them into custom themes.",
    icon: <FiFileText />,
  },
  {
    title: "WordPress Multisite Development",
    desc: "We configure WordPress Multisite networks, allowing seamless management of multiple websites from a single installation with shared resources.",
    icon: <FiGrid />,
  },
];

const Wordpressdevelopmentservice = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4DB7FF]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADER */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            OUR EXPERTISE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            WordPress Development <span className="text-[#4DB7FF]">Solutions</span>
          </h2>
          <p className="text-gray-600 text-lg">
            We provide comprehensive WordPress services to help you build, grow, and maintain your online presence with ease.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              className="group bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] transition-all duration-300 relative overflow-hidden"
              key={index}
            >
              {/* Hover Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#064268] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="w-14 h-14 bg-[#f0f9ff] text-[#4DB7FF] group-hover:bg-[#064268] group-hover:text-white rounded-2xl flex items-center justify-center text-2xl mb-6 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[#064268] mb-4 group-hover:text-[#4DB7FF] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Wordpressdevelopmentservice;
