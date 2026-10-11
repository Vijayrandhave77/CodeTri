"use client";

import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { FiChevronDown } from "react-icons/fi";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith("/admin");

  if (isAdminPage) return null;

  const isHome = pathname === "/";
  const isAbout = pathname.startsWith("/about");
  const isServices =
    pathname.startsWith("/services") ||
    pathname === "/static-website" ||
    pathname === "/dynamic-website" ||
    pathname === "/mobile-app" ||
    pathname === "/word-press" ||
    pathname === "/logo-&-graphic-design";
  const isPortfolio = pathname.startsWith("/portfolio");
  const isBlog = pathname.startsWith("/blog");
  const isContact = pathname.startsWith("/contact");

  return (
    <>
      {/* ========================================================
           TOP UTILITY HEADER (Dark Contrast Header)
           ======================================================== */}
      <div className="hidden lg:flex w-full bg-[#061220] border-b border-white/[0.08] text-xs text-white/70 px-8 xl:px-12 py-2.5 justify-between items-center relative z-40 font-montserrat">
        <div className="flex items-center gap-7 flex-wrap">
          {/* Location */}
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-[#1AA1BF] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            <span>Indore, MP, India</span>
          </div>

<<<<<<< Updated upstream
        {/* Logo */}
        <Link href="/" className="flex items-center h-full">
          <Image
            src="/sublogo.webp"
            alt="KodeTri Logo"
            width={100}
            height={50}
            className="object-contain"
          />
        </Link>
=======
          {/* Phone */}
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-[#1AA1BF] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <a
              href="tel:+918817854361"
              className="hover:text-[#1AA1BF] transition-colors"
            >
              +91 88178-54361
            </a>
          </div>
>>>>>>> Stashed changes

          {/* Email */}
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-[#1AA1BF] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <path d="m22 6-10 7L2 6" />
            </svg>
            <a
              href="mailto:kodetritechnologies@gmail.com"
              className="hover:text-[#1AA1BF] transition-colors"
            >
              kodetritechnologies@gmail.com
            </a>
          </div>

          {/* Working Hours */}
          <div className="flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-[#1AA1BF] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3.5 text-white/60">
          <a
            href="https://www.linkedin.com/company/kodetritechnologies"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1AA1BF] transition-colors"
            title="LinkedIn"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/kodetritechnologies"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1AA1BF] transition-colors"
            title="Instagram"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/people/Kodetri-Technologies/61585226414937/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1AA1BF] transition-colors"
            title="Facebook"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>

      {/* ========================================================
           STICKY WHITE FROSTED GLASS MAIN NAVBAR
           ======================================================== */}
      <header className="sticky top-0 w-full z-50 bg-white/[0.94] backdrop-blur-[20px] border-b border-white/80 shadow-[0_4px_25px_rgba(6,66,104,0.08)] transition-all duration-300 font-montserrat">
        <div className="w-full px-6 lg:px-12 py-3 flex justify-between items-center">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center group">
            <img
              src="/kodetri-logo-enhanced.png"
              alt="Kodetri Technologies"
              className="h-[52px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.04]"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/sublogo.webp";
              }}
            />
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-7 lg:gap-8 list-none m-0 p-0">
            {/* Home */}
            <li className="relative">
              <Link
                href="/"
                className={`text-[14.5px] font-bold tracking-normal transition-colors duration-200 inline-flex items-center gap-1 ${
                  isHome ? "text-[#1AA1BF]" : "text-[#064268] hover:text-[#1AA1BF]"
                }`}
              >
                Home
              </Link>
            </li>

            {/* About Us */}
            <li className="relative">
              <Link
                href="/about"
                className={`text-[14.5px] font-bold tracking-normal transition-colors duration-200 inline-flex items-center gap-1 ${
                  isAbout ? "text-[#1AA1BF]" : "text-[#064268] hover:text-[#1AA1BF]"
                }`}
              >
                About Us
              </Link>
            </li>

            {/* Services with Hover Dropdown */}
            <li className="relative group py-2">
              <Link
                href="/services"
                className={`text-[14.5px] font-bold tracking-normal transition-colors duration-200 inline-flex items-center gap-1 ${
                  isServices ? "text-[#1AA1BF]" : "text-[#064268] hover:text-[#1AA1BF]"
                }`}
              >
                Services
                <FiChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180" />
              </Link>

              {/* Dropdown Menu Container */}
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="relative w-72 bg-white shadow-[0_12px_40px_rgba(6,66,104,0.12)] rounded-2xl border border-slate-100 overflow-hidden">
                  <div className="absolute top-[-6px] left-6 w-3 h-3 bg-white rotate-45 border-t border-l border-slate-100" />
                  <ul className="py-3 relative z-10 list-none m-0">
                    <li>
                      <Link
                        href="/static-website"
                        className="flex flex-col px-5 py-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-[14px] font-bold text-[#064268] hover:text-[#1AA1BF]">
                          Static Website Development
                        </span>
                        <span className="text-[11px] text-slate-400 mt-0.5">
                          Fast, secure & SEO friendly
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/dynamic-website"
                        className="flex flex-col px-5 py-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-[14px] font-bold text-[#064268] hover:text-[#1AA1BF]">
                          Web Application Development
                        </span>
                        <span className="text-[11px] text-slate-400 mt-0.5">
                          Scalable & interactive apps
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/mobile-app"
                        className="flex flex-col px-5 py-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-[14px] font-bold text-[#064268] hover:text-[#1AA1BF]">
                          Mobile App Development
                        </span>
                        <span className="text-[11px] text-slate-400 mt-0.5">
                          Native & Hybrid solutions
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/word-press"
                        className="flex flex-col px-5 py-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-[14px] font-bold text-[#064268] hover:text-[#1AA1BF]">
                          WordPress Development
                        </span>
                        <span className="text-[11px] text-slate-400 mt-0.5">
                          Custom themes & plugins
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/logo-&-graphic-design"
                        className="flex flex-col px-5 py-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-[14px] font-bold text-[#064268] hover:text-[#1AA1BF]">
                          UI / UX Design
                        </span>
                        <span className="text-[11px] text-slate-400 mt-0.5">
                          Creative & modern designs
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </li>

            {/* Portfolio */}
            <li className="relative">
              <Link
                href="/portfolio"
                className={`text-[14.5px] font-bold tracking-normal transition-colors duration-200 inline-flex items-center gap-1 ${
                  isPortfolio ? "text-[#1AA1BF]" : "text-[#064268] hover:text-[#1AA1BF]"
                }`}
              >
                Portfolio
              </Link>
            </li>

<<<<<<< Updated upstream
          <Link href="/blog" className="h-full flex items-center hover:text-[#064268] font-bold transition-all">
            Blog
          </Link>
=======
            {/* Blog */}
            <li className="relative">
              <Link
                href="/blog"
                className={`text-[14.5px] font-bold tracking-normal transition-colors duration-200 inline-flex items-center gap-1 ${
                  isBlog ? "text-[#1AA1BF]" : "text-[#064268] hover:text-[#1AA1BF]"
                }`}
              >
                Blog
              </Link>
            </li>

            {/* Contact Us */}
            <li className="relative">
              <Link
                href="/contact"
                className={`text-[14.5px] font-bold tracking-normal transition-colors duration-200 inline-flex items-center gap-1 ${
                  isContact ? "text-[#1AA1BF]" : "text-[#064268] hover:text-[#1AA1BF]"
                }`}
              >
                Contact Us
              </Link>
            </li>
          </ul>
>>>>>>> Stashed changes

          {/* Right Action: Book Consultation Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#1AA1BF] hover:bg-[#148A9F] text-white text-[13.5px] font-bold shadow-[0_4px_16px_rgba(26,161,191,0.35)] hover:shadow-[0_6px_22px_rgba(26,161,191,0.45)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Button (< md) */}
          <MobileMenu />
        </div>
      </header>
    </>
  );
};

export default Header;
