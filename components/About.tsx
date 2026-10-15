import React from "react";
import Image from "next/image";
import Link from "next/link";

const About = () => {
  return (
    <section className="relative w-full pt-8 md:pt-10 pb-16 md:pb-20 px-6 lg:px-12 bg-white overflow-hidden border-t border-gray-100/80">
      <div className="w-full max-w-[1536px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <span className="text-xs md:text-sm font-bold tracking-[0.16em] uppercase text-[#1AA1BF] mb-3 block">
            — ABOUT KODETRI TECHNOLOGIES
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-[1.2] tracking-tight mb-5">
            Most Trusted Software & Digital Product Partner
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-7 font-normal">
            Empowering businesses through cutting-edge technology and strategic digital innovation. At Kodetri Technologies, we partner with visionary startups and global enterprises to turn complex technology challenges into seamless, scalable, and revenue-generating digital products with zero technical debt.
          </p>

          {/* Key Feature Checkpoints */}
          <ul className="flex flex-col gap-3.5 mb-8">
            <li className="flex items-center gap-3 text-sm md:text-base font-semibold text-slate-800">
              <div className="w-5 h-5 rounded-full bg-[#1AA1BF]/15 flex items-center justify-center text-[#1AA1BF] shrink-0">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <span>100% In-House Senior Engineering & Architectural Leadership</span>
            </li>
            <li className="flex items-center gap-3 text-sm md:text-base font-semibold text-slate-800">
              <div className="w-5 h-5 rounded-full bg-[#1AA1BF]/15 flex items-center justify-center text-[#1AA1BF] shrink-0">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <span>Transparent 2-Week Agile Sprints with Daily Standups & Live Builds</span>
            </li>
            <li className="flex items-center gap-3 text-sm md:text-base font-semibold text-slate-800">
              <div className="w-5 h-5 rounded-full bg-[#1AA1BF]/15 flex items-center justify-center text-[#1AA1BF] shrink-0">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <span>Bank-Grade Data Security, Strict NDA & 100% Full IP Code Ownership</span>
            </li>
          </ul>

          {/* Quick Direct Contacts */}
          <div className="flex flex-wrap items-center gap-6 mb-8 pt-2 border-t border-gray-100">
            <a
              href="tel:+918817854361"
              className="flex items-center gap-2.5 text-sm md:text-base font-bold text-[#064268] hover:text-[#1AA1BF] transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#064268]/10 flex items-center justify-center text-[#1AA1BF]">
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span>+91 88178-54361</span>
            </a>

            <a
              href="mailto:kodetritechnologies@gmail.com"
              className="flex items-center gap-2.5 text-sm md:text-base font-bold text-[#064268] hover:text-[#1AA1BF] transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#064268]/10 flex items-center justify-center text-[#1AA1BF]">
                <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
              </div>
              <span>kodetritechnologies@gmail.com</span>
            </a>
          </div>

          {/* Action CTA */}
          <div>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-9 py-3.5 rounded-full font-bold text-white text-sm md:text-base bg-[#1AA1BF] hover:bg-[#148A9F] shadow-[0_4px_18px_rgba(26,161,191,0.35)] hover:shadow-[0_8px_26px_rgba(26,161,191,0.5)] transition-all duration-200 group"
            >
              Discover More About Kodetri
              <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        {/* Right Framed Team Photo */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative p-3.5 bg-white border-[3px] border-[#1AA1BF] shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-2xl w-full max-w-[520px] transition-transform duration-300 hover:scale-[1.02]">
            <div className="relative w-full h-[360px] md:h-[420px] rounded-xl overflow-hidden bg-slate-100">
              <Image
                src="/img/kodetri_team_office.jpg"
                alt="Kodetri Technologies Engineering Team"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
