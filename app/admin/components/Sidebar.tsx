"use client";

import {
  FiHome,
  FiUsers,
  FiBookOpen,
  FiBriefcase,
  FiChevronDown,
  FiChevronUp,
  FiFileText,
  FiPlus,
  FiTrash2,
  FiHelpCircle,
  FiStar
} from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const pathname = usePathname();

  // Open menus based on current path on initial load
  const [blogOpen, setBlogOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [testimonialsOpen, setTestimonialsOpen] = useState(false);

  useEffect(() => {
    if (pathname.includes('/admin/blogs')) setBlogOpen(true);
    if (pathname.includes('/admin/portfolio')) setPortfolioOpen(true);
    if (pathname.includes('/admin/contact')) setContactOpen(true);
    if (pathname.includes('/admin/faq')) setFaqOpen(true);
    if (pathname.includes('/admin/testimonials')) setTestimonialsOpen(true);
  }, [pathname]);

  // Helper function for primary menu item classes
  const getMenuItemClasses = (isActive: boolean, isOpen: boolean) => {
    return `flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 select-none ${isActive
      ? "bg-white/10 text-white font-medium shadow-sm"
      : isOpen
        ? "bg-white/5 text-white"
        : "text-blue-100 hover:bg-white/10 hover:text-white"
      }`;
  };

  // Helper function for submenu wrapper classes
  const getSubmenuWrapperClasses = (isOpen: boolean) => {
    return `mt-1 flex flex-col gap-1 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
      }`;
  };

  // Helper function for submenu item classes
  const getSubmenuItemClasses = (isActive: boolean, isDanger: boolean = false) => {
    return `flex items-center gap-2 pl-11 pr-4 py-2 text-sm rounded-lg transition-colors ${isActive
      ? "bg-white/10 text-white font-medium"
      : isDanger
        ? "text-red-300 hover:bg-white/5 hover:text-red-200"
        : "text-blue-200 hover:bg-white/5 hover:text-white"
      }`;
  };


  return (
    <aside className="w-64 bg-[#064268] text-white flex flex-col h-screen sticky top-0 shadow-xl z-50 shrink-0">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-white/10 shrink-0">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4DB7FF] to-blue-600 flex items-center justify-center shadow-inner">
            <span className="text-white font-bold text-lg leading-none">K</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            KODETRI
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 admin-scrollbar">
        {/* Dashboard */}
        <div className="mb-2">
          <p className="px-4 text-xs font-semibold text-blue-300/70 uppercase tracking-wider mb-2">Overview</p>
          <Link href="/admin/dashboard" className="block">
            <div className={getMenuItemClasses(pathname === "/admin/dashboard", false)}>
              <FiHome size={18} className={pathname === "/admin/dashboard" ? "text-[#4DB7FF]" : "text-blue-300"} />
              <span>Dashboard</span>
            </div>
          </Link>
        </div>

        <div className="mb-2 pt-4">
          <p className="px-4 text-xs font-semibold text-blue-300/70 uppercase tracking-wider mb-2">Management</p>

          {/* Blogs */}
          <div className="mb-1">
            <div onClick={() => setBlogOpen(!blogOpen)} className={getMenuItemClasses(false, blogOpen)}>
              <FiBookOpen size={18} className={blogOpen ? "text-[#4DB7FF]" : "text-blue-300"} />
              <span>Blogs</span>
              <span className="ml-auto transition-transform duration-200">
                {blogOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
              </span>
            </div>

            <div className={getSubmenuWrapperClasses(blogOpen)}>
              <Link href="/admin/blogs" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/blogs")}>
                  <FiFileText size={14} />
                  View All
                </div>
              </Link>
              <Link href="/admin/blogs/create" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/blogs/create")}>
                  <FiPlus size={14} />
                  Create Blog
                </div>
              </Link>
              <Link href="/admin/blogs/trash" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/blogs/trash", true)}>
                  <FiTrash2 size={14} />
                  Trash
                </div>
              </Link>
            </div>
          </div>

          {/* Portfolio */}
          <div className="mb-1">
            <div onClick={() => setPortfolioOpen(!portfolioOpen)} className={getMenuItemClasses(false, portfolioOpen)}>
              <FiBriefcase size={18} className={portfolioOpen ? "text-[#4DB7FF]" : "text-blue-300"} />
              <span>Portfolio</span>
              <span className="ml-auto transition-transform duration-200">
                {portfolioOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
              </span>
            </div>

            <div className={getSubmenuWrapperClasses(portfolioOpen)}>
              <Link href="/admin/portfolio" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/portfolio")}>
                  <FiFileText size={14} />
                  View All
                </div>
              </Link>
              <Link href="/admin/portfolio/create" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/portfolio/create")}>
                  <FiPlus size={14} />
                  Add Portfolio
                </div>
              </Link>
              <Link href="/admin/portfolio/trash" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/portfolio/trash", true)}>
                  <FiTrash2 size={14} />
                  Trash
                </div>
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="mb-1">
            <div onClick={() => setContactOpen(!contactOpen)} className={getMenuItemClasses(false, contactOpen)}>
              <FiUsers size={18} className={contactOpen ? "text-[#4DB7FF]" : "text-blue-300"} />
              <span>Contact</span>
              <span className="ml-auto transition-transform duration-200">
                {contactOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
              </span>
            </div>

            <div className={getSubmenuWrapperClasses(contactOpen)}>
              <Link href="/admin/contact" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/contact")}>
                  <FiFileText size={14} />
                  Inquiries
                </div>
              </Link>
              <Link href="/admin/contact/trash" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/contact/trash", true)}>
                  <FiTrash2 size={14} />
                  Trash
                </div>
              </Link>
            </div>
          </div>

          {/* FAQ */}
          <div className="mb-1">
            <div onClick={() => setFaqOpen(!faqOpen)} className={getMenuItemClasses(false, faqOpen)}>
              <FiHelpCircle size={18} className={faqOpen ? "text-[#4DB7FF]" : "text-blue-300"} />
              <span>FAQ</span>
              <span className="ml-auto transition-transform duration-200">
                {faqOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
              </span>
            </div>

            <div className={getSubmenuWrapperClasses(faqOpen)}>
              <Link href="/admin/faq" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/faq")}>
                  <FiFileText size={14} />
                  View All
                </div>
              </Link>
              <Link href="/admin/faq/create" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/faq/create")}>
                  <FiPlus size={14} />
                  Add FAQ
                </div>
              </Link>
              <Link href="/admin/faq/trash" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/faq/trash", true)}>
                  <FiTrash2 size={14} />
                  Trash
                </div>
              </Link>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mb-1">
            <div onClick={() => setTestimonialsOpen(!testimonialsOpen)} className={getMenuItemClasses(false, testimonialsOpen)}>
              <FiStar size={18} className={testimonialsOpen ? "text-[#4DB7FF]" : "text-blue-300"} />
              <span>Testimonials</span>
              <span className="ml-auto transition-transform duration-200">
                {testimonialsOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
              </span>
            </div>

            <div className={getSubmenuWrapperClasses(testimonialsOpen)}>
              <Link href="/admin/testimonials" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/testimonials")}>
                  <FiFileText size={14} />
                  View All
                </div>
              </Link>
              <Link href="/admin/testimonials/create" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/testimonials/create")}>
                  <FiPlus size={14} />
                  Add New
                </div>
              </Link>
              <Link href="/admin/testimonials/trash" className="block">
                <div className={getSubmenuItemClasses(pathname === "/admin/testimonials/trash", true)}>
                  <FiTrash2 size={14} />
                  Trash
                </div>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </aside>
  );
}
