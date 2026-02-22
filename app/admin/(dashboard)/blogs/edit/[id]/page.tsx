"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditBlogPage() {
  const { id } = useParams();
  const router = useRouter();

  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("");

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

    useEffect(() => {
    const fetchBlog = async () => {
        try {
        const res = await fetch(`/api/blog/${id}`);

        if (!res.ok) {
            console.error("Fetch failed");
            return;
        }

        const result = await res.json();
        console.log("Result:", result);

        const blog = result.data || result; // 👈 works for both cases

        setTitle(blog.title || "");
        setContent(blog.content || "");
        setMetaTitle(blog.meta_title || "");
        setMetaDescription(blog.meta_description || "");
        setSlug(blog.slug || "");
        setTags(blog.tags || "");
        setCategory(blog.category || "");
        setExistingImage(blog.image || null);

        } catch (error) {
        console.error(error);
        }
        setPageLoading(false);
    };

    if (id) fetchBlog();
    }, [id]);


  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFeaturedImage(e.target.files[0]);
    }
  };

  // 🔥 UPDATE BLOG
  const handleSubmit = async () => {
    try {
      setLoading(true);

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

      const res = await fetch(`/api/blog/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          meta_title: metaTitle,
          meta_description: metaDescription,
          slug,
          tags,
          category,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Update failed");
        return;
      }

      alert("Blog Updated Successfully");
      router.push("/admin/blogs");

    } catch (error) {
      console.error("Update error:", error);
      alert("Error updating blog");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return <p className="p-6">Loading blog...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-dark-color mb-6">
        Edit Blog
      </h1>

      <div className="grid grid-cols-12 gap-6">
        {/* LEFT SIDE */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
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

          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="admin-btn w-40"
            >
              {loading ? "Updating..." : "Update Blog"}
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* SEO */}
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
                placeholder="Slug"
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

            {/* Show new selected image */}
            {featuredImage && (
              <img
                src={URL.createObjectURL(featuredImage)}
                alt="Preview"
                className="mt-4 rounded-lg shadow-md h-48 w-full object-cover"
              />
            )}

            {/* Show existing image */}
            {!featuredImage && existingImage && (
              <img
                src={existingImage}
                alt="Existing"
                className="mt-4 rounded-lg shadow-md h-48 w-full object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
