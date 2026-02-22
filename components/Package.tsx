import React from "react";
import { FaCubes, FaGem, FaBoxOpen } from "react-icons/fa";

const packages = [
  {
    id: 1,
    price: "50.99",
    icon: <FaCubes />,
    title: "Personal Plan",
    subtitle: "Customized anything in anytime",
    features: [
      "Unlimited features",
      "Multi language content",
      "30 Days free trial features",
    ],
    disabled: [
      "Data backup and recovery",
      "Updates via dashboard & slack",
    ],
  },
  {
    id: 2,
    price: "59.99",
    icon: <FaGem />,
    title: "Personal Plan",
    subtitle: "Customized anything in anytime",
    featured: true,
    features: [
      "Unlimited features",
      "Multi language content",
      "30 Days free trial features",
      "Data backup and recovery",
    ],
    disabled: ["Updates via dashboard & slack"],
  },
  {
    id: 3,
    price: "59.99",
    icon: <FaBoxOpen />,
    title: "Personal Plan",
    subtitle: "Customized anything in anytime",
    features: [
      "Unlimited features",
      "Multi language content",
      "30 Days free trial features",
      "Data backup and recovery",
      "Updates via dashboard & slack",
    ],
  },
];

const Package = () => {
  return (
    <section className="package-wrapper py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* ===== SECTION HEADING (Portfolio Style) ===== */}
        <div data-aos="fade-up" className="package-heading text-center mb-16">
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
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className={`package-card ${index === 1 ? "featured" : ""
                }`}
            >
              {index === 1 && (
                <span className="save-badge">Save 20%</span>
              )}

              <div className="top-row">
                <div className="price-block">
                  <span className="currency">$</span>
                  <span className="price">{item.price}</span>
                  <span className="duration">Monthly</span>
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

              <button className="package-btn">
                GET STARTED NOW
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Package;
