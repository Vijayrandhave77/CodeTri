"use client";

import { FiEdit, FiTrash2 } from "react-icons/fi";

const dummyBlogs = [
  { id: 1, title: "My First Blog", date: "2026-02-01" },
  { id: 2, title: "React Tips", date: "2026-02-02" },
  { id: 3, title: "Next.js Admin Panel", date: "2026-02-03" },
];

export default function BlogsPage() {
  return (
    <div className="overflow-x-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-dark-color">Blogs</h2>
        <a
          href="/admin/blogs/create"
          className="bg-primary-color hover:bg-primary-color/80 text-white px-4 py-2 rounded"
        >
          + Create Blog
        </a>
      </div>

      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-primary-color text-white">
          <tr>
            <th className="py-3 px-6 text-left">Title</th>
            <th className="py-3 px-6 text-left">Date</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {dummyBlogs.map((blog) => (
            <tr key={blog.id} className="border-b hover:bg-gray-100">
              <td className="py-3 px-6">{blog.title}</td>
              <td className="py-3 px-6">{blog.date}</td>
              <td className="py-3 px-6 text-center flex justify-center gap-2">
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
