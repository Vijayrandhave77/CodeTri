"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiUser, FiLogOut, FiSettings } from "react-icons/fi";
import Link from "next/link";

export default function AdminHeader() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const toggleDropdown = () => setIsOpen(!isOpen);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        document.cookie = "adminToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
        router.push("/admin/login");
        router.refresh();
    };

    return (
        <header className="admin-header h-16 bg-white border-b border-gray-200 flex items-center justify-end px-8 sticky top-0 z-40">
            <div className="relative" ref={dropdownRef}>
                {/* Profile Image / Icon */}
                <div
                    onClick={toggleDropdown}
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer ${isOpen
                            ? "bg-primary-color text-white border-primary-color"
                            : "bg-primary-color/10 text-primary-color border-primary-color/20 hover:bg-primary-color/20"
                        }`}
                >
                    <FiUser size={20} />
                </div>

                {/* Dropdown Menu */}
                {isOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in zoom-in duration-200">
                        <div className="px-4 py-3 border-b border-gray-50 mb-1">
                            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Admin Account</p>
                            <p className="text-sm font-semibold text-gray-700 truncate">Administrator</p>
                        </div>

                        <Link
                            href="/admin/dashboard"
                            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary-color transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            <FiSettings size={16} />
                            Profile
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors mt-1 border-t border-gray-50 pt-2"
                        >
                            <FiLogOut size={16} />
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
}
