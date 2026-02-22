"use client";

import { useEffect, useState } from "react";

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
      const res = await fetch("/api/profile");
      const data = await res.json();
      setAdmin(data);
      setForm({ name: data.name, password: "" });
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
    setLoading(false);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
        {/* LEFT PROFILE CARD */}
        <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold shadow-lg">
            {admin?.name?.charAt(0).toUpperCase()}
          </div>

          <h2 className="mt-6 text-xl font-semibold text-gray-800">
            {admin?.name}
          </h2>

          <p className="text-gray-500 text-sm mt-1">{admin?.email}</p>

          <span className="mt-4 px-4 py-1 text-xs font-medium bg-blue-100 text-blue-600 rounded-full">
            {admin?.role || "Admin"}
          </span>

          <div className="mt-8 w-full border-t pt-6 text-sm text-gray-500 space-y-2">
            <p>
              <span className="font-medium text-gray-700">
                Account Created:
              </span>{" "}
              {admin?.createdAt
                ? new Date(admin.createdAt).toLocaleDateString()
                : "-"}
            </p>
            <p>
              <span className="font-medium text-gray-700">Last Updated:</span>{" "}
              {admin?.updatedAt
                ? new Date(admin.updatedAt).toLocaleDateString()
                : "-"}
            </p>
          </div>
        </div>

        {/* RIGHT FORM CARD */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-10">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">
            Update Profile
          </h3>

          <form onSubmit={handleUpdate} className="space-y-6 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">
                New Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Leave blank if not changing"
                className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
              />
            </div>

            {message && (
              <div className="px-4 py-3 rounded-xl text-sm bg-green-100 text-green-600">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition shadow-md disabled:opacity-70"
            >
              {loading ? "Updating..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
