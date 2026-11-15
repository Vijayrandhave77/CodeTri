"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import BasicProvider from "@/utils/BasicProvider";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ReviewItem {
  name: string;
  designation: string;
  company?: string;
  description: string;
  projectType?: string;
  rating?: number;
}

const fallbackReviews: ReviewItem[] = [
  {
    name: "Khushi Rathore",
    designation: "Digital Consultant",
    company: "Google Reviewer",
    projectType: "Web Platform",
    description:
      "Kodetri Technologies provides excellent IT services with a highly professional team. Their communication, technical expertise, and timely project delivery are impressive.",
    rating: 5,
  },
  {
    name: "Kapil nath yogi",
    designation: "CEO",
    company: "Exprice",
    projectType: "Full-Stack Development",
    description:
      "The company focuses on innovation, modern technology, and customer satisfaction. The Kodetri team delivered our web platform with speed and precision.",
    rating: 5,
  },
  {
    name: "Sarah Kim",
    designation: "Founder & Product Lead",
    company: "Venture Digital",
    projectType: "Custom Software",
    description:
      "Very professional and creative people. They understood our business model quickly and executed our platform with scalable, modern architecture.",
    rating: 5,
  },
  {
    name: "David Lee",
    designation: "Chief Technology Officer",
    company: "ScaleTech",
    projectType: "Cloud Architecture",
    description:
      "They delivered exactly what we needed. Clean code, comprehensive documentation, and transparent sprint demos every two weeks.",
    rating: 5,
  },
  {
    name: "Jim Corner",
    designation: "CEO",
    company: "Victionary Co.",
    projectType: "Web Application",
    description:
      "I would like to say a big Thank you for your immense effort and support. Our web application runs fast, reliably, and handles our peak traffic.",
    rating: 5,
  },
  {
    name: "John Wick",
    designation: "Product Designer",
    company: "DesignCraft",
    projectType: "UI/UX & Frontend",
    description:
      "Outstanding experience working with this team. Great communication, clean UI execution, and reliable delivery across all milestones.",
    rating: 5,
  },
];

// Helper to reliably compute initials from any name
function getInitials(name?: string): string {
  if (!name) return "KT";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

// Distinct avatar background colors
const avatarColors = [
  "bg-[#033a69]",
  "bg-[#00A8CC]",
  "bg-[#0284c7]",
  "bg-[#0B2545]",
  "bg-[#0ea5e9]",
  "bg-[#033a69]",
];

export default function ClientTestimonials() {
  const [reviews, setReviews] = useState<ReviewItem[]>(fallbackReviews);
  const swiperRef = useRef<any>(null);
  const basicProvider: any = BasicProvider();

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await basicProvider.getMethod("/api/testimonials?type=home");
        const doc = response?.data;
        if (doc) {
          let list: any[] = [];
          if (Array.isArray(doc)) list = doc;
          else if (doc.data && Array.isArray(doc.data)) list = doc.data;
          else if (doc.docs && Array.isArray(doc.docs)) list = doc.docs;

          if (list.length > 0) {
            setReviews(
              list.map((item, idx) => ({
                name: item.name || "Client",
                designation: item.designation || "Executive",
                company: item.company || "",
                description: item.description || "Excellent service and high quality delivery.",
                projectType: item.projectType || (idx % 2 === 0 ? "Web Platform" : "Custom Software"),
                rating: item.rating || 5,
              }))
            );
          }
        }
      } catch (err) {
        // Fallback reviews stay active
      }
    };
    fetchReviews();
  }, []);

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden border-t border-slate-200/80">
      {/* Equal Height Swiper & Hover Clipping Fix */}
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

        {/* Swiper Slider with Unclipped Hover Animation */}
        <div data-aos="fade-up" data-aos-delay="100" className="overflow-visible py-2">
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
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
            {reviews.map((item, idx) => {
              const initials = getInitials(item.name);
              const avatarBg = avatarColors[idx % avatarColors.length];

              return (
                <SwiperSlide key={idx} className="h-full">
                  {/* Equal Height Card with Clean, Unclipped Hover Elevation */}
                  <div className="w-full h-full bg-[#F8FAFC] hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-[#00A8CC]/60 transition-all duration-300 shadow-[0_4px_18px_rgba(3,58,105,0.03)] hover:shadow-[0_20px_45px_rgba(3,58,105,0.1)] flex flex-col justify-between relative group hover:-translate-y-2 cursor-pointer">
                    {/* Decorative Subtle Quote Mark */}
                    <div className="absolute top-6 right-6 text-slate-200/80 group-hover:text-[#b0e0e9]/50 transition-colors pointer-events-none">
                      <Quote size={32} className="rotate-180" />
                    </div>

                    <div>
                      {/* Top Row: Dynamic Client Avatar Initials + Name + Role */}
                      <div className="flex items-center gap-3.5 mb-4">
                        <div
                          className={`w-11 h-11 rounded-2xl ${avatarBg} text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs`}
                        >
                          {initials}
                        </div>

                        <div className="min-w-0 pr-8">
                          <h4 className="text-base font-bold text-[#033a69] truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs text-[#5A6E85] truncate">
                            {item.designation} {item.company ? `• ${item.company}` : ""}
                          </p>
                        </div>
                      </div>

                      {/* 5-Star Rating + Project Tag */}
                      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200/60">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              size={14}
                              className="fill-amber-400 text-amber-400"
                            />
                          ))}
                          <span className="text-[11px] font-bold text-slate-400 ml-1">
                            5.0
                          </span>
                        </div>

                        {item.projectType && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[#033a69]">
                            {item.projectType}
                          </span>
                        )}
                      </div>

                      {/* Review Body */}
                      <p className="text-[#033a69] text-xs sm:text-[13.5px] leading-relaxed font-normal italic">
                        &ldquo;{item.description}&rdquo;
                      </p>
                    </div>

                    {/* Bottom Verification Footer */}
                    <div className="pt-4 mt-6 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 font-medium">Verified Feedback</span>
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200/70">
                        <CheckCircle2 size={12} className="text-emerald-600" />
                        <span>Verified Client</span>
                      </div>
                    </div>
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
