"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FiRotateCcw, FiTrash2, FiRefreshCw, FiSearch } from "react-icons/fi";
import Link from "next/link";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import BasicProvider from "@/utils/BasicProvider";
import AdminPagination from "@/components/Admin/Pagination";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const portfolioNavOptions = [
  { label: "All Portfolios", href: "/admin/portfolio" },
  { label: "Add Portfolio", href: "/admin/portfolio/create" },
  { label: "Trashed Portfolios", href: "/admin/portfolio/trash" },
];
type PortfolioItem = {
  _id: string;
  name: string;
  deletedAt: string;
};

function PortfolioTrashPageContent() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paginationData, setPaginationData] = useState<any>(null);
  const basicProvider = BasicProvider();

  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1";

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchTrash();
  }, [page, debouncedSearch]);

  const fetchTrash = async () => {
    try {
      const res = await basicProvider.getMethod(`/api/portfolio/trash?page=${page}&search=${debouncedSearch}`);
      const data = res?.data || res;
      if (Array.isArray(data)) {
        setItems(data);
        setPaginationData(null);
      } else if (data?.data) {
        setItems(data.data);
        setPaginationData(data);
      } else {
        setItems([]);
        setPaginationData(null);
      }
    } catch (error) {
      console.error("Error fetching trashed portfolio:", error);
    }
  };

  const toggleAll = () => {
    setSelected(
      selected.length === items.length
        ? []
        : items.map((p: PortfolioItem) => p._id)
    );
  };

  const toggleOne = (id: string) => {
    setSelected((prev: string[]) =>
      prev.includes(id) ? prev.filter((i: string) => i !== id) : [...prev, id]
    );
  };

  const handleAction = async (action: "restore" | "permanent") => {
    if (selected.length === 0) return;

    const msg = action === "restore" ? "Restore" : "Delete Permanently";
    const confirm = await confirmAction(`${msg}?`, `Are you sure you want to ${msg.toLowerCase()} ${selected.length} items?`, "Yes, proceed");
    if (!confirm) return;

    try {
      const res = await basicProvider.patchMethod("/api/portfolio/trash", { ids: selected, action });

      if (res?.status === 200) {
        showSuccess("Success", `Items ${action === "restore" ? "restored" : "deleted"} successfully`);
        setItems((prev: PortfolioItem[]) => prev.filter((item: PortfolioItem) => !selected.includes(item._id)));
        setSelected([]);
      } else {
        showError("Error", res?.message || "Action failed");
      }
    } catch (error) {
      console.error(error);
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
              placeholder="Search Trash"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            {selected.length > 0 && (
              <div className="flex gap-2">
                <button
                  onClick={() => handleAction("restore")}
                  className="admin-btn flex items-center gap-2 bg-green-600 hover:bg-green-700 focus:ring-green-500 border-green-600 py-1.5 px-3"
                >
                  <FiRefreshCw size={14} /> Restore
                </button>
                <button
                  onClick={() => handleAction("permanent")}
                  className="admin-btn-danger flex items-center gap-2 py-1.5 px-3"
                >
                  <FiTrash2 size={14} /> Delete
                </button>
              </div>
            )}
            <Link
              href="/admin/portfolio"
              className="text-sm font-medium text-blue-600 hover:text-blue-800 underline transition-colors"
            >
              Back to Portfolio
            </Link>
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
                      checked={selected.length === items.length && items.length > 0}
                      onChange={toggleAll}
                    />
                  </div>
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Title</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Deleted At</th>
                <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {items.map((item: PortfolioItem) => (
                <tr key={item._id} className="hover:bg-red-50/50 transition-colors group border-l-4 border-l-red-500">
                  <td className="px-5 py-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        checked={selected.includes(item._id)}
                        onChange={() => toggleOne(item._id)}
                      />
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium line-through opacity-70">{item.name}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-red-500 font-medium">
                    {item.deletedAt ? new Date(item.deletedAt).toLocaleDateString() : "N/A"}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        title="Restore"
                        onClick={async () => {
                          setSelected([item._id]);
                          await handleAction("restore");
                        }}
                        className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                      >
                        <FiRotateCcw size={16} />
                      </button>
                      <button
                        title="Delete Permanently"
                        onClick={async () => {
                          setSelected([item._id]);
                          await handleAction("permanent");
                        }}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-gray-500 text-sm">
                    No items in trash.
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

export default function PortfolioTrashPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading trash...</div>}>
      <PortfolioTrashPageContent />
    </Suspense>
  );
}
