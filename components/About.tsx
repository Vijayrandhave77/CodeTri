import React from "react";
import Image from "next/image";
import Link from "next/link";

const About = () => {
  return (
    <section className="about-section !py-10 lg:!py-14">
      <div className="about-container">
        {/* IMAGE SECTION */}
        <div data-aos="fade-right" className="about-images">
          <div className="about-img img-left floating">
            <Image
              src="/img/homeabout.webp"
              alt="Kodetri software developer programming custom web applications"
              width={400}
              height={400}
              className="object-cover"
            />
          </div>

          <div className="about-img img-top floating delay-1">
            <Image
              src="/img/homeabout2.webp"
              alt="Kodetri Technologies team planning web development project in Indore"
              width={400}
              height={300}
              className="object-cover"
            />
          </div>

          <div className="about-img img-bottom floating delay-2">
            <Image
              src="/img/homeabout3.webp"
              alt="Kodetri Technologies client partnership and IT consulting"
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

          <Link href="/about" className="about-btn mt-6 inline-flex items-center justify-center cursor-pointer">Learn More About Kodetri</Link>
        </div>
      </div>
    </section>
  );
};

export default About;
