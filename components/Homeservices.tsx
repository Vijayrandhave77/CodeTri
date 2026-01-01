"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const services = [
  {
    title: "Web Development",
    desc: "High-performance websites and web applications built with modern technologies.",
    icon: "https://cdn-icons-png.flaticon.com/512/2721/2721296.png",
  },
  {
    title: "Mobile App Development",
    desc: "Scalable and secure Android & iOS applications tailored to business needs.",
    icon: "https://cdn-icons-png.flaticon.com/512/888/888839.png",
  },
  {
    title: "Custom Software",
    desc: "Robust custom software solutions designed to improve business efficiency.",
    icon: "https://cdn-icons-png.flaticon.com/512/2920/2920244.png",
  },
  {
    title: "IT Consulting",
    desc: "Expert guidance to help businesses adopt the right technology solutions.",
    icon: "https://cdn-icons-png.flaticon.com/512/906/906175.png",
  },
  {
    title: "Cyber Security",
    desc: "Advanced security solutions to protect systems, data, and infrastructure.",
    icon: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
  },
];

const Homeservices = () => {
  const swiperRef = useRef(null);

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-14">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold bg-white px-4 py-2 rounded-full mb-4">
              ⚙️ EXPLORE OUR SERVICES
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold leading-tight text-[#0a2540]">
              Transforming Ideas Into <br /> Scalable Solutions.
            </h2>
          </div>

          <div className="flex items-center gap-6 mt-8 lg:mt-0">
            <p className="text-gray-600 max-w-xs">
              Helping businesses grow with reliable and future-ready IT solutions.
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

        {/* SWIPER */}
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

              {/* SERVICE CARD */}
              <div
                className="relative group overflow-hidden rounded-2xl
                           bg-[#eef3fb] p-8 h-full min-h-[420px]
                           shadow-md hover:shadow-2xl
                           border border-transparent
                           hover:border-[#0F4C81]/30
                           transition-all duration-300"
              >
                {/* ZOOM BACKGROUND */}
                <span
                  className="absolute inset-0 bg-[#0b5ed7]
                             scale-0 group-hover:scale-100
                             transition-transform duration-700 ease-out
                             origin-center z-0"
                />

                {/* CONTENT */}
                <div className="relative z-10 flex flex-col h-full">

                  {/* ICON */}
                  <div
                    className="w-16 h-16 mb-6 rounded-full bg-[#0b5ed7]
                               flex items-center justify-center
                               transition group-hover:bg-[#0a2540]"
                  >
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-8 h-8 transition group-hover:invert"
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
