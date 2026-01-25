"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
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
        <div className="package-heading text-center mb-16">
          <h2 className="package-title-heading">Our Services</h2>
          <p className="package-desc-heading">
            Transforming Ideas Into Scalable Solutions
          </p>
          <span className="package-heading-line"></span>
        </div>

        {/* SWIPER */}
        <Swiper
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
              <div className="service-card">
                {/* IMAGE */}
                <div className="card-image">
                  <img src={item.image} alt={item.title} />
                </div>

                {/* CONTENT */}
                <div className="card-content">
                  <div className="card-icon">{item.icon}</div>

                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>

                  <ul className="service-points">
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <span className="service-cta">Learn More →</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
