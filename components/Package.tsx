import React from "react";
import { FaCubes, FaGem, FaBoxOpen } from "react-icons/fa";
import Link from "next/link";

const packages = [
  {
    id: 1,
    priceInr: "4,999",
    priceUsd: "59",
    icon: <FaCubes />,
    title: "Static Website",
    subtitle: "Perfect for startups & small businesses",
    features: [
      "Up to 5 Pages",
      "Mobile Responsive Design",
      "Basic SEO Optimization",
      "Contact Form Integration",
      "Domain & Hosting (Billed Separately)",
    ],
    disabled: [
      "Dynamic Content (CMS)",
      "Database Integration",
    ],
    link: "/static-website",
  },
  {
    id: 2,
    priceInr: "8,999",
    priceUsd: "119",
    icon: <FaGem />,
    title: "Dynamic Website",
    subtitle: "Ideal for growing companies",
    featured: true,
    features: [
      "Up to 10 Pages",
      "Mobile Responsive Design",
      "Advanced SEO Setup",
      "Admin Panel & CMS",
      "Database Integration",
      "Domain & Hosting (Billed Separately)",
    ],
    disabled: ["E-commerce Functionality"],
    link: "/dynamic-website",
  },
  {
    id: 3,
    priceInr: "12,999",
    priceUsd: "199",
    icon: <FaBoxOpen />,
    title: "WordPress Website",
    subtitle: "Full control & scalability",
    features: [
      "Custom Theme Design",
      "Mobile Responsive Design",
      "Advanced SEO & Analytics",
      "E-commerce Ready",
      "Premium Plugins Setup",
      "1 Month Free Support",
      "Domain & Hosting (Billed Separately)",
    ],
    link: "/word-press",
  },
];

const Package = () => {
  return (
    <section className="package-wrapper py-20">
      <div className="w-full px-6 lg:px-12">

        {/* ===== SECTION HEADING (Portfolio Style) ===== */}
        <div className="package-heading text-center mb-16">
          <h2 className="package-title-heading">Our Pricing Packages</h2>
          <p className="package-desc-heading">
            Choose a flexible pricing plan tailored to your business needs.
            Our packages are designed to deliver value, scalability, and
            professional digital solutions.
          </p>
          <span className="package-heading-line"></span>

        </div>

        {/* ===== PACKAGE CARDS ===== */}
        <div className="package-grid">
          {packages.map((item, index) => (
            <div
              key={item.id}
              className={`package-card ${index === 1 ? "featured" : ""
                }`}
            >
              {index === 1 && (
                <span className="save-badge">Save 20%</span>
              )}

              <div className="top-row">
                <div className="price-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'baseline', flexWrap: 'nowrap', gap: '4px' }}>
                  <span className="currency">₹</span>
                  <span className="price">{item.priceInr}</span>
                  <span className="duration" style={{ whiteSpace: 'nowrap', color: '#6b7280', fontSize: '1em', fontWeight: '500' }}>/${item.priceUsd}</span>
                </div>

                <div className="icon-top">
                  {item.icon}
                </div>
              </div>

              <h3 className="package-title">{item.title}</h3>
              <p className="subtitle">{item.subtitle}</p>

              <ul className="features">
                {item.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
                {item.disabled?.map((f, i) => (
                  <li key={i} className="disabled">
                    {f}
                  </li>
                ))}
              </ul>

              <Link href={item.link || "/services"} className="package-btn block text-center">
                GET STARTED NOW
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Package;
