"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
type Blog = {
  _id: string;
  title: string;
  content: string;
  meta_title?: string;
  meta_description?: string;
  slug?: string;
  tags?: string;
  category?: string;
  image?: string;
  createdAt: string;
};

export default function BlogsPage() {
  const [selected, setSelected] = useState<string[]>([]);

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const router = useRouter();
  useEffect(() => {
    const getallblog = async () => {
      try {
        const res = await fetch("/api/blog");
        const data = await res.json();
        console.log("API data:", data);
        setBlogs(data.data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
    getallblog(); // ✅ CALL IT
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm("Are you sure you want to delete this blog?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/blog/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      // ✅ Remove blog instantly from UI
      setBlogs((prevBlogs) =>
        prevBlogs.filter((blog) => blog._id !== id)
      );

      alert("Blog deleted successfully");

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };



  // console.log("blogs", blogs)

  const handleEdit = (id: string) => {
    router.push(`/admin/blogs/edit/${id}`);
  }
  const handleBulkDelete = async () => {
    if (selected.length === 0) return;

    const confirmDelete = confirm(
      `Delete ${selected.length} selected blogs?`
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch("/api/blog/bulk-delete", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ids: selected,
          action: "delete", // soft delete
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Bulk delete failed");
        return;
      }

      // ✅ Instantly remove from UI
      setBlogs((prev) =>
        prev.filter((blog) => !selected.includes(blog._id))
      );

      setSelected([]);

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const toggleAll = () => {
    setSelected(
      selected.length === blogs.length
        ? []
        : blogs.map((b) => b._id)
    );
  };


  const toggleOne = (id: string) => {

    setSelected(
      selected.includes(id)
        ? selected.filter((i) => i !== id)
        : [...selected, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Blogs Management</h2>
          <p className="text-gray-500 mt-1 text-sm">Manage your published articles and drafts.</p>
        </div>

        <div className="flex items-center gap-3">
          {selected.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="admin-btn-danger flex items-center gap-2"
            >
              <FiTrash2 size={16} />
              <span>Delete Selected ({selected.length})</span>
            </button>
          )}


          <a
            href="/admin/blogs/create"
            className="admin-btn flex items-center gap-2"
          >
            <FiPlus size={16} />
            <span>Create Blog</span>
          </a>
        </div>
      </div>

      {/* Table */}
      <div className="admin-table-container">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="admin-th w-12">
                  <div className="flex items-center justify-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                      checked={selected.length === blogs.length && blogs.length > 0}
                      onChange={toggleAll}
                    />
                  </div>
                </th>
                <th className="admin-th">Title</th>
                <th className="admin-th">Date</th>
                <th className="admin-th text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {blogs.map((blog: any) => (
                <tr key={blog._id} className="admin-tr">
                  <td className="admin-td text-center">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        checked={selected.includes(blog._id)}
                        onChange={() => toggleOne(blog._id)}
                      />
                    </div>
                  </td>
                  <td className="admin-td font-medium text-gray-900">{blog.title}</td>
                  <td className="admin-td text-gray-500">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                  <td className="admin-td">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        onClick={() => handleEdit(blog._id)}
                        title="Edit Blog"
                      >
                        <FiEdit size={16} />
                      </button>
                      <button
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        onClick={() => handleDelete(blog._id)}
                        title="Delete Blog"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {blogs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No blogs found. Create one to get started!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
