"use client";
import { useState, useEffect } from "react";
import AdminHeader from "@/app/admin/components/AdminHeader";
import Sidebar from "../components/Sidebar";
import AdminFooter from "../components/AdminFooter";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isClient, setIsClient] = useState(false);

  // By default sidebar is always open unless explicitly closed by the user
  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem("admin_sidebar_open");
    if (saved !== null) {
      setIsSidebarOpen(saved === "true");
    } else {
      setIsSidebarOpen(true);
    }
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => {
      const next = !prev;
      localStorage.setItem("admin_sidebar_open", String(next));
      return next;
    });
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    localStorage.setItem("admin_sidebar_open", "false");
  };

  return (
    <div className="flex h-screen bg-white relative overflow-hidden">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden  transition-opacity"
          onClick={closeSidebar}
        />
      )}

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AdminHeader toggleSidebar={toggleSidebar} />
        <main className="p-4 md:p-6 lg:p-10 flex-1 overflow-y-auto overflow-x-hidden admin-scrollbar">
          {children}
        </main>
        <AdminFooter />
      </div>
    </div>
  );
}
