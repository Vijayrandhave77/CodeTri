import React from 'react';
import Image from 'next/image';

const Technology2 = () => {
  const frontend = [
    { name: 'React.js', img: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg' },
    { name: 'Tailwind CSS', img: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg' },
    { name: 'Next.js', img: 'https://cdn.worldvectorlogo.com/logos/next-js.svg' },
    { name: 'TypeScript', img: 'https://cdn.worldvectorlogo.com/logos/typescript.svg' },
  ];

  const backend = [
    { name: 'Node.js', img: 'https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg' },
    { name: 'PostgreSQL', img: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg' },
    { name: 'Redis', img: '/img/redis_generated.jpg' },
    { name: 'Docker', img: 'https://cdn.worldvectorlogo.com/logos/docker-4.svg' },
  ];

  return (
    <div className="tech-container flex flex-col items-center py-10 lg:py-20 font-sans px-6">

      {/* Brand Header */}
      <div data-aos="fade-up" className="text-center mb-12 lg:mb-24">
        <h2 className="text-white text-2xl lg:text-3xl font-bold tracking-[0.25em] uppercase">
          Kodetri <span className="font-extralight text-[var(--secondary-color)]">Technology Hub</span>
        </h2>
      </div>

      <div className="relative flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl gap-12 lg:gap-0">

        {/* Left Column (Frontend) */}
        <div className="flex flex-col gap-6 lg:gap-10 z-20 w-full lg:w-auto items-center lg:items-start order-2 lg:order-1">
          <h2 className="lg:hidden text-[var(--secondary-color)] font-bold tracking-widest uppercase text-sm mb-2">Frontend Stack</h2>
          {frontend.map((tech, index) => (
            <div data-aos="fade-right" data-aos-delay={index * 100} key={index} className="tech-box-layout flex items-center p-4 w-full max-w-[340px] lg:w-80 group cursor-pointer">
              <div className="tech-image w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center p-2.5 relative">
                <Image src={tech.img} alt={tech.name} fill className="object-contain p-2" />
              </div>
              <span className="flex-1 px-5 text-sm font-bold text-gray-200 tracking-wider uppercase">
                {tech.name}
              </span>
              <div className="plus-square">
                <span className="text-[var(--secondary-color)] text-xl font-bold">+</span>
              </div>
            </div>
          ))}
        </div>

        {/* Central Hub - Becomes a divider on mobile */}
        <div data-aos="zoom-in" data-aos-delay="200" className="relative flex items-center justify-center z-20 order-1 lg:order-2">
          <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-white flex items-center justify-center p-4 lg:p-6 border-4 border-[var(--secondary-color)] shadow-[0_0_50px_rgba(176,224,233,0.4)] relative overflow-hidden">
            <Image
              src="/img/sublogo.webp"
              alt="Kodetri"
              fill
              className="object-contain p-4"
            />
          </div>

          {/* SVG Connection Lines - Hidden on Mobile via CSS */}
          <svg className="absolute w-[1200px] h-[600px] pointer-events-none -z-10 hidden lg:block" viewBox="0 0 1200 600">
            <path d="M 600 300 C 500 300, 450 60, 340 60" className="flowing-path" />
            <path d="M 600 300 C 500 300, 450 210, 340 210" className="flowing-path" />
            <path d="M 600 300 C 500 300, 450 380, 340 380" className="flowing-path" />
            <path d="M 600 300 C 500 300, 450 530, 340 530" className="flowing-path" />

            <path d="M 600 300 C 700 300, 750 60, 860 60" className="flowing-path" />
            <path d="M 600 300 C 700 300, 750 210, 860 210" className="flowing-path" />
            <path d="M 600 300 C 700 300, 750 380, 860 380" className="flowing-path" />
            <path d="M 600 300 C 700 300, 750 530, 860 530" className="flowing-path" />
          </svg>
        </div>

        {/* Right Column (Backend) */}
        <div className="flex flex-col gap-6 lg:gap-10 z-20 w-full lg:w-auto items-center lg:items-end order-3">
          <h2 className="lg:hidden text-[var(--secondary-color)] font-bold tracking-widest uppercase text-sm mb-2">Backend Stack</h2>
          {backend.map((tech, index) => (
            <div data-aos="fade-left" data-aos-delay={index * 100} key={index} className="tech-box-layout flex items-center p-4 w-full max-w-[340px] lg:w-80 flex-row lg:flex-row-reverse group cursor-pointer">
              <div className="tech-image w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center p-2.5 relative">
                <Image src={tech.img} alt={tech.name} fill className="object-contain p-2" />
              </div>
              <span className="flex-1 px-5 text-sm font-bold text-gray-200 text-left lg:text-right tracking-wider uppercase">
                {tech.name}
              </span>
              <div className="plus-square">
                <span className="text-[var(--secondary-color)] text-xl font-bold">+</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Technology2;