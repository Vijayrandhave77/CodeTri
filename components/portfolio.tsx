"use client";
import React from "react";
import Image from "next/image";
import Tilt from "react-parallax-tilt";

const projects = [
  {
    title: "E-Commerce Website Development",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200",
    category: "Web Development",
    desc: "Scalable e-commerce platform with secure payment gateway integration, product management, and performance optimization.",
  },
  {
    title: "Mobile App UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200",
    category: "Mobile Application",
    desc: "User-centric mobile application design focused on intuitive navigation, modern UI/UX, and smooth performance.",
  },
  {
    title: "Corporate Portfolio Website",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200",
    category: "Brand Identity",
    desc: "Professional portfolio and corporate website designed to strengthen brand presence and online credibility.",
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADING */}
        <div data-aos="fade-up" className="text-center mb-16">
          <h2 className="portfolio-title">Our Portfolio</h2>
          <p className="portfolio-desc">
            Explore some of the digital solutions delivered by Kodetri
            Technologies. Our portfolio showcases high-quality web, mobile, and
            software projects designed to drive business growth and user
            engagement.
          </p>
          <div className="portfolio-line" />
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div data-aos="fade-up" data-aos-delay={index * 100} key={index}>
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={2000} className="portfolio-card group h-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={300}
                  className="portfolio-img object-cover"
                />

                {/* Overlay */}
                <div className="portfolio-overlay"></div>

                {/* Content */}
                <div className="portfolio-content">
                  <span className="portfolio-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.desc}</p>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
