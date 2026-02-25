"use client";

import { useState } from "react";
import { Menu, Bell, LogOut, User } from "lucide-react";
import { useRouter } from "next/navigation";

const AdminHeader = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    document.cookie =
      "adminToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <header className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden text-gray-700">
          <Menu size={24} />
        </button>

        <h1 className="text-xl font-semibold text-gray-800">Admin Dashboard</h1>
      </div>

      <div className="flex items-center gap-6 relative">
        <div className="relative cursor-pointer">
          <Bell size={22} className="text-gray-600" />
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
            3
          </span>
        </div>

        <div className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white">
              A
            </div>
            <span className="hidden md:block text-gray-700 font-medium">
              Admin
            </span>
          </div>

          {open && (
            <div className="absolute right-0 mt-3 w-40 bg-white shadow-lg rounded-lg border z-50">
              <button
                onClick={() => router.push("/admin/profile")}
                className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-sm"
              >
                <User size={16} />
                Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-sm text-red-500"
              >
                <LogOut size={16} />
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
