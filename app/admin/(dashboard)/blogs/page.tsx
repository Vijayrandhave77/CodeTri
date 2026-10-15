"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { FiEdit, FiTrash2, FiPlus, FiSearch, FiImage } from "react-icons/fi";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import BasicProvider from "@/utils/BasicProvider";
import AdminPagination from "@/components/Admin/Pagination";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const blogNavOptions = [
  { label: "All Blogs", href: "/admin/blogs" },
  { label: "Create Blog", href: "/admin/blogs/create" },
  { label: "Trashed Blogs", href: "/admin/blogs/trash" },
];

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
  featured_image?: string;
  createdAt: string;
};

function BlogsPageContent() {
  const [selected, setSelected] = useState<string[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paginationData, setPaginationData] = useState<any>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1";
  const basicProvider = BasicProvider();

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await basicProvider.getMethod(`/api/blog?page=${page}&search=${debouncedSearch}`);
        if (res?.data?.data) {
          setBlogs(res.data.data);
          setPaginationData(res.data);
        } else {
          setBlogs([]);
          setPaginationData(null);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
    fetchBlogs();
  }, [page, debouncedSearch]);

  const handleDelete = async (id: string) => {
    const confirmDelete = await confirmAction("Delete Blog?", "Are you sure you want to delete this blog?", "Yes, delete");
    if (!confirmDelete) return;

    try {
      const res = await basicProvider.deleteMethod(`/api/blog/${id}`);

      if (res?.status !== 200) {
        showError("Error", res?.message || "Delete failed");
        return;
      }

      setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog._id !== id));
      showSuccess("Success", res?.message || "Blog deleted successfully");
    } catch (error) {
      console.error(error);
      showError("Error", "Something went wrong.");
    }
  };

  const handleEdit = (id: string) => {
    router.push(`/admin/blogs/edit/${id}`);
  };

  const handleBulkDelete = async () => {
    if (selected.length === 0) return;

    const confirmDelete = await confirmAction("Delete multiples?", `Delete ${selected.length} selected blogs?`, "Yes, delete them");
    if (!confirmDelete) return;

    try {
      const res = await basicProvider.putMethod("/api/blog/bulk-delete", {
        ids: selected,
        action: "delete", // soft delete
      });

      if (res?.status !== 200) {
        showError("Error", res?.message || "Bulk delete failed");
        return;
      }

      setBlogs((prev) => prev.filter((blog) => !selected.includes(blog._id)));
      setSelected([]);
      showSuccess("Success", res?.message || "Selected blogs deleted.");
    } catch (error) {
      console.error(error);
      showError("Error", "Something went wrong.");
    }
  };

  const toggleAll = () => {
    setSelected(selected.length === blogs.length && blogs.length > 0 ? [] : blogs.map((b) => b._id));
  };

  const toggleOne = (id: string) => {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  };

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <PageHeaderNav options={blogNavOptions} />
      </div>

      {/* Filters and Actions Bar */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search Blogs"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 w-full xl:w-auto mt-2 xl:mt-0 justify-end">
          {selected.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm font-medium hover:bg-red-100 flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <FiTrash2 size={16} /> Delete ({selected.length})
            </button>
          )}

          <a href="/admin/blogs/create" className="px-5 py-2 bg-[#8bc751] hover:bg-[#7ab541] focus:ring-2 focus:ring-[#8bc751]/50 text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap shadow-sm">
            Create Blog
          </a>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[#fcfdfd]">
              <tr>
                <th className="px-5 py-4 w-12 text-center border-b border-gray-200">
                  <div className="flex items-center justify-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                      checked={selected.length === blogs.length && blogs.length > 0}
                      onChange={toggleAll}
                    />
                  </div>
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Blog Title</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Category</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Tags</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Submission Date</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Status</th>
                <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {blogs.map((blog: any) => (
                <tr key={blog._id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-5 py-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        checked={selected.includes(blog._id)}
                        onChange={() => toggleOne(blog._id)}
                      />
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4 max-w-[150px] sm:max-w-[250px] md:max-w-[300px]">
                      {blog.featured_image || blog.image ? (
                        <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden border border-gray-100 bg-gray-50">
                          <img src={blog.featured_image || blog.image} alt="Cover" className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 flex-shrink-0 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400">
                          <FiImage size={18} />
                        </div>
                      )}
                      <span className="text-sm font-semibold text-gray-700 truncate" title={blog.title}>{blog.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                    {blog.category || "-"}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex gap-1 flex-wrap max-w-[150px]">
                      {blog.tags ? blog.tags.slice(0, 2).map((t: string, i: number) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs px-2">{t}</span>
                      )) : "-"}
                      {blog.tags && blog.tags.length > 2 && <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs px-2">+{blog.tags.length - 2}</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="text-xs font-semibold text-green-600">Active</span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-center">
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
                  <td colSpan={7} className="px-5 py-8 text-center text-gray-500 text-sm">
                    No blogs found matching the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer / Pagination */}
      {paginationData && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
          <div className="text-sm text-gray-500 font-medium ml-2">
            Page {paginationData.page} of {paginationData.totalPages}
          </div>
          <div className="mb-0">
            <AdminPagination data={paginationData} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function BlogsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading blogs...</div>}>
      <BlogsPageContent />
    </Suspense>
  );
}


