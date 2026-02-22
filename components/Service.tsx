"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import Tilt from "react-parallax-tilt";
import "swiper/css";
import "swiper/css/pagination";

import {
  FaCode,
  FaMobileAlt,
  FaPaintBrush,
  FaBullhorn,
} from "react-icons/fa";

const services = [
  {
    title: "Web Development",
    desc: "Modern & scalable web solutions",
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
    icon: <FaCode />,
    points: ["Responsive UI", "SEO Friendly", "Fast Performance"],
  },
  {
    title: "Mobile App Development",
    desc: "Android & iOS applications",
    image: "https://images.pexels.com/photos/6078127/pexels-photo-6078127.jpeg",
    icon: <FaMobileAlt />,
    points: ["Flutter & React Native", "Secure APIs", "App Store Support"],
  },
  {
    title: "UI / UX Design",
    desc: "User-centered design approach",
    image: "https://images.pexels.com/photos/3183161/pexels-photo-3183161.jpeg",
    icon: <FaPaintBrush />,
    points: ["Figma Design", "Wireframing", "Prototyping"],
  },
  {
    title: "Digital Marketing",
    desc: "Grow your business online",
    image: "https://images.pexels.com/photos/4348427/pexels-photo-4348427.jpeg",
    icon: <FaBullhorn />,
    points: ["SEO Optimization", "Social Media", "Lead Generation"],
  },
  {
    title: "Web Development",
    desc: "Modern & scalable web solutions",
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
    icon: <FaCode />,
    points: ["Responsive UI", "SEO Friendly", "Fast Performance"],
  },
  {
    title: "Mobile App Development",
    desc: "Android & iOS applications",
    image: "https://images.pexels.com/photos/6078127/pexels-photo-6078127.jpeg",
    icon: <FaMobileAlt />,
    points: ["Flutter & React Native", "Secure APIs", "App Store Support"],
  },
];

export default function ServiceUI() {
  return (
    <section className="py-20 service-section">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADING */}
        <div data-aos="fade-up" className="package-heading text-center mb-16">
          <h2 className="package-title-heading">Our Services</h2>
          <p className="package-desc-heading">
            Transforming Ideas Into Scalable Solutions
          </p>
          <span className="package-heading-line"></span>
        </div>

        {/* SWIPER */}
        <Swiper
          data-aos="fade-up"
          data-aos-delay="200"
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="service-swiper"
        >
          {services.map((item, index) => (
            <SwiperSlide key={index}>
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={2000} className="service-card h-full">
                {/* IMAGE */}
                <div className="card-image absolute inset-0 w-full h-full z-0 pointer-events-none">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>

                {/* CONTENT */}
                <div className="card-content relative z-10 flex flex-col h-full p-8 text-left">
                  <div className="card-icon">{item.icon}</div>

                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm mb-6">{item.desc}</p>

                  <ul className="service-points space-y-2 mt-auto">
                    {item.points.map((point, i) => (
                      <li key={i} className="flex items-center text-sm">
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <span className="service-cta inline-flex mt-4 font-semibold text-blue-500 hover:text-blue-400">Learn More →</span>
                </div>
              </Tilt>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
