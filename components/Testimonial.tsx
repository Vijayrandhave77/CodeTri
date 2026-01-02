"use client";

import Image from "next/image";
import { useState, useCallback } from "react";

const testimonials = [
  {
    heading: "Outstanding Leadership Support",
    name: "Jim Corner",
    role: "CEO, Victionary Co.",
    image: "/images/testimonials/testimonial1.webp",
    text: "I would like to say a big Thank you for your immense effort and support.",
  },
  {
    heading: "Professional Marketing Excellence",
    name: "Anna Smith",
    role: "Marketing Head",
    image: "/images/testimonials/testimonial2.webp",
    text: "Amazing support and professional work.",
  },
  {
    heading: "Creative Product Design",
    name: "John Wick",
    role: "Product Designer",
    image: "/images/testimonials/testimonial3.webp",
    text: "Outstanding experience working with this team.",
  },
  {
    heading: "Reliable Technical Delivery",
    name: "David Lee",
    role: "CTO",
    image: "/images/testimonials/testimonial4.webp",
    text: "They delivered exactly what we needed.",
  },
  {
    heading: "Innovative & Trusted Partner",
    name: "Sarah Kim",
    role: "Founder",
    image: "/images/testimonials/testimonial5.webp",
    text: "Very professional and creative people.",
  },
];

export default function Testimonial() {
  const [active, setActive] = useState(0);

  const next = useCallback(
    () => setActive((p) => (p + 1) % testimonials.length),
    []
  );

  const prev = useCallback(
    () => setActive((p) => (p === 0 ? testimonials.length - 1 : p - 1)),
    []
  );

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* ===== Dynamic Heading ===== */}
           <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-[#0A1A4F]">
             What Our Clients Say for Us?
          </h2>
          <p className="text-gray-600 mt-2 text-lg">
            Hear directly from our clients about their experience with us.
          </p>
          <div className="mt-4 mx-auto h-1 w-24 bg-gradient-to-r from-[#0B5ED7] to-[#17C3B2]" />
        </div>
      

        {/* ===== Navigation Buttons ===== */}
        <div className="flex gap-3 mb-12">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full bg-[#EEE9FF] hover:bg-[#ddd6ff] transition"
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

        <div className="flex items-start gap-28">

          {/* ===== Main Card ===== */}
          <div className="relative">
            <div className="bg-gradient-to-b from-[#E3F0FF] to-[#B8DCFF] rounded-2xl p-4 shadow-xl">
              <div className="bg-white p-3 rounded-xl">
                <Image
                  src={testimonials[active].image}
                  alt={testimonials[active].name}
                  width={260}
                  height={300}
                  priority
                  className="rounded-lg object-cover"
                />
              </div>

              <div className="text-center mt-3">
                <h4 className="font-semibold">
                  {testimonials[active].name}
                </h4>
                <p className="text-sm text-gray-500">
                  {testimonials[active].role}
                </p>
              </div>
            </div>

            {/* ===== Quote Box ===== */}
            <div className="absolute left-full -top-10 -ml-10 w-[400px]">
              <div className="relative border border-gray-200 rounded-xl p-6 shadow-md bg-white">
                <p className="text-gray-700 leading-relaxed">
                  “{testimonials[active].text}”
                </p>
              </div>
            </div>
          </div>

          {/* ===== Thumbnails ===== */}
          <div className="flex flex-col justify-end h-[360px]">
            <span className="mb-6 self-center px-4 py-1 border border-violet-500 rounded-full text-sm">
              {active + 1} / {testimonials.length}
            </span>

            <div className="flex gap-6">
              {testimonials.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActive(index)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border transition-transform
                    ${
                      active === index
                        ? "border-violet-500 scale-105"
                        : "border-gray-200 opacity-70"
                    }`}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
