"use client";

import { useState } from "react";
import { FiImage } from "react-icons/fi";

export default function CreateBlogPage() {
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("");

  const [loading, setLoading] = useState(false);
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFeaturedImage(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true)
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("meta_title", metaTitle);
      formData.append("meta_description", metaDescription);
      formData.append("slug", slug);
      formData.append("tags", tags);
      formData.append("category", category);

      if (featuredImage) {
        formData.append("image", featuredImage);
      }
      const res = await fetch('/api/blog', {
        method: "POST",
        body: formData,
      })
      console.log("res", res)
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Something went wrong")
      }
      alert("Blog Created Successfully");
      setTitle("");
      setContent("");
      setMetaTitle("");
      setMetaDescription("");
      setSlug("");
      setTags("");
      setCategory("");
      setFeaturedImage(null);

    } catch (error) {
      console.log("error")
      alert("Error in Creating Blog")
    } finally {
      setLoading(false)
    }
  };
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Create New Blog</h1>
        <p className="text-gray-500 mt-1 text-sm">Write and publish a new article.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Blog Main Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Blog Details</h3>
            <input
              type="text"
              placeholder="Blog Title"
              className="admin-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Content</h3>
            <textarea
              rows={14}
              placeholder="Write your blog content here..."
              className="admin-input font-mono text-sm leading-relaxed"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        {/* RIGHT SIDE (col-4) */}
        <div className="space-y-6">
          {/* Publishers Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-3">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Publish</h3>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="admin-btn w-full flex justify-center py-2.5"
            >
              {loading ? "Publishing..." : "Publish Blog"}
            </button>
            <button
              type="button"
              className="admin-btn-secondary w-full py-2.5"
            >
              Save Draft
            </button>
          </div>

          {/* SEO Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">SEO Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Meta Title</label>
                <input
                  type="text"
                  placeholder="Meta Title"
                  className="admin-input"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Meta Description</label>
                <textarea
                  rows={3}
                  placeholder="Meta Description"
                  className="admin-input"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Slug</label>
                <input
                  type="text"
                  placeholder="e.g. my-awesome-post"
                  className="admin-input font-mono text-sm"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Tags & Category */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Organization</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Category</label>
                <input
                  type="text"
                  placeholder="Category"
                  className="admin-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">Tags</label>
                <input
                  type="text"
                  placeholder="Tags (comma separated)"
                  className="admin-input"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Featured Image</h3>

            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <FiImage className="w-8 h-8 mb-3 text-gray-400" />
                <p className="text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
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
  );
}
