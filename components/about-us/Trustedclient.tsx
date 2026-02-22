"use client";
import React from "react";
import Image from "next/image";

const clients = [
  "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4e/Stripe_Logo%2C_revised_2016.svg",
  "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg",
];

const TrustedClients = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Accents */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#4DB7FF]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            GLOBAL PARTNERS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Our Trusted <span className="text-[#4DB7FF]">Clients</span>
          </h2>
          <p className="text-gray-600 text-lg">
            We've had the privilege of working with a diverse range of companies, from innovative startups to global industry leaders.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {clients.map((logo, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 50}
              className="group flex items-center justify-center p-8 bg-gray-50 rounded-[2rem] border border-gray-100 hover:bg-white hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] transition-all duration-500 hover:-translate-y-2"
            >
              <Image
                src={logo}
                alt="client logo"
                width={120}
                height={50}
                className="object-contain grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-100 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedClients;
