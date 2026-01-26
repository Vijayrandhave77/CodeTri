import Link from "next/link";
import Image from "next/image";
import MobileMenu from "./MobileMenu";

const Header = () => {
  return (
    <header className="bg-white fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex justify-between items-center h-20">
        
        {/* Logo */}
        <Link href="/">
          <Image
            src="/sublogo.png"
            alt="KodeTri Logo"
            width={100}
            height={50}
            className="object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 items-center">

          <Link href="/" className="hover:text-[#064268] font-bold">
            Home
          </Link>

          <Link href="/about" className="hover:text-[#064268] font-bold">
            About
          </Link>

          {/* SERVICES DROPDOWN */}
          <div className="relative group">
            <span className="cursor-pointer font-bold hover:text-[#064268]">
              Services
            </span>

            {/* Dropdown */}
            <div className="absolute top-full left-0 mt-4 w-64 bg-white shadow-xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <ul className="py-3">
                <li>
                  <Link
                    href="/static-website"
                    className="block px-6 py-2 hover:bg-sky-50 hover:text-[#064268]"
                  >
                    Static Website Development
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/dynamic-website"
                    className="block px-6 py-2 hover:bg-sky-50 hover:text-[#064268]"
                  >
                    Dynamic Website Development
                  </Link>
                </li> */}
                <li>
                  <Link
                    href="/dynamic-website"
                    className="block px-6 py-2 hover:bg-sky-50 hover:text-[#064268]"
                  >
                    Web Application Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/mobile-app"
                    className="block px-6 py-2 hover:bg-sky-50 hover:text-[#064268]"
                  >
                    Mobile App Development
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="#"
                    className="block px-6 py-2 hover:bg-sky-50 hover:text-[#064268]"
                  >
                    MERN Stack Development
                  </Link>
                </li> */}
                <li>
                  <Link
                    href="/word-press"
                    className="block px-6 py-2 hover:bg-sky-50 hover:text-[#064268]"
                  >
                    WordPress Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/logo-&-graphic-design"
                    className="block px-6 py-2 hover:bg-sky-50 hover:text-[#064268]"
                  >
                    UI / UX Design
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <Link href="/portfolio" className="hover:text-[#064268] font-bold">
            Portfolio
          </Link>

          <Link href="/blog" className="hover:text-[#064268] font-bold">
            Blog
          </Link>

          {/* Contact Button */}
          <Link
            href="/contact"
            className="relative px-5 py-2 font-medium group"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#064268] to-[#4DB7FF] rounded-lg"></span>
            <span className="absolute inset-[2px] bg-gradient-to-r from-[#E9F3FA] to-white rounded-lg group-hover:brightness-95 transition duration-300"></span>
            <span className="relative text-[#064268] group-hover:text-[#0A58CD] transition duration-300">
              Contact
            </span>
          </Link>

        </nav>

        {/* Mobile Menu */}
        <MobileMenu />
      </div>
    </header>
  );
};

export default Header;
