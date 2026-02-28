import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* IMAGE SECTION */}
        <div data-aos="fade-right" className="about-images">
          <div className="about-img img-left floating">
            <Image
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=400&q=80"
              alt="Kodetri Technologies Software Development Professional"
              width={400}
              height={400}
              className="object-cover"
            />
          </div>

          <div className="about-img img-top floating delay-1">
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&q=80"
              alt="Kodetri Technologies Team IT Consultation Meeting India"
              width={400}
              height={300}
              className="object-cover"
            />
          </div>

          <div className="about-img img-bottom floating delay-2">
            <Image
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
              alt="Kodetri Technologies Business Partnership and Global Expansion Handshake"
              width={400}
              height={300}
              className="object-cover"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div data-aos="fade-left" className="about-content">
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
