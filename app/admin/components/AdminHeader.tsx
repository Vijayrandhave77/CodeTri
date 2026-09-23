"use client";

import { useEffect, useState } from "react";
import { Menu, Bell, LogOut, User, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import BasicProvider from "@/utils/BasicProvider";
import toast from "react-hot-toast";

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

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Logged out successfully");
      router.push("/admin/login");
      setTimeout(() => {
        window.location.reload();
      }, 100);
    } catch (error) {
      console.error("Logout failed:", error);
      // Fallback in case API fails
      document.cookie = "adminToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
      toast.success("Logged out successfully");
      router.push("/admin/login");
    }
  };

  const profileImageUrl = admin?.featured_image;

  return (
    <header className="w-full bg-white border-b border-gray-200 px-8 py-5 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2.5 text-gray-500 hover:text-[#064268] transition-colors focus:outline-none"
        >
          <Menu size={22} />
        </button>
      </div>

      <div className="flex items-center gap-5 sm:gap-8">
        <div className="relative cursor-pointer text-gray-500 hover:text-[#064268] transition-colors">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </div>

        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2.5 cursor-pointer text-gray-700 hover:text-[#064268] transition-colors focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full bg-[#064268] flex items-center justify-center text-white text-sm font-semibold overflow-hidden">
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
                admin?.name ? admin.name.charAt(0).toUpperCase() : "A"
              )}
            </div>
            <div className="hidden md:flex flex-col items-start text-left">
              <span className="text-sm font-semibold leading-tight">
                {admin?.name || "Administrator"}
              </span>
            </div>
            <ChevronDown size={16} className={`text-gray-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
          </button>

          {open && (
            <div className="absolute right-0 mt-4 w-56 bg-white rounded-2xl border border-gray-100 py-2.5 z-50 transform origin-top-right transition-all animate-in fade-in zoom-in duration-200">
              <div className="px-4 py-3 mb-1 border-b border-gray-50">
                <p className="text-sm font-bold text-[#064268] truncate">{admin?.email || "admin@kodetri.com"}</p>
              </div>

              <Link href="/admin/profile">
                <button
                  className="w-full flex items-center gap-3.5 px-4 py-3 hover:bg-[#F0F9FF] text-[13px] font-semibold text-[#064268] transition-all duration-300"
                  onClick={() => setOpen(false)}
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#4DB7FF]">
                    <User size={16} />
                  </div>
                  My Profile
                </button>
              </Link>

              <div className="h-px bg-gray-50 my-1.5 mx-2"></div>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3.5 px-4 py-3 hover:bg-red-50 text-[13px] font-semibold text-red-600 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-400">
                  <LogOut size={16} />
                </div>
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
