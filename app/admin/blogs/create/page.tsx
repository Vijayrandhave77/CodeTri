"use client";

import { useState } from "react";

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
    <div className="max-w-7xl mx-auto p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-dark-color mb-6">
        Create New Blog
      </h1>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Blog Main Info */}
          <div className="admin-card p-6">
            <h3 className="font-semibold mb-4">Blog Details</h3>
            <input
              type="text"
              placeholder="Blog Title"
              className="input-field mb-4"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Content */}
          <div className="admin-card p-6">
            <h3 className="font-semibold mb-4">Content</h3>
            <textarea
              rows={14}
              placeholder="Write your blog content here..."
              className="input-field"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          {/* Publish Action */}
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="admin-btn w-40"
            >
              {loading ? "Publishing..." : "Publish Blog"}
            </button>

          </div>
        </div>
        {/* LEFT SIDE (col-4) */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* SEO Card */}
          <div className="admin-card p-5">
            <h3 className="font-semibold mb-4">SEO Settings</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Meta Title"
                className="input-field"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
              />

              <textarea
                rows={3}
                placeholder="Meta Description"
                className="input-field"
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
              />

              <input
                type="text"
                placeholder="Slug (optional)"
                className="input-field"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />

            </div>
          </div>

          {/* Tags & Category */}
          <div className="admin-card p-5">
            <h3 className="font-semibold mb-4">Tags & Category</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Tags (comma separated)"
                className="input-field"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />

              <input
                type="text"
                placeholder="Category"
                className="input-field"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />

            </div>
          </div>

          {/* Featured Image */}
          <div className="admin-card p-5">
            <h3 className="font-semibold mb-4">Featured Image</h3>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="input-field"
            />

            {featuredImage && (
              <img
                src={URL.createObjectURL(featuredImage)}
                alt="Preview"
                className="mt-4 rounded-lg shadow-md h-48 w-full object-cover"
              />
            )}
          </div>
        </div>

        {/* RIGHT SIDE (col-8) */}

      </div>
    </div>
  );
}
