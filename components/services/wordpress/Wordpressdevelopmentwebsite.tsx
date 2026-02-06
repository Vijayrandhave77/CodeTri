"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const Wordpressdevelopmentwebsite = () => {
  const swiperRef = useRef(null);

  return (
    <section className="wp-portfolio-wrapper">
      <div className="wp-portfolio-container">

        {/* HEADER */}
         <div className="text-center mb-16">
          <h2 className="portfolio-title">Our Recent Wordpress Development Website</h2>
        
          <div className="portfolio-line" />
        </div>

        {/* SLIDER */}
        <div className="wp-portfolio-slider">
          <Swiper
            modules={[Navigation, Autoplay]}
            slidesPerView={2}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 3000,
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
              swiper.autoplay.start(); // 🔥 FORCE START
            }}
          >
            <SwiperSlide>
              <div className="wp-portfolio-card">
                <img src="https://images.unsplash.com/photo-1557821552-17105176677c" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="wp-portfolio-card">
                <img src="https://images.unsplash.com/photo-1559028012-481c04fa702d" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="wp-portfolio-card">
                <img src="https://images.unsplash.com/photo-1557821552-17105176677c" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="wp-portfolio-card">
                <img src="https://images.unsplash.com/photo-1559028012-481c04fa702d" />
              </div>
            </SwiperSlide>
          </Swiper>

          {/* NAV BUTTONS */}
          <div className="wp-portfolio-prev">❮</div>
          <div className="wp-portfolio-next">❯</div>
        </div>

      </div>
    </section>
  );
};

export default Wordpressdevelopmentwebsite;
