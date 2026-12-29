"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { FiUser } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import BasicProvider from "@/utils/BasicProvider";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const fallbackReviews = [
  {
    name: "Khushi Rathore",
    designation: "Local Guide",
    description:
      "Kodetri Technologies provides excellent IT services with a highly professional team. Their communication, technical expertise, and timely project delivery are impressive.",
    rating: 5,
    featured_image: "",
  },
  {
    name: "Kapil nath yogi",
    designation: "CEO, Exprice",
    description:
      "The company focuses on innovation, modern technology, and customer satisfaction. The Kodetri team delivered our web platform with speed and precision.",
    rating: 5,
    featured_image: "",
  },
  {
    name: "Sarah Kim",
    designation: "Founder",
    description:
      "Very professional and creative people. They understood our business model quickly and executed our platform with scalable, modern architecture.",
    rating: 5,
    featured_image: "",
  },
  {
    name: "David Lee",
    designation: "CTO",
    description:
      "They delivered exactly what we needed. Clean code, comprehensive documentation, and transparent sprint demos every two weeks.",
    rating: 5,
    featured_image: "",
  },
  {
    name: "Jim Corner",
    designation: "CEO, Victionary Co.",
    description:
      "I would like to say a big Thank you for your immense effort and support. Our web application runs fast, reliably, and handles our peak traffic.",
    rating: 5,
    featured_image: "",
  },
  {
    name: "John Wick",
    designation: "Product Designer",
    description:
      "Outstanding experience working with this team. Great communication, clean UI execution, and reliable delivery across all milestones.",
    rating: 5,
    featured_image: "",
  },
];

export default function ClientTestimonials() {
  const [testimonials, setTestimonials] = useState<any[]>(fallbackReviews);
  const [loading, setLoading] = useState(true);
  const swiperRef = useRef<any>(null);
  const basicProvider: any = BasicProvider();

  // Dynamic fetch matching components/Testimonial.tsx
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        const response = await basicProvider.getMethod("/api/testimonials?type=home");
        const doc = response?.data;
        if (doc) {
          let dataList: any[] = [];
          if (Array.isArray(doc)) {
            dataList = doc;
          } else if (doc.data && Array.isArray(doc.data)) {
            dataList = doc.data;
          } else if (doc.docs && Array.isArray(doc.docs)) {
            dataList = doc.docs;
          } else if (doc.values && Array.isArray(doc.values)) {
            dataList = doc.values;
          }
          if (dataList.length > 0) {
            setTestimonials(dataList);
          }
        }
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      {/* Equal Height Swiper & Hover Padding Fix */}
      <style jsx global>{`
        .testimonials-slider {
          overflow: visible !important;
          padding-top: 16px !important;
          padding-bottom: 8px !important;
        }
        .testimonials-slider .swiper-wrapper {
          display: flex !important;
          align-items: stretch !important;
        }
        .testimonials-slider .swiper-slide {
          height: auto !important;
          display: flex !important;
          padding-top: 8px !important;
          padding-bottom: 8px !important;
        }
        .testimonials-slider .swiper-pagination {
          position: relative !important;
          margin-top: 28px !important;
          bottom: 0 !important;
        }
        .testimonials-slider .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #cbd5e1;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .testimonials-slider .swiper-pagination-bullet-active {
          width: 24px !important;
          border-radius: 9999px !important;
          background: #033a69 !important;
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header with Slider Navigation Controls */}
        <div data-aos="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                CLIENT TESTIMONIALS
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#033a69] tracking-tight">
              Trusted by Founders & Leaders
            </h2>
            <p className="text-[#5A6E85] text-sm sm:text-base mt-2 max-w-xl font-normal">
              Genuine feedback from clients who partner with Kodetri to build and scale their products.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous Testimonial"
              className="w-11 h-11 rounded-full border border-slate-200 bg-white hover:bg-[#033a69] hover:text-white hover:border-[#033a69] text-[#033a69] flex items-center justify-center transition-all duration-200 shadow-xs cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next Testimonial"
              className="w-11 h-11 rounded-full border border-slate-200 bg-white hover:bg-[#033a69] hover:text-white hover:border-[#033a69] text-[#033a69] flex items-center justify-center transition-all duration-200 shadow-xs cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Swiper Slider with Dynamic Cards */}
        <div data-aos="fade-up" data-aos-delay="100" className="overflow-visible py-2">
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            loop={testimonials.length > 2}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 28,
              },
            }}
            className="testimonials-slider"
          >
            {testimonials.map((item, idx) => {
              const avatarSrc = item.featured_image || item.image;
              const ratingCount =
                typeof item.rating === "number" && item.rating > 0
                  ? Math.min(5, Math.floor(item.rating))
                  : 5;

              return (
                <SwiperSlide key={item._id || item.slug || idx} className="h-full">
                  {/* Clean, Equal-Height Dynamic Testimonial Card */}
                  <div className="w-full h-full bg-[#F8FAFC] hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-[#00A8CC]/60 transition-all duration-300 shadow-[0_4px_18px_rgba(3,58,105,0.03)] hover:shadow-[0_16px_36px_rgba(3,58,105,0.08)] flex flex-col justify-between relative group hover:-translate-y-1.5 cursor-pointer">
                    
                    {/* Decorative Subtle Quote Mark */}
                    <div className="absolute top-6 right-6 text-slate-200/80 group-hover:text-[#b0e0e9]/50 transition-colors pointer-events-none">
                      <Quote size={32} className="rotate-180" />
                    </div>

                    <div>
                      {/* Top Row: Dynamic Client Avatar Image / User Icon + Name + Role */}
                      <div className="flex items-center gap-3.5 mb-4">
                        <div className="relative w-11 h-11 rounded-2xl overflow-hidden bg-[#033a69]/10 border border-slate-200/80 flex-shrink-0 flex items-center justify-center text-[#033a69]">
                          {avatarSrc ? (
                            <Image
                              src={avatarSrc}
                              alt={item.name || "Client"}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <FiUser size={20} />
                          )}
                        </div>

                        <div className="min-w-0 pr-8">
                          <h4 className="text-base font-bold text-[#033a69] truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs text-[#5A6E85] truncate mt-0.5">
                            {item.designation || "Client"}
                          </p>
                        </div>
                      </div>

                      {/* 5-Star Rating (Badges removed per user request) */}
                      <div className="flex items-center gap-1 mb-4 text-amber-400">
                        {[...Array(ratingCount)].map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            size={15}
                            className="fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>

                      {/* Review Body (Normal font style, NO italic) */}
                      <p className="text-[#033a69] text-xs sm:text-[13.5px] leading-relaxed font-normal not-italic">
                        &ldquo;{item.description}&rdquo;
                      </p>
                    </div>

                    {/* Bottom Spacing without Verified Badges */}
                    <div className="pt-2 mt-4" />
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
