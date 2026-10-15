"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEdit, FiTrash2, FiPlus, FiSearch } from "react-icons/fi";
import { useSearchParams } from "next/navigation";
import BasicProvider from "@/utils/BasicProvider";
import AdminPagination from "@/components/Admin/Pagination";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

import { Suspense } from "react";

const faqNavOptions = [
    { label: "All FAQs", href: "/admin/faq" },
    { label: "Create FAQ", href: "/admin/faq/create" },
    { label: "Trashed FAQs", href: "/admin/faq/trash" },
];

function FaqPageContent() {
    const [selected, setSelected] = useState<string[]>([]);
    const [faqs, setFaqs] = useState<any>([]);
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
        const getAllFaqs = async () => {
            try {
                const response = await basicProvider.getMethod(`/api/faq?page=${page}&search=${debouncedSearch}`);
                const doc = response?.data;
                if (doc?.data && Array.isArray(doc.data)) {
                    setFaqs(doc.data);
                    setPaginationData(doc);
                } else if (doc?.docs) {
                    setFaqs(doc.docs);
                    setPaginationData(doc);
                } else if (Array.isArray(doc)) {
                    setFaqs(doc);
                    setPaginationData(null);
                } else {
                    setFaqs([]);
                    setPaginationData(null);
                }
            } catch (error) {
                console.error("Error fetching FAQs:", error);
            }
        };
        getAllFaqs();
    }, [page, debouncedSearch]);

    const handleDelete = async (id: string) => {
        const confirmDelete = await confirmAction("Delete FAQ?", "Are you sure you want to delete this FAQ?", "Yes, delete it!");
        if (!confirmDelete) return;

        try {
            const res = await basicProvider.deleteMethod(`/api/faq/${id}`);

            if (res?.status !== 200) {
                showError("Delete failed", res?.message || "Something went wrong.");
                return;
            }

            setFaqs((prevFaqs: any) => prevFaqs.filter((faq: any) => faq._id !== id));
            showSuccess("Deleted!", "FAQ deleted successfully");

        } catch (error) {
            console.error(error);
            showError("Error", "Something went wrong.");
        }
    };

    const handleEdit = (id: string) => {
        router.push(`/admin/faq/edit/${id}`);
    };

    const handleBulkDelete = async () => {
        if (selected.length === 0) return;

        const confirmDelete = await confirmAction("Bulk Delete", `Delete ${selected.length} selected FAQs?`, "Yes, delete them!");
        if (!confirmDelete) return;

        try {
            const res = await basicProvider.putMethod("/api/faq/trash", {
                ids: selected,
            });

            if (res.status !== 200) {
                showError("Bulk delete failed", res.message || "Something went wrong.");
                return;
            }

            setFaqs((prev: any) => prev.filter((faq: any) => !selected.includes(faq._id)));
            setSelected([]);
            showSuccess("Success", "Selected FAQs deleted.");

        } catch (error) {
            console.error(error);
            showError("Error", "Something went wrong during bulk delete.");
        }
    };

    const toggleAll = () => {
        setSelected(selected.length === faqs.length ? [] : faqs.map((f: any) => f._id));
    };

    const toggleOne = (id: string) => {
        setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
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
                            placeholder="Search FAQs"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        {selected.length > 0 && (
                            <button onClick={handleBulkDelete} className="admin-btn-danger flex items-center gap-2 py-1.5 px-3">
                                <FiTrash2 size={14} />
                                <span>Delete Selected ({selected.length})</span>
                            </button>
                        )}

                        <a href="/admin/faq/create" className="admin-btn flex items-center gap-2 py-1.5 px-3">
                            <FiPlus size={14} />
                            <span>Create FAQ</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Table */}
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
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Date</th>
                                <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="bg-white divide-y divide-gray-100">
                            {faqs?.map((faq: any, index: any) => (
                                <tr key={index} className="hover:bg-gray-50/50 transition-colors group">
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
                                        <div className="max-w-[150px] sm:max-w-[250px] md:max-w-[300px]">
                                            <span className="text-sm text-gray-600 font-medium truncate block" title={faq.title}>{faq.title || "No Title"}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="max-w-[100px] sm:max-w-[150px] md:max-w-[200px]">
                                            <span className="text-sm text-gray-500 truncate block" title={faq.slug}>{faq.slug}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">{faq.type}</td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(faq.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                                                onClick={() => handleEdit(faq._id)}
                                                title="Edit FAQ"
                                            >
                                                <FiEdit size={16} />
                                            </button>
                                            <button
                                                className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                                                onClick={() => handleDelete(faq._id)}
                                                title="Delete FAQ"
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
                                        No FAQs found. Create one to get started!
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

export default function FaqPage() {
    return (
        <Suspense fallback={<div>Loading FAQs...</div>}>
            <FaqPageContent />
        </Suspense>
    );
}
