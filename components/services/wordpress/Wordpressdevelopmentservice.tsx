"use client";
import React from "react";
import Image from "next/image";

const services = [
  {
    title: "WordPress Plugin Development",
    desc: "Our skilled WordPress developers build reliable plugins that boost website performance. We optimize WordPress plugin integration for performance and usability, tailoring solutions for eCommerce, content management, and custom needs.",
    image: "/img/icon/settingwhite.png",
  },
  {
    title: "Responsive WordPress Web Design Service",
    desc: "Our team of WordPress specialists excels in crafting responsive websites optimized for every device—from desktops to tablets and smartphones—ensuring smooth functionality and visual appeal.",
    image: "/img/icon/responsive.png",
  },
  {
    title: "Custom WordPress Development Services",
    desc: "Our developers craft custom WordPress websites tailored to your needs, from simple blogs to complex platforms with advanced features and scalable architecture.",
    image: "/img/icon/webwhite.png",
  },
  {
    title: "WordPress Support And Maintenance",
    desc: "We provide continuous maintenance and support services to ensure your WordPress website remains secure, fast, and fully updated with regular monitoring and patches.",
    image: "/img/icon/support.png",
  },
  {
    title: "Payment Integration Service In WordPress",
    desc: "We seamlessly integrate secure payment gateways such as PayPal and Stripe into your WordPress website, ensuring a smooth and reliable checkout experience.",
    image: "/img/icon/payment.png",
  },
  {
    title: "E-Commerce WordPress Website Development",
    desc: "Our WordPress and WooCommerce experts build powerful eCommerce platforms with secure payments, product catalogs, and personalized online stores.",
    image: "/img/icon/ecommerce.png",
  },
  {
    title: "WordPress API Integration Services",
    desc: "We integrate WordPress with third-party systems through APIs, connecting CRMs, email marketing platforms, social media channels, and publishing tools.",
    image: "/img/icon/api.png",
  },
  {
    title: "PSD To WordPress Conversion",
    desc: "We transform PSD designs into fully functional WordPress websites by converting designs into HTML/CSS and integrating them into custom WordPress themes.",
    image: "/img/icon/psd.png",
  },
  {
    title: "WordPress Multisite Development Service",
    desc: "We configure WordPress Multisite networks, allowing seamless management of multiple websites from a single WordPress installation with shared resources.",
    image: "/img/icon/multisite.png",
  },
];

const Wordpressdevelopmentservice = () => {
  return (
    <section className="wpds-section">
      <div className="wpds-container">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="portfolio-title">OUR SERVICES</h2>
          <p className="portfolio-desc">
            WordPress Development Solutions
          </p>
          <div className="portfolio-line" />
        </div>

        {/* GRID */}
        <div className="wpds-grid">
          {services.map((service, index) => (
            <div className="wpds-card" key={index}>
              
              <div className="wpds-icon">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={70}
                  height={70}
                  className="wpds-img"
                />
              </div>

              <h3 className="wpds-title">{service.title}</h3>
              <p className="wpds-desc">{service.desc}</p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Wordpressdevelopmentservice;
