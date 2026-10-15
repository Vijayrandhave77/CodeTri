"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const Wordpressdevelopmentwebsite = () => {
  const swiperRef = useRef<any>(null);

  const projects = [
    { src: "https://images.unsplash.com/photo-1557821552-17105176677c", title: "Corporate Portfolio" },
    { src: "https://images.unsplash.com/photo-1559028012-481c04fa702d", title: "E-Commerce Site" },
    { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085", title: "News Portal" },
    { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f", title: "Agency Website" },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden portfolio-section">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            PORTFOLIO
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Recent WordPress <span className="text-[#4DB7FF]">Developments</span>
          </h2>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* SLIDER CONTAINER */}
        <div className="relative group px-4 md:px-12">
          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={2}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              nextEl: ".wp-portfolio-next",
              prevEl: ".wp-portfolio-prev",
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            className="rounded-3xl !overflow-visible"
          >
            {projects.map((project, index) => (
              <SwiperSlide key={index}>
                <div className="group/item relative w-full h-[400px] overflow-hidden rounded-3xl shadow-lg border border-gray-100 bg-gray-50">
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/item:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/90 via-[#064268]/20 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <h3 className="text-white text-2xl font-bold translate-y-4 group-hover/item:translate-y-0 transition-transform duration-500">
                      {project.title}
                    </h3>
                    <p className="text-[#4DB7FF] font-medium translate-y-4 group-hover/item:translate-y-0 transition-transform duration-500 delay-75">
                      WordPress Solution
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* CUSTOM NAV BUTTONS */}
          <button className="wp-portfolio-prev absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-[#064268] hover:bg-[#064268] hover:text-white transition-all duration-300 z-30 -translate-x-4 md:-translate-x-6 opacity-0 group-hover:opacity-100">
            ❮
          </button>
          <button className="wp-portfolio-next absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-[#064268] hover:bg-[#064268] hover:text-white transition-all duration-300 z-30 translate-x-4 md:translate-x-6 opacity-0 group-hover:opacity-100">
            ❯
          </button>
        </div>

      </div>
    </section>
  );
};

export default Wordpressdevelopmentwebsite;

