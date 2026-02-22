"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Founder, Startup Company",
    image: "/images/testimonials/testimonial1.webp",
    text: "Kodetri Technologies understood our requirements clearly and delivered a clean, scalable website on time. Their team is professional and responsive.",
  },
  {
    name: "Anjali Verma",
    role: "Business Owner",
    image: "/images/testimonials/testimonial2.webp",
    text: "Great experience working with Kodetri Technologies. The communication, design quality, and technical execution were impressive.",
  },
  {
    name: "Amit Patel",
    role: "Product Manager",
    image: "/images/testimonials/testimonial3.webp",
    text: "The team delivered a high-quality web application with excellent performance. Highly recommended for startups and growing businesses.",
  },
  {
    name: "Neha Kapoor",
    role: "Marketing Consultant",
    image: "/images/testimonials/testimonial4.webp",
    text: "Professional approach and timely delivery. Kodetri Technologies helped us improve our digital presence effectively.",
  },
  {
    name: "Sandeep Mehta",
    role: "Co-Founder, Tech Startup",
    image: "/images/testimonials/testimonial5.webp",
    text: "Clean code, modern UI, and reliable support. Working with Kodetri Technologies has been a smooth and positive experience.",
  },
];

export default function Testimonial() {
  const [active, setActive] = useState(2);

  const next = useCallback(
    () => setActive((p) => (p + 1) % testimonials.length),
    []
  );

  const prev = useCallback(
    () => setActive((p) => (p === 0 ? testimonials.length - 1 : p - 1)),
    []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 5000); // Change testimonial every 5 seconds

    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div data-aos="fade-up" className="text-center mb-10">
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

        <div className="flex flex-col lg:flex-row items-center  gap-10 lg:gap-28">
          <div data-aos="fade-right" className="relative flex flex-col items-center lg:items-start">
            <div className="bg-gradient-to-b from-[#E3F0FF] to-[#B8DCFF] rounded-2xl p-4 shadow-xl">
              <div className="bg-white p-3 rounded-xl">
                <div className="relative h-[300px] w-[260px] rounded-lg overflow-hidden">
                  <Image
                    src={testimonials[active].image}
                    alt={testimonials[active].name}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-center mt-3">
                <h4 className="font-semibold">{testimonials[active].name}</h4>
                <p className="text-sm text-gray-500">
                  {testimonials[active].role}
                </p>
              </div>
            </div>

            <div
              className="
                relative
                lg:absolute lg:left-full lg:-top-10 lg:-ml-10
                mt-6 lg:mt-0
                w-full max-w-[360px] lg:w-[400px]
              "
            >
              <div className="border border-gray-200 rounded-xl p-6 shadow-md bg-white">
                <p className="text-gray-700 leading-relaxed">
                  “{testimonials[active].text}”
                </p>
              </div>
            </div>
          </div>

          <div data-aos="fade-left" className="flex flex-col items-center lg:items-start">
            <span className="mb-6 px-4 py-1 border border-violet-500 rounded-full text-sm">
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
                  <div className="relative w-full h-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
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
