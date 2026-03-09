"use client";

import { useEffect, useState } from "react";
import { Menu, Bell, LogOut, User } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import BasicProvider from "@/utils/BasicProvider";

const AdminHeader = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const [open, setOpen] = useState(false);
  const [admin, setAdmin] = useState<any>(null);
  const router = useRouter();
  const basicProvider = BasicProvider();

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await basicProvider.getMethod("/api/profile");
        // Handle both wrapped and unwrapped response
        const data = res?.data || res;
        if (data && typeof data === 'object' && !data.message) {
          setAdmin(data);
        }
      } catch (e) {
        console.error("Failed to fetch admin info in header");
      }
    };
    fetchAdmin();
  }, []);

  const handleLogout = () => {
    document.cookie = "adminToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    router.push("/admin/login");
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  const profileImageUrl = admin?.featured_image;

  return (
    <header className="w-full bg-white shadow-sm border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>

        <h1 className="text-xl font-semibold text-[#064268] hidden sm:block">Admin Panel</h1>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="relative cursor-pointer p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </div>

        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 cursor-pointer p-1 pr-3 rounded-full hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all focus:outline-none focus:ring-2 focus:ring-[#4DB7FF] focus:ring-offset-1"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#064268] to-[#4DB7FF] flex items-center justify-center text-white text-sm font-medium shadow-sm overflow-hidden border border-gray-100">
              {profileImageUrl ? (
                <img
                  src={profileImageUrl}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback if image fails to load
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              ) : (
                admin?.name ? admin.name.charAt(0).toUpperCase() : "AD"
              )}
            </div>
            <div className="hidden md:flex flex-col items-start">
              <span className="text-sm font-semibold text-gray-700 leading-none">
                {admin?.name || "Administrator"}
              </span>
            </div>
          </button>

          {open && (
            <div className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-xl border border-gray-100 py-2 z-50 transform origin-top-right transition-all">
              <Link href="/admin/profile">
                <button
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-sm text-gray-700 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <User size={16} className="text-gray-400" />
                  My Profile
                </button>
              </Link>

              <div className="h-px bg-gray-100 my-1"></div>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 text-sm text-red-600 transition-colors"
              >
                <LogOut size={16} className="text-red-400" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
