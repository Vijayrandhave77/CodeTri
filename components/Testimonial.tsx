"use client";

import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { FiUser } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";

export default function Testimonial() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const basicProvider: any = BasicProvider();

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
          setTestimonials(dataList);
        }
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  // Duplicate API data so translateX(-50%) creates a seamless, endless loop
  const marqueeItems = useMemo(() => {
    if (!testimonials || testimonials.length === 0) return [];
    let list = [...testimonials];
    while (list.length < 8) {
      list = [...list, ...testimonials];
    }
    return [...list, ...list];
  }, [testimonials]);

  if (!loading && (!testimonials || testimonials.length === 0)) {
    return null;
  }

  return (
    <section className="relative py-14 lg:py-20 bg-[#0B2545] overflow-hidden selection:bg-[#00A8CC]/30 selection:text-white">
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-8 sm:mb-10">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-3xl mx-auto">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
            <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
              CLIENT TESTIMONIALS
            </span>
            <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.2]">
            Real Results,{" "}
            <span className="text-[#00A8CC]">
              Real People.
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-slate-300/80 mt-3.5 text-sm sm:text-base leading-relaxed">
            See how founders, product managers, and enterprise leaders scale faster with Kodetri.
          </p>
        </div>
      </div>

      {/* Continuous Scrolling Slider Container */}
      {marqueeItems.length > 0 && (
        <div
          className="relative w-full group group-marquee"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Marquee Track */}
          <div
            className={`animate-testimonial-marquee flex gap-5 sm:gap-6 px-4 py-4 ${
              isPaused ? "is-paused" : ""
            }`}
            style={{
              animationPlayState: isPaused ? "paused" : "running",
            }}
          >
            {marqueeItems.map((item, index) => {
              const avatarSrc = item.featured_image || item.image;
              const ratingCount =
                typeof item.rating === "number" && item.rating > 0
                  ? Math.min(5, Math.floor(item.rating))
                  : 5;

              return (
                <div
                  key={`${item._id || item.slug || item.name}-${index}`}
                  className="testimonial-card w-[290px] sm:w-[320px] lg:w-[350px] min-h-[340px] sm:min-h-[360px] flex-shrink-0 bg-[#0F2F56]/80 backdrop-blur-md rounded-2xl border border-white/10 p-6 sm:p-7 flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:shadow-[0_16px_40px_rgba(0,168,204,0.15)] hover:border-[#00A8CC]/60 hover:bg-[#133A6B]/80 transition-all duration-300 relative group/card cursor-pointer"
                >
                  <div className="flex-1 flex flex-col">
                    {/* Top Quote Icon & Stars */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-[#00A8CC] select-none">
                        <svg
                          className="w-8 h-8 fill-current opacity-95 transition-transform duration-300 group-hover/card:scale-110"
                          viewBox="0 0 24 24"
                        >
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                      </div>

                      {/* Star Rating */}
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(ratingCount)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-4 h-4 fill-current drop-shadow-xs"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>

                    {/* Testimonial Description */}
                    <p className="text-white/90 text-xs sm:text-[14px] leading-relaxed font-normal flex-1">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Author Section with Divider */}
                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3.5">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 bg-white/10 ring-2 ring-white/20 group-hover/card:ring-[#00A8CC] transition-all">
                      {avatarSrc ? (
                        <Image
                          src={avatarSrc}
                          alt={item.name || "Client"}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-white/10 text-white/60">
                          <FiUser size={20} />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-white text-sm sm:text-[15px] truncate group-hover/card:text-[#00A8CC] transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-xs text-blue-200/70 font-medium truncate mt-0.5">
                        {item.designation || "Client"}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
