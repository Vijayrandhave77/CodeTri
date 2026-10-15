// "use client";

// import { useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";
// import Image from "next/image";
// import {
//   FiCode,
//   FiSmartphone,
//   FiSettings,
//   FiCompass,
//   FiShield,
// } from "react-icons/fi";

// import "swiper/css";
// import "swiper/css/pagination";

// const services = [
//   {
//     title: "Web Development",
//     desc: "Custom websites and scalable web applications built with modern frameworks.",
//     icon: FiCode,
//   },
//   {
//     title: "Mobile App Development",
//     desc: "Secure and high-performance Android & iOS applications for business growth.",
//     icon: FiSmartphone,
//   },
//   {
//     title: "Custom Software Development",
//     desc: "Tailor-made software solutions to optimize operations and efficiency.",
//     icon: FiSettings,
//   },
//   {
//     title: "IT Consulting Services",
//     desc: "Technology consulting to drive digital transformation with confidence.",
//     icon: FiCompass,
//   },
//   {
//     title: "Cyber Security Solutions",
//     desc: "Advanced security services to protect systems and sensitive data.",
//     icon: FiShield,
//   },
// ];


// const Homeservices = () => {
//   const swiperRef = useRef<any>(null);

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4">

//         {/* HEADER */}
//         <div className="flex flex-col lg:flex-row justify-between items-center mb-16">
//           <div>
//             <span
//               className="inline-flex items-center gap-2 text-sm font-semibold
//                          svc-bg-soft px-4 py-2 rounded-full mb-4
//                          text-[#0b5ed7]"
//             >
//               OUR SERVICES
//             </span>

//             <h2 className="text-4xl font-bold leading-tight svc-text-heading">
//               Transforming Ideas Into <br /> Scalable Solutions
//             </h2>
//           </div>

//           <div className="flex items-center gap-6 mt-8 lg:mt-0">
//             <p className="svc-text-muted max-w-xs">
//               Secure, scalable, and future-ready IT solutions.
//             </p>

//             <div className="flex gap-3">
//               <button
//                 onClick={() => swiperRef.current.slidePrev()}
//                 className="w-12 h-12 rounded-full border svc-border-soft
//                            flex items-center justify-center
//                            hover:bg-[#0a2540] hover:text-white transition"
//               >
//                 ←
//               </button>

//               <button
//                 onClick={() => swiperRef.current.slideNext()}
//                 className="w-12 h-12 rounded-full svc-btn-primary
//                            flex items-center justify-center transition"
//               >
//                 →
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* SLIDER */}
//         <Swiper
//           onSwiper={(swiper) => (swiperRef.current = swiper)}
//           modules={[Autoplay, Pagination]}
//           autoplay={{ delay: 3500, disableOnInteraction: false }}
//           loop
//           spaceBetween={30}
//           slidesPerView={1}
//           breakpoints={{
//             640: { slidesPerView: 2 },
//             1024: { slidesPerView: 4 },
//           }}
//           pagination={{ clickable: true }}
//           className="!pb-16"
//         >
//       {services.map((item, index) => {
//   const Icon = item.icon;

//   return (
//     <SwiperSlide key={index} className="overflow-visible">
//       {/* OUTER WRAPPER */}
//       <div className="relative pt-10 ">

//         {/* CARD */}
//         <div
//           className="svc-card svc-bg-soft rounded-2xl
//                      border svc-border-soft
//                      shadow-sm hover:shadow-xl
//                      transition-all duration-300
//                      p-8 pt-16
//                      min-h-[320px]
//                      flex flex-col"
//         >
//           {/* ICON */}
//           <div
//             className="absolute -top-8 left-1/2
//                        -translate-x-1/2
//                        w-16 h-16 rounded-full
//                        svc-icon-circle
//                        flex items-center justify-center
//                        shadow-lg
//                        z-30"
//           >
//             <Icon size={28} className="text-white" strokeWidth={1.8} />
//           </div>

//           {/* CONTENT */}
//           <h3 className="text-xl font-semibold svc-text-heading mb-4 text-center">
//             {item.title}
//           </h3>

//           <p className="svc-text-muted  leading-relaxed text-center">
//             {item.desc}
//           </p>

//           {/* BUTTON */}
//           <div className="mt-auto flex justify-center">
//             <button
//               className="inline-flex items-center gap-2
//                          svc-btn-primary px-6 py-3
//                          rounded-xl font-semibold transition"
//             >
//               Learn More ↗
//             </button>
//           </div>
//         </div>
//       </div>
//     </SwiperSlide>
//   );
// })}


//         </Swiper>
//       </div>
//     </section>
//   );
// };

// export default Homeservices;
"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import {
  FiCode,
  FiSmartphone,
  FiSettings,
  FiCompass,
  FiShield,
} from "react-icons/fi";

import "swiper/css";

const services = [
  {
    title: "Web Development",
    desc: "Custom websites and scalable web applications built with modern frameworks.",
    icon: FiCode,
  },
  {
    title: "Mobile App Development",
    desc: "Secure and high-performance Android & iOS applications for business growth.",
    icon: FiSmartphone,
  },
  {
    title: "Custom Software Development",
    desc: "Tailor-made software solutions to optimize operations and efficiency.",
    icon: FiSettings,
  },
  {
    title: "IT Consulting Services",
    desc: "Technology consulting to drive digital transformation with confidence.",
    icon: FiCompass,
  },
  {
    title: "Cyber Security Solutions",
    desc: "Advanced security services to protect systems and sensitive data.",
    icon: FiShield,
  },
];

const Homeservices = () => {
  const swiperRef = useRef<any>(null);

  return (
    <section className="py-24 mb-10 bg-transparent">


      <div className="max-w-7xl mx-auto px-6 h-full py-10">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold
                             svc-bg-soft px-4 py-2 rounded-full mb-4
                             text-[#0b5ed7]">
              OUR SERVICES
            </span>

            <h2 className="text-4xl font-bold leading-tight text-dark">
              Transforming Ideas Into <br /> Scalable Solutions
            </h2>
          </div>

          <div className="flex gap-3 mt-8 lg:mt-0">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-12 h-12 rounded-full border border-white/20
                         bg-white text-black transition"
            >
              ←
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-12 h-12 rounded-full svc-btn-primary transition"
            >
              →
            </button>
          </div>
        </div>

        {/* SLIDER */}
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Autoplay]}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          centeredSlides
          loop
          spaceBetween={40}
          slidesPerView={1.2}
          breakpoints={{
            768: { slidesPerView: 2.3 },
            1024: { slidesPerView: 3 },
          }}
        >
          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <SwiperSlide key={index}>
                <div className="svc-glass-slide">
                  <div className="svc-glass-card p-8 text-white min-h-[420px] flex flex-col">
                    <div className="svc-card-media">
                      <Image
                        src="/img/aboutus.webp"
                        alt={item.title}
                        width={400}
                        height={300}
                        className="svc-card-img object-cover"
                      />
                    </div>

                    {/* ICON */}
                    <div className="svc-glass-icon">
                      <Icon size={32} className="text-white" />
                    </div>

                    {/* CONTENT */}
                    <h3 className="text-2xl font-semibold mb-4">
                      {item.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[rgba(255,255,255,0.7)] mb-8">
                      {item.desc}
                    </p>

                    {/* BUTTON */}
                    <div className="mt-auto">
                      <button className="svc-glass-btn">
                        Learn more
                      </button>
                    </div>

                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

      </div>
    </section>
  );
};

export default Homeservices;
