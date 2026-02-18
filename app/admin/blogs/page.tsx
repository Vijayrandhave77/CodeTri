"use client";

import { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";

const dummyBlogs = [
  { id: 1, title: "My First Blog", date: "2026-02-01" },
  { id: 2, title: "React Tips", date: "2026-02-02" },
  { id: 3, title: "Next.js Admin Panel", date: "2026-02-03" },
];

export default function BlogsPage() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggleAll = () => {
    setSelected(
      selected.length === dummyBlogs.length
        ? []
        : dummyBlogs.map((b) => b.id)
    );
  };

  const toggleOne = (id: number) => {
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
            <button className="admin-btn-danger">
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
                checked={selected.length === dummyBlogs.length}
                onChange={toggleAll}
              />
            </th>
            <th className="py-3 px-6 text-left">Title</th>
            <th className="py-3 px-6 text-left">Date</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {dummyBlogs.map((blog) => (
           <tr key={blog.id} className="border-b last:border-b-0 hover:bg-gray-50">

              <td className="py-3 px-4">
                <input
                  type="checkbox"
                  checked={selected.includes(blog.id)}
                  onChange={() => toggleOne(blog.id)}
                />
              </td>
              <td className="py-3 px-6">{blog.title}</td>
              <td className="py-3 px-6">{blog.date}</td>
              <td className="py-3 px-6 flex justify-center gap-3">
                <button className="text-blue-600 hover:text-blue-800">
                  <FiEdit />
                </button>
                <button className="text-red-600 hover:text-red-800">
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
