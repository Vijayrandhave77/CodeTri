"use client";

import {
  FiHome,
  FiUsers,
  FiBookOpen,
  FiBriefcase,
  FiChevronDown,
  FiChevronUp,
  FiTrash2,
  FiLogOut,
} from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [blogOpen, setBlogOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const handleLogout = () => {
    document.cookie = "adminToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="admin-sidebar w-64 bg-primary-color text-white flex flex-col min-h-screen sticky top-0">
      <div className="p-6 text-2xl font-bold border-b border-primary-color/50">
        Codetri Admin
      </div>

      <nav className="flex-1 overflow-y-auto">
        {/* Dashboard */}
        <Link href="/admin/dashboard">
          <div className={`menu-item ${pathname === "/admin/dashboard" ? "active" : ""}`}>
            <FiHome />
            <span>Dashboard</span>
          </div>
        </Link>

        {/* Blogs */}
        <div className={`dropdown ${blogOpen ? "open" : ""}`}>
          <div onClick={() => setBlogOpen(!blogOpen)} className="menu-item">
            <FiBookOpen />
            <span>Blogs</span>
            <span className="ml-auto">
              {blogOpen ? <FiChevronUp /> : <FiChevronDown />}
            </span>
          </div>

          <div className="dropdown-menu">
            <Link href="/admin/blogs">
              <div className={`submenu ${pathname === "/admin/blogs" ? "active" : ""}`}>
                View Blogs
              </div>
            </Link>

            <Link href="/admin/blogs/create">
              <div className={`submenu ${pathname === "/admin/blogs/create" ? "active" : ""}`}>
                Create Blog
              </div>
            </Link>

            <Link href="/admin/blogs/trash">
              <div className={`submenu trash ${pathname === "/admin/blogs/trash" ? "active" : ""}`}>
                Trash Blogs
              </div>
            </Link>
          </div>
        </div>

        {/* Portfolio */}
        <div className={`dropdown ${portfolioOpen ? "open" : ""}`}>
          <div onClick={() => setPortfolioOpen(!portfolioOpen)} className="menu-item">
            <FiBriefcase />
            <span>Portfolio</span>
            <span className="ml-auto">
              {portfolioOpen ? <FiChevronUp /> : <FiChevronDown />}
            </span>
          </div>

          <div className="dropdown-menu">
            <Link href="/admin/portfolio">
              <div className={`submenu ${pathname === "/admin/portfolio" ? "active" : ""}`}>
                View Portfolio
              </div>
            </Link>

            <Link href="/admin/portfolio/create">
              <div className={`submenu ${pathname === "/admin/portfolio/create" ? "active" : ""}`}>
                Add Portfolio
              </div>
            </Link>

            <Link href="/admin/portfolio/trash">
              <div className={`submenu trash ${pathname === "/admin/portfolio/trash" ? "active" : ""}`}>
                Trash Portfolio
              </div>
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div className={`dropdown ${contactOpen ? "open" : ""}`}>
          <div onClick={() => setContactOpen(!contactOpen)} className="menu-item">
            <FiUsers />
            <span>Contact</span>
            <span className="ml-auto">
              {contactOpen ? <FiChevronUp /> : <FiChevronDown />}
            </span>
          </div>

          <div className="dropdown-menu">
            <Link href="/admin/contact">
              <div className={`submenu ${pathname === "/admin/contact" ? "active" : ""}`}>
                View Contact
              </div>
            </Link>

            <Link href="/admin/contact/trash">
              <div className={`submenu trash ${pathname === "/admin/contact/trash" ? "active" : ""}`}>
                Trash Contact
              </div>
            </Link>
          </div>
        </div>
      </nav>

      <div
        onClick={handleLogout}
        className="p-6 border-t border-primary-color/50 cursor-pointer hover:bg-primary-color/80 flex items-center gap-3"
      >
        <FiLogOut size={20} />
        <span>Logout</span>
      </div>
    </aside>
  );
}
