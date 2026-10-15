"use client";
import { useState } from "react";
import AdminHeader from "@/app/admin/components/AdminHeader";
import Sidebar from "../components/Sidebar";
import AdminFooter from "../components/AdminFooter";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-light-color relative overflow-hidden">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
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
