"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import { FiUser } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";

export default function Testimonial() {
  const [active, setActive] = useState(0);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const basicProvider: any = BasicProvider();

  const next = useCallback(
    () => {
      if (testimonials.length > 0) {
        setActive((p) => (p + 1) % testimonials.length);
      }
    },
    [testimonials.length]
  );

  const prev = useCallback(
    () => {
      if (testimonials.length > 0) {
        setActive((p) => (p === 0 ? testimonials.length - 1 : p - 1));
      }
    },
    [testimonials.length]
  );

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await basicProvider.getMethod("/api/testimonials?type=home");
        const doc = response?.data;
        console.log("dfgdfgfgf", doc)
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
      }
    };
    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const interval = setInterval(() => {
      next();
    }, 8000);

    return () => clearInterval(interval);
  }, [next, testimonials.length]);

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-20 overflow-hidden ">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-[#0A1A4F]">
            What Our Clients Say for Us?
          </h2>
          <p className="text-gray-600 mt-2 text-lg">
            Real feedback from clients who trust Kodetri Technologies for
            reliable and scalable digital solutions.
          </p>
          <div className="mt-4 mx-auto h-1 w-24 bg-gradient-to-r from-[#0B5ED7] to-[#17C3B2]" />
        </div>

        <div className="flex gap-3 mb-12 justify-center lg:justify-start">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full bg-[#EEE9FF] hover:bg-[#ddd6ff]"
          >
            ←
          </button>
          <button
            onClick={next}
            className="w-11 h-11 rounded-full bg-gradient-to-r from-[#61b7c7] to-[#043a63] text-white"
          >
            →
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start items-center gap-10 lg:gap-16">
          <div className="relative flex flex-col items-center flex-shrink-0 z-0">
            <div className="bg-gradient-to-b from-[#E3F0FF] to-[#B8DCFF] rounded-2xl p-4 shadow-xl">
              <div className="bg-white p-3 rounded-xl">
                <div className="relative h-[300px] w-[260px] rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                  {(testimonials[active].featured_image || testimonials[active].image) ? (
                    <Image
                      src={testimonials[active].featured_image || testimonials[active].image}
                      alt={testimonials[active].name || "Client"}
                      fill
                      priority
                      className="object-cover"
                    />
                  ) : (
                    <FiUser className="text-gray-400" size={64} />
                  )}
                </div>
              </div>

              <div className="text-center mt-3">
                <h4 className="font-semibold">{testimonials[active].name}</h4>
                <p className="text-sm text-gray-500">
                  {testimonials[active].designation}
                </p>
              </div>
            </div>

          </div>

          <div className="flex flex-col items-center lg:items-start flex-1 min-w-0 z-10 w-full lg:pt-8">
            <div
              className="
                relative
                lg:-ml-12 xl:-ml-20
                mb-10 lg:mb-12
                w-full max-w-[500px]
              "
            >
              <div className="border border-gray-200 rounded-2xl p-6 lg:p-8 shadow-xl bg-white">
                <p className="text-gray-700 leading-relaxed text-lg">
                  “{testimonials[active].description}”
                </p>
              </div>
            </div>

            <span className="mb-6 px-4 py-1 border border-violet-500 rounded-full text-sm font-medium bg-white">
              {active + 1} / {testimonials.length}
            </span>

            <div className="flex gap-4 lg:gap-6 flex-wrap justify-center lg:justify-start">
              {testimonials.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActive(index)}
                  className={`w-16 h-16 lg:w-20 lg:h-20 rounded-xl overflow-hidden border transition-transform
                    ${active === index
                      ? "border-violet-500 scale-105"
                      : "border-gray-200 opacity-70"
                    }`}
                >
                  <div className="relative w-full h-full bg-gray-100 flex items-center justify-center">
                    {(item.featured_image || item.image) ? (
                      <Image
                        src={item.featured_image || item.image}
                        alt={item.name || "Client"}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <FiUser className="text-gray-400" size={24} />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
