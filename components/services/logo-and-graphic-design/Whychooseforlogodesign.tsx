"use client";
import React from "react";

const Whychooseforlogodesign = () => {
  return (
    <section className="why-logo-section py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Top Content */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <div className="why-logo-left animate-fadeInUp">
            <h2>
              Why Choose Kodetri for the Best <br />
              Graphic and Logo Design Services
            </h2>

            <p>
              High-caliber, eye-catching, and reasonably priced graphic and logo
              design services are offered by <strong>FODUU</strong>.
            </p>

            <p>
              With the aid of our logo design services, we help you communicate
              your brand story clearly and powerfully to your audience.
            </p>

            <p>
              Branding plays a vital role for startups, businesses, and
              enterprises. We deliver custom logo design solutions backed by
              experience. Explore our{" "}
              <span className="portfolio-link">logo design portfolio</span>.
            </p>
          </div>

          {/* Right Illustration */}
          <div className="why-logo-right ">
            <img
              src="/img/logodesign.jpg"
              alt="Branding Illustration"
            />
          </div>
        </div>

      
      </div>
    </section>
  );
};

export default Whychooseforlogodesign;
