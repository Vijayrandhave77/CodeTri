"use client";

import { FiHome, FiUsers, FiBookOpen, FiBriefcase, FiChevronDown, FiChevronUp } from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [blogOpen, setBlogOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  return (
    <aside className="admin-sidebar w-64 bg-primary-color text-white flex flex-col min-h-screen sticky top-0">
      <div className="p-6 text-2xl font-bold border-b border-primary-color/50">
        Codetri Admin
      </div>

      <nav className="flex-1 overflow-y-auto">
        {/* Dashboard */}
        <Link href="/admin/dashboard">
          <div
            className={`flex items-center gap-3 px-6 py-3 cursor-pointer hover:bg-primary-color/80
            ${pathname === "/admin/dashboard" ? "active" : ""}`}
          >
            <FiHome />
            <span>Dashboard</span>
          </div>
        </Link>

        {/* Blogs Dropdown */}
        <div className={`dropdown ${blogOpen ? "open" : ""}`}>
          <div className="dropdown-toggle" onClick={() => setBlogOpen(!blogOpen)}>
            <div className="flex items-center gap-3 px-6 py-3 cursor-pointer hover:bg-primary-color/80">
              <FiBookOpen />
              <span>Blogs</span>
              <span className="ml-auto">{blogOpen ? <FiChevronUp /> : <FiChevronDown />}</span>
            </div>
          </div>
          <div className="dropdown-menu">
            <Link href="/admin/blogs">
              <div className={`px-12 py-2 cursor-pointer hover:bg-primary-color/80 ${pathname === "/admin/blogs" ? "active" : ""}`}>
                View Blogs
              </div>
            </Link>
            <Link href="/admin/blogs/create">
              <div className={`px-12 py-2 cursor-pointer hover:bg-primary-color/80 ${pathname === "/admin/blogs/create" ? "active" : ""}`}>
                Create Blog
              </div>
            </Link>
          </div>
        </div>

        {/* Portfolio Dropdown */}
        <div className={`dropdown ${portfolioOpen ? "open" : ""}`}>
          <div className="dropdown-toggle" onClick={() => setPortfolioOpen(!portfolioOpen)}>
            <div className="flex items-center gap-3 px-6 py-3 cursor-pointer hover:bg-primary-color/80">
              <FiBriefcase />
              <span>Portfolio</span>
              <span className="ml-auto">{portfolioOpen ? <FiChevronUp /> : <FiChevronDown />}</span>
            </div>
          </div>
          <div className="dropdown-menu">
            <Link href="/admin/portfolio">
              <div className={`px-12 py-2 cursor-pointer hover:bg-primary-color/80 ${pathname === "/admin/portfolio" ? "active" : ""}`}>
                View Portfolio
              </div>
            </Link>
            <Link href="/admin/portfolio/create">
              <div className={`px-12 py-2 cursor-pointer hover:bg-primary-color/80 ${pathname === "/admin/portfolio/create" ? "active" : ""}`}>
                Add Portfolio
              </div>
            </Link>
          </div>
        </div>

        {/* Contact */}
        <Link href="/admin/contact">
          <div
            className={`flex items-center gap-3 px-6 py-3 cursor-pointer hover:bg-primary-color/80
            ${pathname === "/admin/contact" ? "active" : ""}`}
          >
            <FiUsers />
            <span>Contact</span>
          </div>
        </Link>
      </nav>

      <div className="p-6 border-t border-primary-color/50 cursor-pointer hover:bg-primary-color/80">
        Logout
      </div>
    </aside>
  );
}
