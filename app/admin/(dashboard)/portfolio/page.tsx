"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiEdit, FiTrash2, FiPlus, FiImage, FiSearch } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import AdminPagination from "@/components/Admin/Pagination";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";
import { useRouter } from "next/navigation";
import { Suspense } from "react";

const portfolioNavOptions = [
  { label: "All Portfolios", href: "/admin/portfolio" },
  { label: "Add Portfolio", href: "/admin/portfolio/create" },
  { label: "Trashed Portfolios", href: "/admin/portfolio/trash" },
];
type PortfolioItem = {
  _id: string;
  name: string;
  shortDescription?: string;
  projectUrl?: string;
  featured_image?: string;
  createdAt: string;
};

function PortfolioPageContent() {
  const [selected, setSelected] = useState<string[]>([]);
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paginationData, setPaginationData] = useState<any>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1";
  const basicProvider: any = BasicProvider();

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response: any = await basicProvider.getMethod(`/api/portfolio?page=${page}&search=${debouncedSearch}`);
        const doc = response?.data;
        if (doc?.data) {
          setPortfolios(doc.data);
          setPaginationData(doc);
        } else if (doc?.docs) {
          setPortfolios(doc.docs);
          setPaginationData(doc);
        } else if (Array.isArray(doc)) {
          setPortfolios(doc);
          setPaginationData(null);
        } else {
          setPortfolios([]);
          setPaginationData(null);
        }
      } catch (error) {
        console.error("Error fetching portfolio:", error);
      }
    };
    fetchPortfolio();
  }, [page, debouncedSearch]);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selected.length === portfolios.length) {
      setSelected([]);
    } else {
      setSelected(portfolios.map((item) => item._id));
    }
  };

  const handleDelete = async (id: string) => {
    const confirm = await confirmAction("Delete?", "Are you sure you want to delete this portfolio item?", "Yes, delete");
    if (!confirm) return;

    try {
      const res = await basicProvider.deleteMethod(`/api/portfolio/${id}`);

      if (res?.status !== 200) {
        showError("Error", res?.message || "Delete failed");
        return;
      }
      setPortfolios((prev) => prev.filter((p) => p._id !== id));
      showSuccess("Success", "Portfolio item deleted successfully");
    } catch (error) {
      showError("Error", "Something went wrong.");
    }
  };

  const handleBulkDelete = async () => {
    if (selected.length === 0) return;
    const confirm = await confirmAction("Delete Selected?", `Delete ${selected.length} items?`, "Yes, delete");
    if (!confirm) return;

    try {
      // Call the trash endpoint with PUT to soft-delete
      const res = await basicProvider.putMethod("/api/portfolio/trash", { ids: selected });

      if (res?.status === 200) {
        setPortfolios((prev) => prev.filter((p) => !selected.includes(p._id)));
        setSelected([]);
        showSuccess("Success", "Selected items deleted");
      } else {
        showError("Error", res?.message || "Bulk delete not supported or failed.");
      }
    } catch (error) {
      showError("Error", "Something went wrong.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="mb-2">
          <PageHeaderNav options={portfolioNavOptions} />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search Portfolio"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-3">
            {selected.length > 0 && (
              <button onClick={handleBulkDelete} className="admin-btn-danger flex items-center gap-2">
                <FiTrash2 size={16} />
                <span>Delete Selected ({selected.length})</span>
              </button>
            )}

            <a href="/admin/portfolio/create" className="admin-btn flex items-center gap-2">
              <FiPlus size={16} />
              <span>Add Portfolio</span>
            </a>
          </div>
        </div>
      </div>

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
                      checked={selected.length === portfolios.length && portfolios.length > 0}
                      onChange={toggleAll}
                    />
                  </div>
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Image</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Name</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Date</th>
                <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {portfolios.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-5 py-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        checked={selected.includes(item._id)}
                        onChange={() => toggleSelect(item._id)}
                      />
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      {item.featured_image ? (
                        <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden border border-gray-100 bg-gray-50">
                          <img src={item.featured_image} alt="portfolio" className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 flex-shrink-0 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400">
                          <FiImage size={18} />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{item.name}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "N/A"}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => router.push(`/admin/portfolio/edit/${item._id}`)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Edit Portfolio"
                      >
                        <FiEdit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete Portfolio"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {portfolios.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-gray-500 text-sm">
                    No portfolio items found. Create one to get started!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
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

export default function PortfolioPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading portfolio...</div>}>
      <PortfolioPageContent />
    </Suspense>
  );
}
