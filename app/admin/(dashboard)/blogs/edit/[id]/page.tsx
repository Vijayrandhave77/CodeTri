"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FiImage } from "react-icons/fi";
import { showSuccess, showError } from "@/utils/helpers/alertHelper";
import BasicProvider from "@/utils/BasicProvider";
import JoditTextEditor from "@/components/Admin/JoditEditor";

export default function EditBlogPage() {
  const { id } = useParams();
  const router = useRouter();

  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  const [removeImageFlag, setRemoveImageFlag] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("");

  const [publishDate, setPublishDate] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [type, setType] = useState("");

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const basicProvider = BasicProvider();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await basicProvider.getMethod(`/api/blog/${id}`);

        if (!res) {
          console.error("Fetch failed");
          return;
        }

        const blog = res.data || res;

        setTitle(blog.title || "");
        setContent(blog.content || "");
        setMetaTitle(blog.meta_title || "");
        setMetaDescription(blog.meta_description || "");
        setSlug(blog.slug || "");
        setTags(blog.tags || "");
        setCategory(blog.category || "");
        setPublishDate(blog.publishDate || "");
        setIsFeatured(blog.isFeatured || false);
        setType(blog.type || "");
        setExistingImage(blog.featured_image || null);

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
      if (publishDate) formData.append("publishDate", publishDate);
      formData.append("isFeatured", isFeatured.toString());
      if (type) formData.append("type", type);

      if (featuredImage) {
        formData.append("image", featuredImage);
      }
      if (removeImageFlag && !featuredImage) {
        formData.append("removeImage", "true");
      }

      const res = await basicProvider.putMethod(`/api/blog/${id}`, formData);

      if (res?.status !== 200) {
        showError("Update failed", res?.message || res?.error || "Update failed");
        return;
      }

      showSuccess("Updated", res?.message || "Blog Updated Successfully");

    } catch (error) {
      console.error("Update error:", error);
      showError("Error", "Error updating blog");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#064268]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Edit Blog</h1>
        <p className="text-gray-500 mt-1 text-sm">Update your existing article.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Main Details of Blog
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Blog Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Blog Title"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content <span className="text-red-500">*</span>
                </label>
                <div className="border border-gray-200 rounded bg-white">
                  <JoditTextEditor
                    initialValues={content}
                    setInitialValues={(value) => setContent(value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              SEO Settings
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
                <input
                  type="text"
                  placeholder="Meta Title"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                <textarea
                  rows={2}
                  placeholder="Meta Description"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Publish
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Publish Date</label>
                <input
                  type="date"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-600"
                  value={publishDate}
                  onChange={(e) => setPublishDate(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featuredBlogEdit"
                  className="rounded border-gray-300 text-cyan-500 focus:ring-cyan-500"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                />
                <label htmlFor="featuredBlogEdit" className="text-sm text-gray-700">Featured Blog</label>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Type</label>
                <select
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-600"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="">Select Type</option>
                  <option value="blog">Blog</option>
                  <option value="news">News</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-[#00c5cc] hover:bg-[#00b0b6] text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                >
                  {loading ? "Updating..." : "Submit"}
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/admin/blogs')}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Slug
            </div>
            <div className="p-4">
              <input
                type="text"
                placeholder="Slug"
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-600"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Category & Tags
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Category</label>
                <input
                  type="text"
                  placeholder="Category"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-600"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  placeholder="Tags"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-600"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Featured Image
            </div>
            <div className="p-4">
              <label className="flex items-center gap-2 w-full border border-gray-200 rounded px-3 py-2 cursor-pointer bg-white hover:bg-gray-50 text-sm text-gray-600">
                <FiImage className="text-gray-500" />
                <span className="flex-1 truncate">{featuredImage ? featuredImage.name : "Choose a File..."}</span>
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

              {!featuredImage && existingImage && (
                <div className="mt-4 relative rounded overflow-hidden border border-gray-200">
                  <img
                    src={existingImage}
                    alt="Existing"
                    className="w-full h-40 object-cover opacity-75"
                  />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <div className="bg-gray-800/70 text-white text-xs px-2 py-1 rounded shadow-sm">
                      Current Image
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setExistingImage(null);
                        setRemoveImageFlag(true);
                      }}
                      className="bg-red-500 text-white text-xs px-2 py-1 rounded shadow-sm hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
