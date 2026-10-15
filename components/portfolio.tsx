"use client";
import React from "react";
import Image from "next/image";
import Tilt from "react-parallax-tilt";

const projects = [
  {
    title: "E-Commerce Website Development",
    image: "/img/portfolio/ecommerce.png",
    category: "Web Development",
    desc: "Scalable e-commerce platform with secure payment gateway integration, product management, and performance optimization.",
  },
  {
    title: "Mobile App UI/UX Design",
    image: "/img/portfolio/mobile_app.png",
    category: "Mobile Application",
    desc: "User-centric mobile application design focused on intuitive navigation, modern UI/UX, and smooth performance.",
  },
  {
    title: "Corporate Portfolio Website",
    image: "/img/portfolio/corporate.png",
    category: "Brand Identity",
    desc: "Professional portfolio and corporate website designed to strengthen brand presence and online credibility.",
  },
];

import Link from "next/link";

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <div className="w-full px-6 lg:px-12">
        {/* HEADING */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-xs md:text-sm font-bold tracking-[0.18em] uppercase text-[#1AA1BF] mb-2 block">
            — FEATURED PROJECTS —
          </span>
          <h2 className="portfolio-title">Featured Projects & Portfolio</h2>
          <p className="portfolio-desc">
            Explore some of the high-impact digital products delivered by Kodetri
            Technologies. From enterprise web applications to intuitive mobile experiences,
            designed to accelerate growth.
          </p>
          <div className="portfolio-line" />
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div key={index}>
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

        {/* Explore All CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm bg-[#1AA1BF] hover:bg-[#148A9F] text-white shadow-[0_4px_18px_rgba(26,161,191,0.35)] hover:shadow-[0_8px_26px_rgba(26,161,191,0.5)] transition-all duration-200 group"
          >
            <span>Explore All Projects</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
