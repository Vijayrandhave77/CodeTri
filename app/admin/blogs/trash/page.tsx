"use client";

import { useState } from "react";
import { FiRefreshCw, FiTrash2 } from "react-icons/fi";

const trashedBlogs = [
  { id: 1, title: "Old React Blog", date: "2026-01-15" },
  { id: 2, title: "Unused Draft", date: "2026-01-10" },
  { id: 3, title: "Deleted Next.js Post", date: "2026-01-05" },
];

export default function TrashBlogsPage() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggleAll = () => {
    if (selected.length === trashedBlogs.length) {
      setSelected([]);
    } else {
      setSelected(trashedBlogs.map((b) => b.id));
    }
  };

  const toggleOne = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="overflow-x-auto">
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-dark-color">
          Trashed Blogs
        </h2>

        {selected.length > 0 && (
          <div className="flex gap-3">
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2">
              <FiRefreshCw /> Restore
            </button>

            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center gap-2">
              <FiTrash2 /> Delete Permanently
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-primary-color text-white">
          <tr>
            <th className="py-3 px-4 text-center w-12">
              <input
                type="checkbox"
                checked={selected.length === trashedBlogs.length}
                onChange={toggleAll}
              />
            </th>
            <th className="py-3 px-6 text-left">Title</th>
            <th className="py-3 px-6 text-left">Deleted Date</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {trashedBlogs.map((blog) => (
            <tr key={blog.id} className="border-b last:border-b-0 hover:bg-gray-100">
              <td className="py-3 px-4 text-center">
                <input
                  type="checkbox"
                  checked={selected.includes(blog.id)}
                  onChange={() => toggleOne(blog.id)}
                />
              </td>

              <td className="py-3 px-6">{blog.title}</td>
              <td className="py-3 px-6">{blog.date}</td>

              <td className="py-3 px-6 text-center flex justify-center gap-3">
                <button
                  title="Restore"
                  className="text-green-600 hover:text-green-800"
                >
                  <FiRefreshCw />
                </button>

                <button
                  title="Delete Permanently"
                  className="text-red-600 hover:text-red-800"
                >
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
