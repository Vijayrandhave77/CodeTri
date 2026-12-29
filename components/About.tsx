import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

const About = () => {
  return (
    <section className="relative bg-[#EEF8FC] py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Two Overlapping Custom-Generated Images with Badges */}
          <div
            data-aos="fade-right"
            className="lg:col-span-6 w-full flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[490px] sm:max-w-[530px] pb-4 sm:pb-6 select-none">
              {/* Top-Left Image: Kodetri Collaborative Sprint & Innovation */}
              <div className="w-[82%] sm:w-[80%] aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_45px_rgba(11,37,69,0.14)] relative z-0">
                <Image
                  src="/img/about_tech_sprint.jpg"
                  alt="Kodetri Technologies collaborative agile sprint and innovative digital development team"
                  fill
                  sizes="(max-width: 768px) 80vw, 420px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  priority
                />
              </div>

              {/* Floating Badge 1 (Top-Right): Built together */}
              <div className="absolute right-0 sm:right-1 top-6 sm:top-8 z-20 bg-white rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 shadow-[0_16px_35px_rgba(11,37,69,0.12)] border border-slate-100/90 transition-transform duration-300 hover:-translate-y-1">
                <h4 className="text-[#0284c7] font-bold text-base sm:text-lg leading-tight tracking-tight">
                  Built together
                </h4>
                <p className="text-[#64748B] text-xs font-medium mt-1">
                  People. Process. Progress.
                </p>
              </div>

              {/* Bottom-Right Image: Kodetri Full-Stack Engineering Team & Digital Solutions */}
              <div className="w-[76%] sm:w-[74%] aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden border-[5px] sm:border-[7px] border-white shadow-[0_25px_50px_rgba(11,37,69,0.2)] -mt-14 sm:-mt-16 ml-auto relative z-10">
                <Image
                  src="/img/about_solutions_team.jpg"
                  alt="Kodetri Technologies software engineering team innovating digital solutions together"
                  fill
                  sizes="(max-width: 768px) 75vw, 380px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Floating Badge 2 (Bottom-Left): Ideas into impact. */}
              <div className="absolute left-0 bottom-1 sm:bottom-2 z-20 bg-[#0B2545] rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 shadow-[0_18px_38px_rgba(11,37,69,0.32)] transition-transform duration-300 hover:-translate-y-1">
                <h4 className="text-white font-bold text-base sm:text-lg leading-tight tracking-tight">
                  Ideas into impact.
                </h4>
                <p className="text-slate-300 text-xs font-medium mt-1">
                  That&apos;s the Kodetri way.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div
            data-aos="fade-left"
            className="lg:col-span-6 flex flex-col items-start"
          >
            {/* Tag / Eyebrow */}
            <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                A LITTLE ABOUT US
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0B2545] tracking-tight leading-[1.18] mb-5">
              We make technology feel
              <br />
              like your unfair advantage.
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 mb-7 text-[#5A6E85] text-sm sm:text-base leading-relaxed">
              <p>
                Headquartered in Indore, Kodetri Technologies is a premier IT and website
                development company focused on engineering scalable, high-performance digital products.
                We combine creative design with robust full-stack engineering to empower businesses in Indore,
                across India, and globally.
              </p>
              <p>
                From the first discovery sprint to final cloud deployment, our dedicated team works as an
                extension of your business — delivering modern web architectures, zero-bloat code, and measurable growth.
              </p>
            </div>

            {/* 2x2 Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 mb-9 w-full max-w-lg">
              <div className="flex items-center gap-2.5">
                <FiCheck className="text-[#00A8CC] text-lg shrink-0 stroke-[2.5]" />
                <span className="font-semibold text-sm sm:text-[15px] text-[#0B2545]">
                  Business-first thinking
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <FiCheck className="text-[#00A8CC] text-lg shrink-0 stroke-[2.5]" />
                <span className="font-semibold text-sm sm:text-[15px] text-[#0B2545]">
                  Clean, scalable solutions
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <FiCheck className="text-[#00A8CC] text-lg shrink-0 stroke-[2.5]" />
                <span className="font-semibold text-sm sm:text-[15px] text-[#0B2545]">
                  Transparent collaboration
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <FiCheck className="text-[#00A8CC] text-lg shrink-0 stroke-[2.5]" />
                <span className="font-semibold text-sm sm:text-[15px] text-[#0B2545]">
                  Reliable delivery
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B2545] hover:bg-[#071D37] text-white text-sm sm:text-base font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow group"
            >
              <span>More About Kodetri</span>
              <FiArrowUpRight className="text-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
