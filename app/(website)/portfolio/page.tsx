"use client";
import React, { useState } from "react";
import CommonBanner from "@/components/about-us/CommonBanner";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Pagination from "@/components/Common/Pagination";

const portfolioPageProjects = [
  {
    title: "E-Commerce Solution",
    category: "Web Development, UI/UX",
    image: "/img/static.webp",
  },
  {
    title: "Hospital Management",
    category: "Software Design, Database",
    image: "/img/static.webp",
  },
  {
    title: "Real Estate Portal",
    category: "Full Stack Development",
    image: "/img/static.webp",
  },
  {
    title: "Portfolio Dashboard",
    category: "Frontend, Data Visualization",
    image: "/img/static.webp",
  },
  {
    title: "Fitness App Design",
    category: "Mobile App, UI Research",
    image: "/img/static.webp",
  },
  {
    title: "Educational Platform",
    category: "LMS, Web Application",
    image: "/img/static.webp",
  },
  {
    title: "Travel Booking System",
    category: "Web Development, API Integration",
    image: "/img/static.webp",
  },
  {
    title: "FinTech Dashboard",
    category: "React, Data Analysis",
    image: "/img/static.webp",
  },
];

const PortfolioSection = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(portfolioPageProjects.length / itemsPerPage);
  const currentProjects = portfolioPageProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="bg-white">
      <CommonBanner
        title="Our Creative Portfolio"
        imageUrl="/img/banner.jpeg"
        height="h-[450px]"
        subtitle="Explore our journey of transforming ideas into digital excellence through innovative design and development."
      />

      <section className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4DB7FF]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#064268]/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
              FEATURED WORK
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
              Empowering Businesses with <span className="text-[#4DB7FF]">Digital Solutions</span>
            </h2>
            <div className="w-24 h-1 bg-[#4DB7FF] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {currentProjects.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-[2rem] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-[0_30px_70px_rgba(6,66,104,0.15)] transition-all duration-500 hover:-translate-y-3 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Browser Frame Header */}
                <div className="flex items-center gap-1.5 px-5 py-3.5 bg-gray-50 group-hover:bg-[#064268]/5 transition-colors">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  <div className="ml-2 px-3 py-1 bg-white rounded-md flex-grow text-[10px] text-gray-400 font-mono shadow-sm">
                    https://kodetri.com/project-{index + 1}
                  </div>
                </div>

                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-[#064268]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 text-center">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="inline-flex items-center justify-center w-14 h-14 bg-[#4DB7FF] rounded-full text-[#064268] mb-4 shadow-xl">
                        <ArrowUpRight className="w-7 h-7" />
                      </span>
                      <p className="text-white font-medium text-lg leading-relaxed">
                        View Case Study & Deliverables
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 bg-white">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-[#064268] group-hover:text-[#4DB7FF] transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">
                    {item.category}
                  </p>

                  <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[#064268] font-bold text-sm tracking-widest uppercase">
                      SEE EXPERIENCE
                    </span>
                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#4DB7FF] group-hover:text-[#064268] transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div data-aos="fade-up">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioSection;
