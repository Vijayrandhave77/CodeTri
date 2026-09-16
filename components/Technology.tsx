"use client";
import React from "react";
import Image from "next/image";
import Tilt from "react-parallax-tilt";

const Technology = () => {
  const techs = [
    // TOP
    {
      name: "React",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      style: { top: "4%", left: "46%" },
    },

    // TOP RIGHT
    {
      name: "JavaScript",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      style: { top: "14%", right: "22%" },
    },

    // RIGHT
    {
      name: "Figma",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
      style: { top: "34%", right: "10%" },
    },

    // BOTTOM RIGHT
    {
      name: "AWS",
      logo:
        "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
      style: { bottom: "22%", right: "18%" },
    },

    // BOTTOM
    {
      name: "Git",
      logo: "https://cdn.worldvectorlogo.com/logos/git-icon.svg",
      style: { bottom: "8%", left: "48%" },
    },

    // BOTTOM LEFT
    {
      name: "Docker",
      logo: "https://cdn.worldvectorlogo.com/logos/docker-4.svg",
      style: { bottom: "18%", left: "30%" },
    },

    // LEFT BOTTOM
    {
      name: "Next.js",
      logo: "https://cdn.worldvectorlogo.com/logos/next-js.svg",
      style: { bottom: "32%", left: "14%" },
    },

    // LEFT
    {
      name: "Express",
      logo: "https://cdn.worldvectorlogo.com/logos/express-109.svg",
      style: { top: "38%", left: "8%" },
    },

    // LEFT TOP
    {
      name: "MongoDB",
      logo: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",
      style: { top: "20%", left: "18%" },
    },

    // INNER LEFT
    {
      name: "Node.js",
      logo: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg",
      style: { top: "28%", left: "30%" },
    },
    // INNER RIGHT
    {
      name: "PostgreSQL",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg",
      style: { top: "28%", right: "30%" },
    },
    // INNER BOTTOM
    {
      name: "Redis",
      logo: "/img/redis_generated.jpg",
      style: { bottom: "25%", right: "35%" },
    },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#f8fafc] flex flex-col items-center pt-16">

      {/* 🔹 Abstract Shape Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[90px] animate-3d-float" />
        <div className="absolute top-24 -right-32 w-[520px] h-[520px] bg-yellow-100/40 rounded-full blur-[90px] animate-3d-float-reverse" />
        <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-[#064268]/30/40 rounded-full blur-[100px] animate-3d-float" />

        {/* Decorative dots */}
        <div className="absolute top-24 left-1/4 w-3 h-3 bg-blue-400 rounded-full animate-3d-float" />
        <div className="absolute top-44 right-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-3d-float-reverse" />
        <div className="absolute bottom-32 right-1/3 w-2.5 h-2.5 bg-purple-400 rounded-full animate-3d-float" />
      </div>

      {/* Header */}
      <div data-aos="fade-up" className="relative z-10 text-center mb-12 max-w-3xl">
        <h2 className="text-5xl font-bold text-slate-900 mb-4">
          Technologies We Use
        </h2>
        <p className="text-lg text-slate-500">
          We utilize cutting-edge technologies to build powerful and scalable
          applications.
        </p>
      </div>

      {/* Main Layout */}
      <div className="relative z-10 w-full max-w-7xl h-[750px] flex items-center justify-center">

        {/* Dashed Orbit Circle */}
        <div className="absolute w-[520px] h-[520px] rounded-full border border-dashed border-slate-300" />

        {/* Center Content */}
        <div data-aos="zoom-in" data-aos-delay="200" className="relative z-20 w-[420px] h-[420px] bg-white rounded-full shadow-xl flex flex-col items-center justify-center text-center px-12 animate-3d-float">
          <h3 className="text-4xl font-semibold text-slate-900 mb-5">
            Technologies <br /> We Use
          </h3>
          <p className="text-slate-500 text-lg leading-relaxed">
            We utilize cutting-edge technologies to build powerful and scalable
            applications.
          </p>
        </div>

        {/* Technology Boxes */}
        {techs.map((tech, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 100}
            style={tech.style}
            className="absolute z-20"
          >
            <Tilt tiltMaxAngleX={25} tiltMaxAngleY={25} scale={1.15} transitionSpeed={2000} className="w-28 h-28 bg-white rounded-full shadow-lg flex items-center justify-center p-5 relative overflow-hidden cursor-pointer">
              <Image
                src={tech.logo}
                alt={tech.name}
                fill
                className="object-contain p-4"
              />
            </Tilt>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Technology;
