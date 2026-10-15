"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  FiMenu, 
  FiX, 
  FiHome, 
  FiInfo, 
  FiServer, 
  FiBriefcase, 
  FiEdit, 
  FiChevronDown, 
  FiUsers, 
  FiUser 
} from "react-icons/fi";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="md:hidden w-8 h-8"></div> // Placeholder to maintain layout
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="md:hidden text-3xl text-[#064268]"
      >
        <FiMenu />
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        ></div>
      )}

      <aside
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-50 md:hidden transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex justify-between items-center p-5 border-b-[0.5px] border-black/10">
          <Image
            src="/kodetri-logo-enhanced.png"
            width={80}
            height={44}
            alt="Kodetri Technologies Logo"
            className="h-10 w-auto object-contain"
          />

          <button
            onClick={() => setOpen(false)}
            className="text-3xl text-[#064268]"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex flex-col gap-5 p-6 text-base font-bold text-[#064268] font-montserrat">
          <Link
            onClick={() => setOpen(false)}
            href="/"
            className="flex items-center gap-3 hover:text-[#1AA1BF] transition-colors"
          >
            <FiHome className="text-xl" />
            Home
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/about"
            className="flex items-center gap-3 hover:text-[#1AA1BF] transition-colors"
          >
            <FiInfo className="text-xl" />
            About Us
          </Link>
          <div className="flex flex-col">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex justify-between items-center w-full hover:text-[#1AA1BF] transition-colors font-bold text-[#064268]"
            >
              <div className="flex items-center gap-3">
                <FiServer className="text-xl" />
                <span>Services</span>
              </div>
              <FiChevronDown 
                className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} 
              />
            </button>
            <div 
              className={`flex flex-col gap-3 overflow-hidden transition-all duration-300 ${
                servicesOpen ? "max-h-[500px] mt-3 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="flex flex-col gap-3 ml-7 text-sm font-semibold text-slate-600">
                <Link
                  onClick={() => setOpen(false)}
                  href="/static-website"
                  className="hover:text-[#1AA1BF] transition-colors"
                >
                  Static Website Development
                </Link>
                <Link
                  onClick={() => setOpen(false)}
                  href="/dynamic-website"
                  className="hover:text-[#1AA1BF] transition-colors"
                >
                  Web Application Development
                </Link>
                <Link
                  onClick={() => setOpen(false)}
                  href="/mobile-app"
                  className="hover:text-[#1AA1BF] transition-colors"
                >
                  Mobile App Development
                </Link>
                <Link
                  onClick={() => setOpen(false)}
                  href="/word-press"
                  className="hover:text-[#1AA1BF] transition-colors"
                >
                  WordPress Development
                </Link>
                <Link
                  onClick={() => setOpen(false)}
                  href="/logo-&-graphic-design"
                  className="hover:text-[#1AA1BF] transition-colors"
                >
                  UI / UX Design
                </Link>
              </div>
            </div>
          </div>
          <Link
            onClick={() => setOpen(false)}
            href="/portfolio"
            className="flex items-center gap-3 hover:text-[#1AA1BF] transition-colors"
          >
            <FiBriefcase className="text-xl" />
            Portfolio
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/blog"
            className="flex items-center gap-3 hover:text-[#1AA1BF] transition-colors"
          >
            <FiEdit className="text-xl" />
            Blog
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/contact"
            className="flex items-center gap-3 hover:text-[#1AA1BF] transition-colors"
          >
            <FiUsers className="text-xl" />
            Contact Us
          </Link>

          <Link
            onClick={() => setOpen(false)}
            href="/contact"
            className="mt-4 px-6 py-3.5 text-center font-bold text-white bg-[#1AA1BF] hover:bg-[#148A9F] rounded-full shadow-[0_4px_16px_rgba(26,161,191,0.35)] transition-all duration-300"
          >
            Book Consultation
          </Link>
        </nav>
      </aside>
    </>
  );
};

export default MobileMenu;
