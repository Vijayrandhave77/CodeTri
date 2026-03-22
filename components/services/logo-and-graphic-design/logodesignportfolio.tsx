import React from "react";
import Image from "next/image";

const logos = [
  { img: "/assets/image/logo/gardenbook.webp", name: "Gardenbook" },
  { img: "/assets/image/logo/book-hat.webp", name: "Book Hat" },
  { img: "/assets/image/logo/penbook.webp", name: "Penbook" },
  { img: "/assets/image/logo/eduhouse.webp", name: "Eduhouse" },
  { img: "/assets/image/logo/education.webp", name: "Education" },
  { img: "/assets/image/logo/book-chat.webp", name: "Book Chat" },
  { img: "/assets/image/logo/owlbook.webp", name: "Owlbook" },
  { img: "/assets/image/logo/university.webp", name: "University" },
];

const LogoDesignPortfolio = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-4xl mx-auto" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-4">
            Our Logo Design <span className="text-[#4DB7FF]">Portfolio</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            See how our designers for custom logos have created powerful designs that have increased our clients' sales. Being one of the top copyright logo design companies in India, we provide customised solutions for your branding requirements and grow on creative ideas.
          </p>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto mt-8 rounded-full" />
        </div>

        {/* Portfolio Box */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100" data-aos="fade-up" data-aos-delay="100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="relative w-full h-32 md:h-40 bg-gray-50/50 rounded-2xl flex items-center justify-center p-6 border border-gray-100 hover:bg-white hover:shadow-[0_12px_30px_rgba(6,66,104,0.08)] transition-all duration-300 group cursor-pointer"
              >
                <Image
                  src={logo.img}
                  alt={logo.name}
                  fill
                  className="object-contain p-6 filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default LogoDesignPortfolio;
