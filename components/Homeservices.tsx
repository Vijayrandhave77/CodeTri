"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

const services = [
  {
    title: "Web Development",
    desc: "Custom websites and high-performance web applications built using modern frameworks, responsive design, and scalable architecture to grow your business online.",
    icon: "/images/service/web-development.webp",
  },
  {
    title: "Mobile App Development",
    desc: "End-to-end Android and iOS app development services delivering secure, scalable, and user-friendly mobile applications tailored to your business goals.",
    icon: "/images/service/mobile-app.webp",
  },
  {
    title: "Custom Software Development",
    desc: "Powerful custom software solutions designed to automate operations, improve efficiency, and support long-term business scalability.",
    icon: "/images/service/custome-software.webp",
  },
  {
    title: "IT Consulting Services",
    desc: "Strategic IT consulting to help businesses choose the right technologies, optimize systems, and plan digital transformation with confidence.",
    icon: "/images/service/it-consulting.webp",
  },
  {
    title: "Cyber Security Solutions",
    desc: "Advanced cybersecurity services to protect your applications, data, and infrastructure from modern digital threats and vulnerabilities.",
    icon: "/images/service/cyber-security.webp",
  },
];

const Homeservices = () => {
  const swiperRef = useRef<any>(null);
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-center mb-14">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold bg-white px-4 py-2 rounded-full mb-4">
              ⚙️OUR SERVICES
            </span>

            <h2 className="text-4xl lg:text-4xl font-bold leading-tight text-[#064268]">
              Transforming Ideas Into <br /> Scalable Solutions.
            </h2>
          </div>
          <div className="flex items-center gap-6 mt-8 lg:mt-0">
            <p className="text-gray-600 max-w-xs">
              Secure and scalable IT solutions for startups and enterprises.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => swiperRef.current.slidePrev()}
                className="w-12 h-12 rounded-full border flex items-center justify-center
                           hover:bg-[#0a2540] hover:text-white transition"
              >
                ←
              </button>

              <button
                onClick={() => swiperRef.current.slideNext()}
                className="w-12 h-12 rounded-full bg-[#0b5ed7] text-white
                           flex items-center justify-center
                           hover:bg-[#0a2540] transition"
              >
                →
              </button>
            </div>
          </div>
        </div>
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          pagination={{ clickable: true }}
          className="!pb-14"
        >
          {services.map((item, index) => (
            <SwiperSlide key={index}>
              <div
                className="relative group overflow-hidden rounded-2xl
                           bg-[#eef3fb] p-8 h-full min-h-[420px]
                           shadow-md hover:shadow-2xl
                           border border-transparent
                           hover:border-[#0F4C81]/30
                           transition-all duration-300"
              >
                <span
                  className="absolute inset-0 bg-[#0b5ed7]
             rounded-2xl
             scale-0 group-hover:scale-100
             transition-transform duration-700 ease-out
             origin-center z-0"
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div
                    className="w-16 h-16 mb-6 rounded-full bg-[#0b5ed7]
                               flex items-center justify-center
                               transition group-hover:bg-[#0a2540]"
                  >
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={32}
                      height={32}
                      className="transition group-hover:invert"
                    />
                  </div>

                  <h3 className="text-xl font-bold mb-4 transition group-hover:text-white">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mb-8 transition group-hover:text-white/90 flex-grow">
                    {item.desc}
                  </p>

                  <button
                    className="bg-white text-[#0a2540]
                               px-6 py-3 rounded-xl font-semibold w-fit
                               hover:bg-[#f1f5ff]"
                  >
                    Learn More ↗
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Homeservices;
