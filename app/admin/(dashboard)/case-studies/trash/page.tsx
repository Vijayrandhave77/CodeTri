"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiRefreshCcw, FiTrash2, FiSearch } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import AdminPagination from "@/components/Admin/Pagination";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";
import { Suspense } from "react";

const caseStudiesNavOptions = [
  { label: "All Case Studies", href: "/admin/case-studies" },
  { label: "Add Case Study", href: "/admin/case-studies/create" },
  { label: "Trashed Case Studies", href: "/admin/case-studies/trash" },
];

type CaseStudyItem = {
  _id: string;
  name: string;
  deletedAt: string;
};

function TrashedCaseStudiesContent() {
  const [selected, setSelected] = useState<string[]>([]);
  const [items, setItems] = useState<CaseStudyItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paginationData, setPaginationData] = useState<any>(null);

  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1";
  const basicProvider = BasicProvider();

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchData = async () => {
    try {
      const response: any = await basicProvider.getMethod(`/api/case-studies/trash?page=${page}&search=${debouncedSearch}`);
      const doc = response?.data;
      if (doc?.data) {
        setItems(doc.data);
        setPaginationData(doc);
      } else if (doc?.docs) {
        setItems(doc.docs);
        setPaginationData(doc);
      } else if (Array.isArray(doc)) {
        setItems(doc);
        setPaginationData(null);
      } else {
        setItems([]);
        setPaginationData(null);
      }
    } catch (error) {
      console.error("Error fetching trashed case studies:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, debouncedSearch]);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selected.length === items.length) {
      setSelected([]);
    } else {
      setSelected(items.map((item) => item._id));
    }
  };

  const handleAction = async (action: "restore" | "permanent") => {
    if (selected.length === 0) return;
    
    const actionText = action === "restore" ? "Restore" : "Permanently Delete";
    const confirm = await confirmAction(`${actionText} Selected?`, `Are you sure you want to ${actionText.toLowerCase()} ${selected.length} items?`, `Yes, ${actionText}`);
    
    if (!confirm) return;

    try {
      const res = await basicProvider.patchMethod("/api/case-studies/trash", { ids: selected, action });

      if (res?.status === 200) {
        setItems((prev) => prev.filter((p) => !selected.includes(p._id)));
        setSelected([]);
        showSuccess("Success", `Selected items ${action === "restore" ? "restored" : "permanently deleted"}`);
      } else {
        showError("Error", res?.message || "Action failed.");
      }
    } catch (error) {
      showError("Error", "Something went wrong.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="mb-2">
          <PageHeaderNav options={caseStudiesNavOptions} />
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
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-3">
            {selected.length > 0 && (
              <>
                <button onClick={() => handleAction("restore")} className="admin-btn flex items-center gap-2 bg-green-600 hover:bg-green-700">
                  <FiRefreshCcw size={16} />
                  <span>Restore ({selected.length})</span>
                </button>
                <button onClick={() => handleAction("permanent")} className="admin-btn-danger flex items-center gap-2">
                  <FiTrash2 size={16} />
                  <span>Delete Permanently ({selected.length})</span>
                </button>
              </>
            )}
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
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Name</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Deleted Date</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {items.map((item) => (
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
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{item.name}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.deletedAt ? new Date(item.deletedAt).toLocaleDateString() : "N/A"}
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-5 py-8 text-center text-gray-500 text-sm">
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

export default function TrashedCaseStudies() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading trash...</div>}>
      <TrashedCaseStudiesContent />
    </Suspense>
  );
}
