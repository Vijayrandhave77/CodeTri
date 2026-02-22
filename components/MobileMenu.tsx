"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMenu, FiX, FiHome, FiInfo, FiServer, FiBriefcase, FiEdit } from "react-icons/fi";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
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
            src="/sublogo.png"
            width={90}
            height={45}
            alt="KodeTri Logo"
            className="object-contain"
          />

          <button
            onClick={() => setOpen(false)}
            className="text-3xl text-[#064268]"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex flex-col gap-6 p-6 text-lg font-medium">
          <Link
            onClick={() => setOpen(false)}
            href="/"
            className="flex items-center gap-3 hover:text-[#064268] transition-colors"
          >
            <FiHome className="text-xl" />
            Home
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/about"
            className="flex items-center gap-3 hover:text-[#064268] transition-colors"
          >
            <FiInfo className="text-xl" />
            About
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/services"
            className="flex items-center gap-3 hover:text-[#064268] transition-colors"
          >
            <FiServer className="text-xl" />
            Services
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/portfolio"
            className="flex items-center gap-3 hover:text-[#064268] transition-colors"
          >
            <FiBriefcase className="text-xl" />
            Portfolio
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/blog"
            className="flex items-center gap-3 hover:text-[#064268] transition-colors"
          >
            <FiEdit className="text-xl" />
            Blog
          </Link>

          <Link
            onClick={() => setOpen(false)}
            href="/contact"
            className="mt-4 px-6 py-3 text-center font-bold text-white bg-gradient-to-r from-[#064268] to-[#064268] rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Contact Now
          </Link>
        </nav>
      </aside>
    </>
  );
};

export default MobileMenu;
