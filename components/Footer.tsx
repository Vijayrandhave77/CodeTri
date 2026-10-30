"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaLinkedinIn, FaInstagram, FaTwitter, FaFacebookF } from "react-icons/fa";
import { FiMapPin, FiMail, FiPhone, FiArrowUpRight } from "react-icons/fi";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith("/admin");
  const currentYear = new Date().getFullYear();

  if (isAdminPage) return null;

  const footerLinks = [
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Services", href: "/services" },
        { label: "Our Portfolio", href: "/portfolio" },
        { label: "Latest News", href: "/news" },
        { label: "Contact Us", href: "/contact" },
        { label: "Hire Us / Partner", href: "/partner" },
        { label: "Web Development in Indore", href: "/website-development-company-in-indore" },
      ],
    },
    {
      title: "Core Services",
      links: [
        { label: "Web Development Indore", href: "/website-development-company-in-indore" },
        { label: "Dynamic Web Apps", href: "/dynamic-website" },
        { label: "Static Websites", href: "/static-website" },
        { label: "Mobile Applications", href: "/mobile-app" },
        { label: "WordPress Sites", href: "/word-press" },
        { label: "UI / UX & Logo Design", href: "/logo-&-graphic-design" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-&-condition" },
        { label: "Refund Policy", href: "/refund-&-return-policy" },
        { label: "Help & FAQs", href: "/faqs" },
        { label: "Blog Insights", href: "/blog" },
      ],
    },
  ];

  const socialLinks = [
    { icon: FaLinkedinIn, href: "https://www.linkedin.com/company/kodetritechnologies", color: "hover:bg-[#0077B5]" },
    { icon: FaInstagram, href: "https://www.instagram.com/kodetritechnologies", color: "hover:bg-[#E4405F]" },
    { icon: FaFacebookF, href: "https://www.facebook.com/people/Kodetri-Technologies/61585226414937/?rdid=8ilhuCn8v29kFLmT&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1J6snfgjbc%2F", color: "hover:bg-[#1877F2]" },
  ];

  return (
    <footer className="relative bg-[#064268] pt-24 pb-12 overflow-hidden border-t border-white/5">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4DB7FF]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#4DB7FF]/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">

          {/* Brand Column */}
          <div data-aos="fade-up" className="space-y-8">
            <Link href="/" className="inline-block transition-transform duration-300 hover:scale-105">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-extrabold text-white tracking-tighter">
                  KODETRI<span className="text-[#4DB7FF]">.</span>
                </span>
              </div>
            </Link>
            <p className="text-gray-300 leading-relaxed text-sm lg:text-base font-medium">
              Empowering businesses through cutting-edge technology and strategic digital innovation. We turn complex challenges into seamless digital experiences.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all duration-300 ${social.color} hover:border-transparent hover:-translate-y-1 hover:shadow-lg`}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group, groupIdx) => (
            <div key={groupIdx} data-aos="fade-up" data-aos-delay={100 * (groupIdx + 1)} className="space-y-8">
              <h3 className="text-white font-bold text-lg tracking-wide uppercase flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#4DB7FF] rounded-full"></span>
                {group.title}
              </h3>
              <ul className="space-y-4">
                {group.links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="group flex items-center text-gray-400 font-semibold hover:text-white transition-all duration-300 text-sm lg:text-base"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4DB7FF]/40 mr-0 scale-0 group-hover:mr-3 group-hover:scale-100 transition-all duration-300"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div data-aos="fade-up" data-aos-delay="300" className="space-y-8">
            <h3 className="text-white font-bold text-lg tracking-wide uppercase flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#4DB7FF] rounded-full"></span>
              Join Us
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4 group">
                <div className="w-11 h-11 rounded-2xl bg-[#4DB7FF]/10 flex items-center justify-center text-[#4DB7FF] shrink-0 group-hover:bg-[#4DB7FF] group-hover:text-[#064268] transition-all duration-300">
                  <FiMapPin size={20} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm mb-1 uppercase tracking-widest">Office Location</p>
                  <p className="text-gray-400 text-sm font-medium">Indore, Madhya Pradesh 452001, India</p>
                </div>
              </div>

              <a href="mailto:kodetritechnologies@gmail.com" className="flex gap-4 group cursor-pointer">
                <div className="w-11 h-11 rounded-2xl bg-[#4DB7FF]/10 flex items-center justify-center text-[#4DB7FF] shrink-0 group-hover:bg-[#4DB7FF] group-hover:text-[#064268] transition-all duration-300">
                  <FiMail size={20} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm mb-1 uppercase tracking-widest">Email Address</p>
                  <p className="text-gray-400 text-sm font-medium break-all">kodetritechnologies@gmail.com</p>
                </div>
              </a>

              <a href="tel:+918817854361" className="flex gap-4 group cursor-pointer">
                <div className="w-11 h-11 rounded-2xl bg-[#4DB7FF]/10 flex items-center justify-center text-[#4DB7FF] shrink-0 group-hover:bg-[#4DB7FF] group-hover:text-[#064268] transition-all duration-300">
                  <FiPhone size={20} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm mb-1 uppercase tracking-widest">Call Expert</p>
                  <p className="text-gray-400 text-sm font-medium">+91 88178-54361</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Section */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm font-medium tracking-wide text-center md:text-left">
            © {currentYear} <span className="text-white font-bold">Kodetri Technologies</span>. Transforming the Future, One Line of Code at a Time.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/privacy-policy" className="text-gray-500 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">Privacy</Link>
            <Link href="/terms-&-condition" className="text-gray-500 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">Terms</Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#4DB7FF] hover:bg-[#4DB7FF] hover:text-[#064268] transition-all duration-300 group">
              <FiArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
