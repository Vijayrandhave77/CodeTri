"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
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

  const handleEdit = (id: number) => {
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
    <div className="overflow-x-auto">
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-dark-color">Blogs</h2>

        <div className="flex gap-3">
          {selected.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="admin-btn-danger"
            >
              Delete Selected ({selected.length})
            </button>
          )}


          <a
            href="/admin/blogs/create"
            className="admin-btn"
          >
            + Create Blog
          </a>
        </div>
      </div>

      {/* Table */}
      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-primary-color text-white">
          <tr>
            <th className="py-3 px-4 text-left">
              <input
                type="checkbox"
                checked={selected.length === blogs.length}
                onChange={toggleAll}
              />
            </th>
            <th className="py-3 px-6 text-left">Title</th>
            <th className="py-3 px-6 text-left">Date</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {blogs.map((blog: any) => (
            <tr key={blog._id} className="border-b last:border-b-0 hover:bg-gray-50">
              <td className="py-3 px-4">
                <input
                  type="checkbox"
                  checked={selected.includes(blog._id)}
                  onChange={() => toggleOne(blog._id)}
                />
              </td>
              <td className="py-3 px-6">{blog.title}</td>
              <td className="py-3 px-6">
                {new Date(blog.createdAt).toLocaleDateString()}
              </td>
              <td className="py-3 px-6 flex justify-center gap-3">
                <button className="text-blue-600 hover:text-blue-800" onClick={() => handleEdit(blog._id)}>
                  <FiEdit />
                </button>
                <button className="text-red-600 hover:text-red-800" onClick={() => handleDelete(blog._id)}>
                  <FiTrash2 />
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
