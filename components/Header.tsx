"use client";
import Link from "next/link";
import Image from "next/image";
import MobileMenu from "./MobileMenu";
import { FiChevronDown } from "react-icons/fi";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith("/admin");

  if (isAdminPage) return null;

  return (
    <header className="bg-white fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex justify-between items-center h-20">

        {/* Logo */}
        <Link href="/" className="flex items-center h-full">
          <Image
            src="/sublogo.webp"
            alt="Kodetri Logo"
            width={100}
            height={50}
            className="object-contain"
          />
        </Link>

        {/* Mobile Menu */}
        <MobileMenu />

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 items-center h-full">

          <Link href="/" className="h-full flex items-center hover:text-[#064268] font-bold transition-all">
            Home
          </Link>

          <Link href="/about" className="h-full flex items-center hover:text-[#064268] font-bold transition-all">
            About
          </Link>

          {/* SERVICES DROPDOWN */}
          <div className="h-full flex items-center relative group">
            <span className="flex items-center gap-1 cursor-pointer font-bold hover:text-[#064268] transition-colors duration-300">
              Services
              <FiChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
            </span>

            {/* Dropdown container */}
            <div className="absolute top-full left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="pt-2">
                {/* Dropdown Menu */}
                <div className="relative w-72 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.1)] rounded-2xl border border-gray-100 overflow-hidden">
                  {/* Decorative Arrow */}
                  <div className="absolute top-[-6px] left-6 w-3 h-3 bg-white rotate-45 border-t border-l border-gray-100"></div>

                  <ul className="py-4 relative z-10">
                    <li>
                      <Link
                        href="/website-development-company-in-indore"
                        className="flex flex-col px-6 py-3 hover:bg-sky-50 transition-colors duration-200 border-b border-gray-100"
                      >
                        <span className="text-[15px] font-semibold text-[#064268] flex items-center gap-1.5">
                          Web Development in Indore
                          <span className="px-1.5 py-0.5 text-[10px] bg-[#4DB7FF]/15 text-[#064268] font-bold rounded">Local</span>
                        </span>
                        <span className="text-xs text-gray-500 mt-0.5">Top-rated IT & web agency in MP</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/static-website"
                        className="flex flex-col px-6 py-3 hover:bg-sky-50 transition-colors duration-200"
                      >
                        <span className="text-[15px] font-semibold text-gray-800 hover:text-[#064268]">Static Website Development</span>
                        <span className="text-xs text-gray-400 mt-0.5">Fast, secure & SEO friendly</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/dynamic-website"
                        className="flex flex-col px-6 py-3 hover:bg-sky-50 transition-colors duration-200"
                      >
                        <span className="text-[15px] font-semibold text-gray-800 hover:text-[#064268]">Web Application Development</span>
                        <span className="text-xs text-gray-400 mt-0.5">Scalable & interactive apps</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/mobile-app"
                        className="flex flex-col px-6 py-3 hover:bg-sky-50 transition-colors duration-200"
                      >
                        <span className="text-[15px] font-semibold text-gray-800 hover:text-[#064268]">Mobile App Development</span>
                        <span className="text-xs text-gray-400 mt-0.5">Native & Hybrid solutions</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/word-press"
                        className="flex flex-col px-6 py-3 hover:bg-sky-50 transition-colors duration-200"
                      >
                        <span className="text-[15px] font-semibold text-gray-800 hover:text-[#064268]">WordPress Development</span>
                        <span className="text-xs text-gray-400 mt-0.5">Custom themes & plugins</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/logo-&-graphic-design"
                        className="flex flex-col px-6 py-3 hover:bg-sky-50 transition-colors duration-200"
                      >
                        <span className="text-[15px] font-semibold text-gray-800 hover:text-[#064268]">UI / UX Design</span>
                        <span className="text-xs text-gray-400 mt-0.5">Creative & modern designs</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <Link href="/portfolio" className="h-full flex items-center hover:text-[#064268] font-bold transition-all">
            Portfolio
          </Link>


          <Link href="/blog" className="h-full flex items-center hover:text-[#064268] font-bold transition-all">
            Blog
          </Link>

          {/* Contact Button */}
          <div className="h-full flex items-center">
            <Link
              href="/contact"
              className="group px-7 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-[#064268] to-[#064268] rounded-full shadow-[0_8px_20px_rgba(6,66,104,0.2)] hover:shadow-[0_12px_25px_rgba(6,66,104,0.3)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 border border-white/10"
            >
              Contact
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
