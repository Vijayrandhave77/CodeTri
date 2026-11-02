"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaXTwitter, FaPinterestP } from "react-icons/fa6";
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
        { label: "Hire Us / Partner", href: "/partner" },
        { label: "Web Development in Indore", href: "/website-development-company-in-indore" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Case Studies", href: "/case-studies" },
        { label: "Blog Insights", href: "/blog" },
        { label: "Help & FAQs", href: "/faqs" },
        { label: "WordPress Solutions", href: "/word-press" },
        { label: "Dynamic Websites", href: "/dynamic-website" },
      ],
    },
  ];

  const socialLinks = [
    { icon: FaLinkedinIn, href: "https://www.linkedin.com/company/kodetritechnologies", label: "LinkedIn", color: "hover:bg-[#0077B5]" },
    { icon: FaInstagram, href: "https://www.instagram.com/kodetritechnologies", label: "Instagram", color: "hover:bg-[#E4405F]" },
    { icon: FaXTwitter, href: "https://x.com/kodetri", label: "X (Twitter)", color: "hover:bg-black" },
    { icon: FaPinterestP, href: "https://pin.it/7lldrFcTb", label: "Pinterest", color: "hover:bg-[#E60023]" },
    { icon: FaFacebookF, href: "https://www.facebook.com/people/Kodetri-Technologies/61585226414937/?rdid=8ilhuCn8v29kFLmT&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1J6snfgjbc%2F", label: "Facebook", color: "hover:bg-[#1877F2]" },
  ];

  return (
    <footer
      style={{ backgroundColor: "#064268" }}
      className="relative bg-[#064268] pt-12 pb-7 overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-8">

          {/* Brand Column */}
          <div data-aos="fade-up" className="space-y-4">
            <Link href="/" className="inline-block transition-transform duration-300 hover:scale-105">
              <div className="bg-white px-3.5 py-2.5 rounded-xl shadow-md border border-white/20 inline-flex items-center justify-center">
                <Image
                  src="/sublogo.webp"
                  alt="Kodetri Logo"
                  width={130}
                  height={70}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-gray-300 leading-relaxed text-sm font-medium">
              Innovation in Every Line of Code
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all duration-300 ${social.color} hover:border-transparent hover:-translate-y-0.5 hover:shadow-lg`}
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group, groupIdx) => (
            <div key={groupIdx} data-aos="fade-up" data-aos-delay={100 * (groupIdx + 1)} className="space-y-4">
              <h3 className="text-white font-bold text-base tracking-wide uppercase flex items-center gap-2.5">
                <span className="w-5 h-[2px] bg-[#4DB7FF] rounded-full"></span>
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href={link.href}
                      className="group flex items-center text-gray-400 font-medium hover:text-white transition-all duration-300 text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4DB7FF]/40 mr-0 scale-0 group-hover:mr-2 group-hover:scale-100 transition-all duration-300"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div data-aos="fade-up" data-aos-delay="300" className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase flex items-center gap-2.5">
              <span className="w-5 h-[2px] bg-[#4DB7FF] rounded-full"></span>
              Join Us
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3 group items-center">
                <div className="w-9 h-9 rounded-xl bg-[#4DB7FF]/10 flex items-center justify-center text-[#4DB7FF] shrink-0 group-hover:bg-[#4DB7FF] group-hover:text-[#064268] transition-all duration-300">
                  <FiMapPin size={17} />
                </div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-wider">Office Location</p>
                  <p className="text-gray-400 text-xs font-medium">Indore, Madhya Pradesh 452001, India</p>
                </div>
              </div>

              <a href="mailto:kodetritechnologies@gmail.com" className="flex gap-3 group cursor-pointer items-center">
                <div className="w-9 h-9 rounded-xl bg-[#4DB7FF]/10 flex items-center justify-center text-[#4DB7FF] shrink-0 group-hover:bg-[#4DB7FF] group-hover:text-[#064268] transition-all duration-300">
                  <FiMail size={17} />
                </div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-wider">Email Address</p>
                  <p className="text-gray-400 text-xs font-medium break-all">kodetritechnologies@gmail.com</p>
                </div>
              </a>

              <a href="tel:+918817854361" className="flex gap-3 group cursor-pointer items-center">
                <div className="w-9 h-9 rounded-xl bg-[#4DB7FF]/10 flex items-center justify-center text-[#4DB7FF] shrink-0 group-hover:bg-[#4DB7FF] group-hover:text-[#064268] transition-all duration-300">
                  <FiPhone size={17} />
                </div>
                <div>
                  <p className="text-white font-bold text-xs uppercase tracking-wider">Call Expert</p>
                  <p className="text-gray-400 text-xs font-medium">+91 88178-54361</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Section */}
        <div className="pt-5 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs font-medium tracking-wide text-center md:text-left">
            © {currentYear} <span className="text-white font-bold">Kodetri Technologies</span>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacy-policy" className="text-gray-400 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">Privacy Policy</Link>
            <Link href="/terms-&-condition" className="text-gray-400 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">Terms of Service</Link>
            <Link href="/refund-&-return-policy" className="text-gray-400 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">Refund Policy</Link>
            <Link href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#4DB7FF] hover:bg-[#4DB7FF] hover:text-[#064268] transition-all duration-300 group" aria-label="Back to top">
              <FiArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
