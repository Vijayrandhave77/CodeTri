"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Cta = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div data-aos="zoom-in-up" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#EAF4FF] to-[#D9EEFF] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-56 h-56 bg-[#2EC4D6]/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0B5ED7]/20 rounded-full blur-3xl" />

          {/* Image Section */}
          <div className="relative z-10">
            <div className="relative w-full h-[320px] rounded-[36px] overflow-hidden ">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
                alt="Indian IT professionals"
                width={600}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Logo Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white shadow-xl rounded-2xl px-5 py-4 flex items-center gap-3 border border-[#EAF4FF]">
              <div className="w-12 h-12 rounded-xl  flex items-center justify-center">
                <Image
                  src="/img/sublogo.webp"
                  alt="CodeTri Logo"
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>

            </div>
          </div>

          {/* Content Section */}
          <div className="relative z-10">
            <p className="text-[#1BA9B5] font-semibold uppercase tracking-wide">
              Let’s Build Your Digital Product
            </p>

            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#0A2540] leading-snug">
              Hire Expert Web Developers & Designers in India
            </h2>

            <p className="mt-5 text-[#334155] leading-relaxed max-w-xl">
              Looking for a reliable web development company in India? CodeTri
              Technologies provides expert web developers and designers who
              build secure, scalable, and high-performance websites and software
              solutions tailored to your business goals.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-3 bg-[#064268] text-white px-7 py-3 rounded-xl font-medium hover:bg-[#4DB7FF] transition shadow-lg"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Custom Clip Shape */}
      <style jsx>{`
        .clip-kodetri {
          clip-path: polygon(
            0% 12%,
            12% 0%,
            88% 0%,
            100% 12%,
            100% 88%,
            88% 100%,
            12% 100%,
            0% 88%
          );
        }
      `}</style>
    </section>
  );
};

export default Cta;
