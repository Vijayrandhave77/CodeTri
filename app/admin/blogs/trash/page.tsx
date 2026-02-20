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
    const res = await fetch("/api/blog?trash=true");
    const data = await res.json();
    setBlogs(data.data);
  };

  fetchTrashed();
}, []);

 const handleBulkRestore = async () => {
  if (selected.length === 0) return;

  const confirmAction = confirm("Restore selected blogs?");
  if (!confirmAction) return;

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
};

const handleBulkPermanentDelete = async () => {
  if (selected.length === 0) return;

  const confirmAction = confirm(
    "This action cannot be undone. Continue?"
  );
  if (!confirmAction) return;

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
};
const handleRestore = async (id: string) => {
 await fetch("/api/blog/trash", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    ids: [id],
    action: "restore",
  }),
});


  setBlogs((prev) => prev.filter((blog) => blog._id !== id));
};
const handlePermanentDelete = async (id: string) => {
  const confirmDelete = confirm(
    "This action cannot be undone. Continue?"
  );
  if (!confirmDelete) return;

  await fetch("/api/blog/trash", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    ids: [id],
    action: "permanent",
  }),
});


  setBlogs((prev) => prev.filter((blog) => blog._id !== id));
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
           <button
  onClick={handleBulkRestore}
  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2"
>
  <FiRefreshCw /> Restore
</button>

<button
  onClick={handleBulkPermanentDelete}
  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center gap-2"
>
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
                checked={selected.length === blogs.length}
                onChange={toggleAll}
              />
            </th>
            <th className="py-3 px-6 text-left">Title</th>
            <th className="py-3 px-6 text-left">Deleted Date</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {blogs.map((blog) => (
            <tr key={blog._id} className="border-b last:border-b-0 hover:bg-gray-100">
              <td className="py-3 px-4 text-center">
                <input
                  type="checkbox"
                  checked={selected.includes(blog._id)}
                  onChange={() => toggleOne(blog._id)}
                />
              </td>

              <td className="py-3 px-6">{blog.title}</td>
              <td className="py-3 px-6">{blog.deletedAt ? new Date(blog.deletedAt).toLocaleDateString() : "N/A"}</td>

              <td className="py-3 px-6 text-center flex justify-center gap-3">
                <button
                  title="Restore"
                  className="text-green-600 hover:text-green-800"
                  onClick={() => handleRestore(blog._id)}
                >
                  <FiRefreshCw />
                </button>

<button onClick={() => handlePermanentDelete(blog._id)} className="text-red-600 hover:text-red-800">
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
