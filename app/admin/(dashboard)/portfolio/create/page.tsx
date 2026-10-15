"use client";

import { FiLink, FiImage, FiFileText, FiSave, FiX } from "react-icons/fi";
import { useState } from "react";
import { useRouter } from "next/navigation";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError } from "@/utils/helpers/alertHelper";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const portfolioNavOptions = [
  { label: "All Portfolios", href: "/admin/portfolio" },
  { label: "Add Portfolio", href: "/admin/portfolio/create" },
  { label: "Trashed Portfolios", href: "/admin/portfolio/trash" },
];
export default function CreatePortfolioPage() {
  const router = useRouter();
  const basicProvider = BasicProvider();
  const [loading, setLoading] = useState(false);
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    projectUrl: "",
    shortDescription: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFeaturedImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("projectUrl", formData.projectUrl);
      data.append("shortDescription", formData.shortDescription);
      if (featuredImage) {
        data.append("image", featuredImage);
      }

      const res = await basicProvider.postMethod("/api/portfolio", data);

      if (res?.status === 201 || res?.status === 200) {
        showSuccess("Success", res?.message || "Portfolio item created successfully");
        if (res.data?._id) {
          router.push(`/admin/portfolio/edit/${res.data._id}`);
        } else {
          router.push("/admin/portfolio");
        }
      } else {
        showError("Error", res?.message || "Failed to create portfolio item");
      }
    } catch (error) {
      console.error(error);
      showError("Error", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <PageHeaderNav options={portfolioNavOptions} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Details */}
          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Main Details of Portfolio
            </div>
            <div className="p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Modern E-commerce Platform"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* URL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  name="projectUrl"
                  value={formData.projectUrl}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Short Description
                </label>
                <textarea
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  placeholder="Brief overview of the project..."
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 min-h-[100px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          {/* Publish Action */}
          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Publish
            </div>
            <div className="p-4 space-y-4">
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-[#00c5cc] hover:bg-[#00b0b6] text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                >
                  {loading ? "Publishing..." : "Submit"}
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/admin/portfolio")}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Featured Image
            </div>
            <div className="p-4">
              <label className="flex items-center gap-2 w-full border border-gray-200 rounded px-3 py-2 cursor-pointer bg-white hover:bg-gray-50 text-sm text-gray-600">
                <FiImage className="text-gray-500" />
                <span className="flex-1 truncate">
                  {featuredImage ? featuredImage.name : "Choose a File..."}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {featuredImage && (
                <div className="mt-4 relative rounded overflow-hidden border border-gray-200">
                  <img
                    src={URL.createObjectURL(featuredImage)}
                    alt="Preview"
                    className="w-full h-40 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFeaturedImage(null)}
                    className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded shadow-sm hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
