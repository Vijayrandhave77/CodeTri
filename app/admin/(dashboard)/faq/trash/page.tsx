"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FiRefreshCw, FiTrash2, FiSearch, FiRotateCcw } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import AdminPagination from "@/components/Admin/Pagination";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const faqNavOptions = [
    { label: "All FAQs", href: "/admin/faq" },
    { label: "Create FAQ", href: "/admin/faq/create" },
    { label: "Trashed FAQs", href: "/admin/faq/trash" },
];
type FAQ = {
    _id: string;
    title: string;
    slug: string;
    type: string;
    deletedAt: string;
};

function FaqTrashPageContent() {
    const [faqs, setFaqs] = useState<FAQ[]>([]);
    const [selected, setSelected] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [paginationData, setPaginationData] = useState<any>(null);
    const basicProvider: any = BasicProvider();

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
            const res = await basicProvider.getMethod(`/api/faq/trash?page=${page}&search=${debouncedSearch}`);
            const data = res?.data;
            if (data?.data) {
                setFaqs(data.data);
                setPaginationData(data);
            } else if (Array.isArray(data)) {
                setFaqs(data);
                setPaginationData(null);
            } else {
                setFaqs([]);
                setPaginationData(null);
            }
        } catch (error) {
            console.error("Error fetching trashed FAQs:", error);
        }
    };

    const handleAction = async (action: "restore" | "permanent") => {
        if (selected.length === 0) return;

        const msg = action === "restore" ? "Restore" : "Permanently Delete";
        const confirm = await confirmAction(`${msg}?`, `Are you sure you want to ${msg.toLowerCase()} ${selected.length} FAQs?`, "Yes, proceed");
        if (!confirm) return;

        try {
            const res = await basicProvider.patchMethod("/api/faq/trash", { ids: selected, action });

            if (res?.status !== 200) {
                showError("Action failed", res?.message || "Action failed");
                return;
            }

            setFaqs((prev) => prev.filter((item) => !selected.includes(item._id)));
            setSelected([]);
            showSuccess("Success", `Action successfully completed`);
        } catch (error) {
            console.error(error);
            showError("Error", "Something went wrong.");
        }
    };

    const handleRestore = async (id: string) => {
        try {
            const res = await basicProvider.patchMethod("/api/faq/trash", {
                ids: [id],
                action: "restore",
            });
            if (res?.status === 200) {
                setFaqs((prev) => prev.filter((item) => item._id !== id));
                showSuccess("Success", res?.message || "FAQ restored successfully");
            } else {
                showError("Error", "Restore failed");
            }
        } catch (e) {
            showError("Error", "Error restoring FAQ");
        }
    };

    const handlePermanentDelete = async (id: string) => {
        const confirm = await confirmAction("Delete permanently?", "This action cannot be undone. Continue?", "Yes, delete");
        if (!confirm) return;

        try {
            const res = await basicProvider.patchMethod("/api/faq/trash", {
                ids: [id],
                action: "permanent",
            });
            if (res?.status === 200) {
                setFaqs((prev) => prev.filter((item) => item._id !== id));
                showSuccess("Success", res?.message || "FAQ deleted permanently");
            } else {
                showError("Error", "Delete failed");
            }
        } catch (e) {
            showError("Error", "Error deleting FAQ");
        }
    };

    const toggleAll = () => {
        setSelected(selected.length === faqs.length ? [] : faqs.map((f) => f._id));
    };

    const toggleOne = (id: string) => {
        setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="mb-2">
                    <PageHeaderNav options={faqNavOptions} />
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

                    {selected.length > 0 && (
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => handleAction("restore")}
                                className="admin-btn flex items-center gap-2 bg-green-600 hover:bg-green-700 focus:ring-green-500 border-green-600"
                            >
                                <FiRefreshCw size={16} />
                                <span>Restore Selected ({selected.length})</span>
                            </button>
                            <button
                                onClick={() => handleAction("permanent")}
                                className="admin-btn-danger flex items-center gap-2"
                            >
                                <FiTrash2 size={16} />
                                <span>Delete Permanently</span>
                            </button>
                        </div>
                    )}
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
                                            checked={selected.length === faqs.length && faqs.length > 0}
                                            onChange={toggleAll}
                                        />
                                    </div>
                                </th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Title</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Slug</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Type</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Deleted Date</th>
                                <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="bg-white divide-y divide-gray-100">
                            {faqs.map((faq: FAQ) => (
                                <tr key={faq._id} className="hover:bg-gray-50/50 transition-colors group border-l-4 border-l-red-500/0 hover:border-l-red-500">
                                    <td className="px-5 py-4 text-center whitespace-nowrap">
                                        <div className="flex items-center justify-center">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                                                checked={selected.includes(faq._id)}
                                                onChange={() => toggleOne(faq._id)}
                                            />
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-4 max-w-[150px] sm:max-w-[250px] md:max-w-[300px]">
                                            <span className="text-sm font-semibold text-gray-700 truncate opacity-80" title={faq.title}>{faq.title || "No Title"}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="max-w-[100px] sm:max-w-[150px] md:max-w-[200px]">
                                            <span className="text-sm text-gray-500 truncate block" title={faq.slug}>{faq.slug}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">{faq.type}</td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {faq.deletedAt ? new Date(faq.deletedAt).toLocaleDateString() : "N/A"}
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                title="Restore"
                                                onClick={() => handleRestore(faq._id)}
                                                className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                                            >
                                                <FiRefreshCw size={16} />
                                            </button>
                                            <button
                                                title="Delete Permanently"
                                                onClick={() => handlePermanentDelete(faq._id)}
                                                className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                                            >
                                                <FiTrash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {faqs.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-5 py-8 text-center text-gray-500 text-sm">
                                        Trash is empty.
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

export default function FaqTrashPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading trash...</div>}>
            <FaqTrashPageContent />
        </Suspense>
    );
}
