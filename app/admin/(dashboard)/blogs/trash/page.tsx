"use client";

import { useEffect, useState } from "react";
import { FiRefreshCw, FiTrash2 } from "react-icons/fi";

type Blog = {
  _id: string;
  title: string;
  deletedAt: string;
};

export default function TrashBlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  const toggleAll = () => {
    setSelected(
      selected.length === blogs.length
        ? []
        : blogs.map((b) => b._id)
    );
  };

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  useEffect(() => {
    const fetchTrashed = async () => {
      try {
        const res = await fetch("/api/blog?trash=true");
        if (res.ok) {
          const data = await res.json();
          setBlogs(data.data);
        }
      } catch (e) {
        console.error("Failed to fetch trashed blogs");
      }
    };
    fetchTrashed();
  }, []);

  const handleBulkRestore = async () => {
    if (selected.length === 0) return;

    const confirmAction = confirm("Restore selected blogs?");
    if (!confirmAction) return;

    try {
      const res = await fetch("/api/blog/trash", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ids: selected,
          action: "restore",
        }),
      });

      if (!res.ok) {
        alert("Restore failed");
        return;
      }

      // remove restored blogs from trash UI
      setBlogs((prev) =>
        prev.filter((blog) => !selected.includes(blog._id))
      );
      setSelected([]);
    } catch (e) {
      alert("An error occurred during restore");
    }
  };

  const handleBulkPermanentDelete = async () => {
    if (selected.length === 0) return;

    const confirmAction = confirm(
      "This action cannot be undone. Continue?"
    );
    if (!confirmAction) return;

    try {
      const res = await fetch("/api/blog/trash", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ids: selected,
          action: "permanent",
        }),
      });

      if (!res.ok) {
        alert("Delete failed");
        return;
      }

      setBlogs((prev) =>
        prev.filter((blog) => !selected.includes(blog._id))
      );
      setSelected([]);
    } catch (e) {
      alert("An error occurred while deleting");
    }
  };

  const handleRestore = async (id: string) => {
    try {
      const res = await fetch("/api/blog/trash", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ids: [id],
          action: "restore",
        }),
      });
      if (res.ok) {
        setBlogs((prev) => prev.filter((blog) => blog._id !== id));
      } else {
        alert("Restore failed");
      }
    } catch (e) {
      alert("Error restoring blog");
    }
  };

  const handlePermanentDelete = async (id: string) => {
    const confirmDelete = confirm(
      "This action cannot be undone. Continue?"
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch("/api/blog/trash", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ids: [id],
          action: "permanent",
        }),
      });
      if (res.ok) {
        setBlogs((prev) => prev.filter((blog) => blog._id !== id));
      } else {
        alert("Delete failed");
      }
    } catch (e) {
      alert("Error deleting blog");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Trashed Blogs</h2>
          <p className="text-gray-500 mt-1 text-sm">Manage deleted articles. Items here can be restored or permanently removed.</p>
        </div>

        {selected.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleBulkRestore}
              className="admin-btn flex items-center gap-2 bg-green-600 hover:bg-green-700 focus:ring-green-500 border-green-600"
            >
              <FiRefreshCw size={16} />
              <span>Restore Selected ({selected.length})</span>
            </button>

            <button
              onClick={handleBulkPermanentDelete}
              className="admin-btn-danger flex items-center gap-2"
            >
              <FiTrash2 size={16} />
              <span>Delete Permanently</span>
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="admin-table-container">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="admin-th w-12 text-center">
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
                <th className="admin-th">Deleted Date</th>
                <th className="admin-th text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {blogs.map((blog) => (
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
                    {blog.deletedAt ? new Date(blog.deletedAt).toLocaleDateString() : "N/A"}
                  </td>

                  <td className="admin-td">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        title="Restore"
                        className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                        onClick={() => handleRestore(blog._id)}
                      >
                        <FiRefreshCw size={16} />
                      </button>

                      <button
                        title="Delete Permanently"
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        onClick={() => handlePermanentDelete(blog._id)}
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
                    No trashed blogs found.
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
