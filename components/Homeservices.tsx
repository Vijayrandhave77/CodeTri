"use client"

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const services = [
  {
    title: "Future AI Innovations",
    desc: "Businesses to thrive in changing digital world. With over a decade systems that drive growth an efficiency.",
    icon: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png",
  },
  {
    title: "Smart Tech Solutions",
    desc: "Businesses to thrive in changing digital world. With over a decade systems that drive growth an efficiency.",
    icon: "https://cdn-icons-png.flaticon.com/512/2920/2920244.png",
  },
  {
    title: "NextGen IT Consulting",
    desc: "Businesses to thrive in changing digital world. With over a decade systems that drive growth an efficiency.",
    icon: "https://cdn-icons-png.flaticon.com/512/906/906175.png",
  },
  {
    title: "Digital Cyber Security",
    desc: "Businesses to thrive in changing digital world. With over a decade systems that drive growth an efficiency.",
    icon: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
  },
  {
    title: "Modern Software Solution",
    desc: "Businesses to thrive in changing digital world. With over a decade systems that drive growth an efficiency.",
    icon: "https://cdn-icons-png.flaticon.com/512/1087/1087840.png",
  },
];

const Homeservices = () => {
  const swiperRef = useRef(null);

  return (
    <section className="bg-[#f3f0e8] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-14">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold bg-white px-4 py-2 rounded-full mb-4">
              ⚙️ EXPLORE OUR SERVICES
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Transforming Ideas Into <br /> Scalable Solutions.
            </h2>
          </div>

          <div className="flex items-center gap-6 mt-8 lg:mt-0">
            <p className="text-gray-600 max-w-xs">
              Businesses to thrive in changing digital world.
              <br /> With over a decade.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => swiperRef.current.slidePrev()}
                className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                ←
              </button>
              <button
                onClick={() => swiperRef.current.slideNext()}
                className="w-12 h-12 rounded-full bg-[#ff4d00] text-white flex items-center justify-center hover:bg-black transition"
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

              {/* CARD */}
              <div className="relative group overflow-hidden rounded-2xl bg-[#ece9df] p-8 h-full">

                {/* SLIDE HOVER COLOR (LEFT → RIGHT) */}
                <span
                  className="absolute inset-0 bg-[#ff4d00]
                             -translate-x-full
                             transition-transform duration-700 ease-in-out
                             group-hover:translate-x-0
                             z-0"
                />

                {/* CONTENT */}
                <div className="relative z-10">

                  {/* ICON */}
                  <div className="w-16 h-16 mb-6 rounded-full bg-[#ff4d00]
                                  flex items-center justify-center
                                  transition group-hover:bg-black">
                    <img
                      src={item.icon}
                      alt=""
                      className="w-8 h-8 transition group-hover:invert"
                    />
                  </div>

                  <h3 className="text-xl font-bold mb-4 transition group-hover:text-white">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mb-8 transition group-hover:text-white/90">
                    {item.desc}
                  </p>

                  <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold">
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
