"use client";
import React from "react";

const Logodesigncompany = () => {
  return (
    <section className="logo-company-section py-24">
      <div className="max-w-7xl mx-auto px-4">
 <div className="text-center mb-16">
          <h4 className="portfolio-title logo-heading">Best Logo Designing Company for your Business Brand
</h4>
          <p className="portfolio-desc">
            Kodetro is a professional graphic and logo designing company in India that offers innovative, effective, unique and creative logo and graphic design services to companies of all sizes for over 10 years. We strongly believe that creative and smart graphic design helps communicate your company's message more than words.


          </p>
          <div className="portfolio-line" />
        </div>
        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <div className="logo-company-image ">
            <img
              src="/img/logodesign.jpg"
              alt="Logo Design Presentation"
              className="w-full max-w-md mx-auto"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="logo-company-content animate-fadeInUp">

            <p>
              Our highly experienced, talented and professional graphic designers
              & <strong>logo designers in India</strong> assist in illuminating
              your brand and enhancing your company recognition. Our{" "}
              <strong>logo & graphic designers</strong> put a lot of effort into
              converting visual language into functional language and are
              constantly looking for new ways to define brand experiences
              through various forms of engagement.
            </p>

            <p>
              At <span className="brand-name">Kodetro</span>, we wish to provide you
              with a beautiful logo for your brand by utilizing our logo
              creator, which has the unique capacity to generate thousands of
              professional logo designs and develop a matching website to fully
              establish your online brand. We offer our innovative graphic
              solutions to offer your brand a powerful push.
            </p>

            {/* TWO COLUMN LIST */}
            <ul className="logo-company-points grid grid-cols-2 gap-x-8 gap-y-3 mt-6">
              <li>Minimal and Clean Designs</li>
              <li>Unique & Fresh Concept</li>
              <li>Timely Delivery</li>
              <li>Affordable Prices</li>
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Logodesigncompany;
