"use client";

import { useEffect, useState } from "react";
import { FiUser, FiCamera, FiTrash2 } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError } from "@/utils/helpers/alertHelper";

export default function AdminProfile() {
  const [admin, setAdmin] = useState<any>(null);
  const [form, setForm] = useState({
    name: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [deleteImage, setDeleteImage] = useState(false);
  const basicProvider = BasicProvider();

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await basicProvider.getMethod("/api/profile");
        const data = res?.data || res;
        if (data && typeof data === 'object' && !data.message) {
          setAdmin(data);
          setForm({ name: data.name, password: "" });
          if (data.featured_image) {
            setImagePreview(data.featured_image);
          }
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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setDeleteImage(false);
    }
  };

  const handleDeleteImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setDeleteImage(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      if (form.password) {
        formData.append("password", form.password);
      }
      if (imageFile) {
        formData.append("featured_image", imageFile);
      }
      if (deleteImage) {
        formData.append("deleteImage", "true");
      }

      const res = await basicProvider.putMethod("/api/profile", formData);

      if (res?.status >= 400 || res?.message === "Update failed") {
        showError("Update failed", res?.message || "Update failed");
        setLoading(false);
        return;
      }

      const updatedData = res?.data || res;
      setAdmin(updatedData);
      setForm({ ...form, password: "" });
      setImageFile(null);
      if (updatedData.featured_image) {
        setImagePreview(updatedData.featured_image);
      }
      setDeleteImage(false);

      showSuccess("Success", "Profile updated successfully");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (e) {
      showError("Error", "An error occurred during update");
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
          <div className="relative group">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#064268] to-[#4DB7FF] text-white flex items-center justify-center text-4xl font-bold shadow-md overflow-hidden">
              {imagePreview ? (
                <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                admin?.name ? admin.name.charAt(0).toUpperCase() : <FiUser />
              )}
            </div>

            {imagePreview ? (
              <button
                onClick={handleDeleteImage}
                type="button"
                className="absolute bottom-0 right-0 bg-red-500 p-2 rounded-full shadow-md border-2 border-white cursor-pointer hover:bg-red-600 transition-all transform hover:scale-110"
                title="Remove Photo"
              >
                <FiTrash2 className="h-4 w-4 text-white" />
              </button>
            ) : (
              <label className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md border-2 border-white cursor-pointer hover:bg-gray-50 transition-all transform hover:scale-110" title="Upload Photo">
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                <FiCamera className="h-4 w-4 text-[#064268]" />
              </label>
            )}
          </div>

          <h2 className="mt-6 text-xl font-semibold text-gray-800">
            {admin?.name || "Administrator"}
          </h2>

          <p className="text-gray-500 text-sm mt-1">{admin?.email || "admin@example.com"}</p>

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
