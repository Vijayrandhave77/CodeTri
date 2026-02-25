"use client";
import AdminHeader from "@/app/admin/components/AdminHeader";
import Sidebar from "../components/Sidebar";
import AdminFooter from "../components/AdminFooter";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const toggleSidebar = () => {};
  return (
    <div className="flex min-h-screen bg-light-color admin-layout-container">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <AdminHeader toggleSidebar={toggleSidebar} />
        <main className="p-6 md:p-10">{children}</main>
        <AdminFooter />
      </div>
    </div>
  );
}
