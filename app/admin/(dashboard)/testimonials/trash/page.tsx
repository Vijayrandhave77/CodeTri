"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FiRefreshCw, FiTrash2, FiImage, FiSearch } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import Image from "next/image";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import AdminPagination from "@/components/Admin/Pagination";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const testimonialsNavOptions = [
    { label: "All Testimonials", href: "/admin/testimonials" },
    { label: "Add Testimonial", href: "/admin/testimonials/create" },
    { label: "Trashed Testimonials", href: "/admin/testimonials/trash" },
];
type Testimonial = {
    _id: string;
    name: string;
    slug: string;
    type: string;
    featured_image: string;
    deletedAt: string;
};

function TestimonialTrashPageContent() {
    const [items, setItems] = useState<Testimonial[]>([]);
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
            const res = await basicProvider.getMethod(`/api/testimonials/trash?page=${page}&search=${debouncedSearch}`);
            const data = res?.data;
            if (data?.data) {
                setItems(data.data);
                setPaginationData(data);
            } else if (Array.isArray(data)) {
                setItems(data);
                setPaginationData(null);
            } else {
                setItems([]);
                setPaginationData(null);
            }
        } catch (error) {
            console.error("Error fetching trashed testimonials:", error);
        }
    };

    const handleAction = async (action: "restore" | "permanent") => {
        if (selected.length === 0) return;

        const msg = action === "restore" ? "Restore" : "Permanently Delete";
        const confirm = await confirmAction(`${msg}?`, `Are you sure you want to ${msg.toLowerCase()} ${selected.length} testimonials?`, "Yes, proceed");
        if (!confirm) return;

        try {
            const res = await basicProvider.patchMethod("/api/testimonials/trash", { ids: selected, action });

            if (res?.status !== 200) {
                showError("Action failed", res?.message || "Action failed");
                return;
            }

            setItems((prev) => prev.filter((item) => !selected.includes(item._id)));
            setSelected([]);
            showSuccess("Success", res?.message || `Action successfully completed`);
        } catch (error) {
            console.error(error);
            showError("Error", "Something went wrong.");
        }
    };

    const toggleAll = () => {
        setSelected(selected.length === items.length ? [] : items.map((f) => f._id));
    };

    const toggleOne = (id: string) => {
        setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="mb-2">
                    <PageHeaderNav options={testimonialsNavOptions} />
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

                    <div className="flex items-center gap-3">
                        {selected.length > 0 && (
                            <>
                                <button
                                    onClick={() => handleAction("restore")}
                                    className="px-4 py-2 border border-blue-600 text-blue-600 hover:bg-blue-50 bg-white rounded-lg flex items-center gap-2 transition-colors font-medium text-sm"
                                >
                                    <FiRefreshCw size={16} /> Restore Selected
                                </button>
                                <button
                                    onClick={() => handleAction("permanent")}
                                    className="admin-btn-danger flex items-center gap-2"
                                >
                                    <FiTrash2 size={16} /> Delete Permanently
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
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Profile</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Name</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Type</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Deleted On</th>
                            </tr>
                        </thead>

                        <tbody className="bg-white divide-y divide-gray-100">
                            {items.map((item: Testimonial) => (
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
                                    <td className="px-5 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-4">
                                            {item.featured_image ? (
                                                <div className="w-10 h-10 flex-shrink-0 rounded-full overflow-hidden border border-gray-100 bg-gray-50 relative grayscale opacity-60">
                                                    <Image src={item.featured_image} fill alt="avatar" className="object-cover" />
                                                </div>
                                            ) : (
                                                <div className="w-10 h-10 flex-shrink-0 rounded-full border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400 opacity-60">
                                                    <FiImage size={18} />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium line-through opacity-70">
                                        {item.name || "No Name"}
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">{item.type}</td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-red-500 font-medium">
                                        {new Date(item.deletedAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}

                            {items.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-5 py-8 text-center text-gray-500 text-sm">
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

export default function TestimonialTrashPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading trash...</div>}>
            <TestimonialTrashPageContent />
        </Suspense>
    );
}
