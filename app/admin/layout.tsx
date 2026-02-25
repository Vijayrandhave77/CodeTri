"use client";

import Sidebar from "./components/Sidebar";
import Header from "@/components/Header";
import AdminHeader from "./components/AdminHeader";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/admin/login" || pathname === "/admin/register";

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-light-color admin-layout-container">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <AdminHeader />
        <main className="p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
