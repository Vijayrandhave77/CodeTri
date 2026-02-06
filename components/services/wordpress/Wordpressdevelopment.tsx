import React from "react";

const Wordpressdevelopment = () => {
  return (
    <section className="wpdev-section">
      <div className="wpdev-container">

        <div className="wpdev-grid">

          {/* IMAGE COLUMN */}
          <div className="wpdev-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="WordPress Team Discussion"
              className="wpdev-image"
            />

            {/* FLOATING STATS CARD */}
            <div className="wpdev-float-card">
              <h3>97%</h3>
              <p>Customer Satisfaction</p>
              <div className="wpdev-stars">★★★★★</div>
            </div>
          </div>

          {/* CONTENT COLUMN */}
          <div className="wpdev-content">
            <h2 className="wpdev-title">
WordPress Development
            </h2>

            <p className="wpdev-desc">
              Kodetri Technology is a leading end-to-end web services provider specializing in WordPress website development in Indore, India. We help businesses establish a strong online presence and scale from local platforms to a global audience. With a strategic and well-planned approach, we design and develop visually attractive, high-performing websites. Kodetri Technology delivers reliable service options and customized solutions for small to mid-size businesses, start-ups, enterprise organizations, and industry agencies.
            </p>

           

            <button className="wpdev-btn">
             Contact Us →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Wordpressdevelopment;
