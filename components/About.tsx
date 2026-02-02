import React from "react";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* IMAGE SECTION */}
        <div className="about-images">
          <div className="about-img img-left floating">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
              alt="Person"
            />
          </div>

          <div className="about-img img-top floating delay-1">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Meeting"
            />
          </div>

          <div className="about-img img-bottom floating delay-2">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a"
              alt="Handshake"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="about-content">
          <p className="text-sky-400 uppercase tracking-widest text-sm font-semibold">
            About Us
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 leading-tight">
           
  About Kodetri Technologies
        </h2>

          <p className="text-gray-500 mt-4">
            Kodetri Technologies is a professional Indian IT services company founded in 2025, providing innovative and reliable digital solutions for startups, SMEs, and enterprises. We specialize in web development, mobile app development, UI/UX design, and custom software solutions using modern technologies like React, Next.js, Node.js, and cloud platforms.


          </p>

          <p className="text-gray-500 mt-3">
           At Kodetri, we turn ideas into high-quality digital products that are scalable, secure, and user-friendly. Our mission is to help businesses strengthen their online presence, streamline operations, and achieve sustainable growth through cutting-edge technology.


          </p>

          <button className="about-btn mt-6">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
