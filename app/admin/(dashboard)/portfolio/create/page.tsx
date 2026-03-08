"use client";

import { FiLink, FiImage, FiFileText } from "react-icons/fi";
import { useState } from "react";

export default function CreatePortfolioPage() {
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFeaturedImage(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Add Portfolio Item</h1>
        <p className="text-gray-500 mt-1 text-sm">Showcase a new project or case study.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <form className="space-y-6">

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <FiFileText className="text-gray-400" /> Project Title
            </label>
            <input
              type="text"
              placeholder="e.g. Modern E-commerce Platform"
              className="admin-input"
            />
          </div>

          {/* URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <FiLink className="text-gray-400" /> Project URL
            </label>
            <input
              type="url"
              placeholder="https://example.com"
              className="admin-input font-mono text-sm"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <FiImage className="text-gray-400" /> Featured Image
            </label>
            <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                <FiImage className="w-10 h-10 mb-3 text-gray-400" />
                <p className="text-sm text-gray-600 mb-1"><span className="font-semibold text-[#064268]">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-gray-500">SVG, PNG, JPG or WEBP (MAX. 800x400px)</p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {featuredImage && (
              <div className="mt-4 relative rounded-lg overflow-hidden border border-gray-200">
                <img
                  src={URL.createObjectURL(featuredImage)}
                  alt="Preview"
                  className="w-full h-48 object-cover"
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

          <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
            <button
              type="button"
              className="admin-btn-secondary px-6"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-btn px-8"
            >
              Save Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
