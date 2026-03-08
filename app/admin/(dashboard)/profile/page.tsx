"use client";

import { useEffect, useState } from "react";
import { FiUser } from "react-icons/fi";

export default function AdminProfile() {
  const [admin, setAdmin] = useState<any>(null);
  const [form, setForm] = useState({
    name: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          setAdmin(data);
          setForm({ name: data.name, password: "" });
        }
      } catch (e) {
        console.error("Failed to fetch admin profile");
      }
    };
    fetchAdmin();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Update failed");
        setLoading(false);
        return;
      }

      setMessage("Profile updated successfully");
    } catch (e) {
      setMessage("An error occurred during update");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">My Profile</h2>
        <p className="text-gray-500 mt-1 text-sm">Manage your personal information and security settings.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* LEFT PROFILE CARD */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#064268] to-[#4DB7FF] text-white flex items-center justify-center text-4xl font-bold shadow-md">
            {admin?.name ? admin.name.charAt(0).toUpperCase() : <FiUser />}
          </div>

          <h2 className="mt-6 text-xl font-semibold text-gray-800">
            {admin?.name || "Administrator"}
          </h2>

          <p className="text-gray-500 text-sm mt-1">{admin?.email || "admin@example.com"}</p>

          <span className="mt-4 px-3 py-1 text-xs font-semibold tracking-wider bg-blue-50 text-[#064268] border border-blue-100 rounded-full uppercase">
            {admin?.role || "Super Admin"}
          </span>

          <div className="mt-8 w-full border-t border-gray-100 pt-6 text-sm text-gray-500 space-y-3">
            <div className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg">
              <span className="font-medium text-gray-700">Joined</span>
              <span>
                {admin?.createdAt
                  ? new Date(admin.createdAt).toLocaleDateString()
                  : "N/A"}
              </span>
            </div>
            <div className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg">
              <span className="font-medium text-gray-700">Last Updated</span>
              <span>
                {admin?.updatedAt
                  ? new Date(admin.updatedAt).toLocaleDateString()
                  : "N/A"}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT FORM CARD */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-8 sm:p-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">
            Account Settings
          </h3>

          <form onSubmit={handleUpdate} className="space-y-6 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="admin-input"
                placeholder="Enter your full name"
              />
            </div>

            <div className="pt-4 border-t border-gray-100">
              <h4 className="text-base font-medium text-gray-800 mb-4">Security</h4>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Leave blank to keep current password"
                className="admin-input"
              />
              <p className="mt-2 text-xs text-gray-500">Must be at least 8 characters long.</p>
            </div>

            {message && (
              <div className={`px-4 py-3 rounded-lg text-sm font-medium ${message.includes("success") ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                {message}
              </div>
            )}

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="admin-btn disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Saving Changes..." : "Save Changes"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
