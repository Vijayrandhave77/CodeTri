"use client";

import { useSearchParams } from "next/navigation";
import { FiEdit, FiTrash2, FiPlus, FiImage, FiSearch } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import AdminPagination from "@/components/Admin/Pagination";
import Image from "next/image";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import { useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const testimonialsNavOptions = [
    { label: "All Testimonials", href: "/admin/testimonials" },
    { label: "Add Testimonial", href: "/admin/testimonials/create" },
    { label: "Trashed Testimonials", href: "/admin/testimonials/trash" },
];
type Testimonial = {
    _id: string;
    name: string;
    designation: string;
    slug: string;
    type: string;
    featured_image: string;
    createdAt: string;
};

function TestimonialsPageContent() {
    const [selected, setSelected] = useState<string[]>([]);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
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
        const getAllTestimonials = async () => {
            try {
                const response: any = await basicProvider.getMethod(`/api/testimonials?page=${page}&search=${debouncedSearch}`);
                const doc = response?.data;
                if (doc?.data) {
                    setTestimonials(doc.data);
                    setPaginationData(doc);
                } else if (doc?.docs) {
                    setTestimonials(doc.docs);
                    setPaginationData(doc);
                } else if (Array.isArray(doc)) {
                    setTestimonials(doc);
                    setPaginationData(null);
                } else {
                    setTestimonials([]);
                    setPaginationData(null);
                }
            } catch (error) {
                console.error("Error fetching testimonials:", error);
            }
        };
        getAllTestimonials();
    }, [page, debouncedSearch]);

    const handleDelete = async (id: string) => {
        const confirmDelete = await confirmAction("Move to trash?", "Are you sure you want to move this testimonial to trash?", "Yes, move it");
        if (!confirmDelete) return;

        try {
            const res = await basicProvider.deleteMethod(`/api/testimonials/${id}`);

            if (res.status !== 200) {
                showError("Error", res.message || "Delete failed");
                return;
            }

            setTestimonials((prev) => prev.filter((t) => t._id !== id));
            showSuccess("Success", res?.message || "Testimonial moved to trash");

        } catch (error) {
            console.error(error);
            showError("Error", "Something went wrong.");
        }
    };

    const handleEdit = (id: string) => {
        router.push(`/admin/testimonials/edit/${id}`);
    };

    const handleBulkDelete = async () => {
        if (selected.length === 0) return;

        const confirmDelete = await confirmAction("Move to trash?", `Move ${selected.length} selected testimonials to trash?`, "Yes, move them");
        if (!confirmDelete) return;

        try {
            const res = await basicProvider.putMethod("/api/testimonials/bulk-delete", { ids: selected });

            if (res.status !== 200) {
                showError("Error", res.message || "Bulk trash failed");
                return;
            }

            setTestimonials((prev) => prev.filter((t) => !selected.includes(t._id)));
            setSelected([]);
            showSuccess("Success", res?.message || "Selected items trashed.");

        } catch (error) {
            console.error(error);
            showError("Error", "Something went wrong.");
        }
    };

    const toggleAll = () => {
        setSelected(selected.length === testimonials.length ? [] : testimonials.map((t) => t._id));
    };

    const toggleOne = (id: string) => {
        setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                
                {/* Left Side: Nav and Actions */}
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                    <PageHeaderNav options={testimonialsNavOptions} />
                    
                    <a href="/admin/testimonials/create" className="admin-btn flex items-center gap-2">
                        <FiPlus size={16} />
                        <span>Add Testimonial</span>
                    </a>

                    {selected.length > 0 && (
                        <button onClick={handleBulkDelete} className="admin-btn-danger flex items-center gap-2">
                            <FiTrash2 size={16} />
                            <span>Trash Selected ({selected.length})</span>
                        </button>
                    )}
                </div>

                {/* Right Side: Search */}
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-64">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search Testimonials"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="admin-input pl-9"
                        />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-[#064268]">
                            <tr>
                                <th className="px-5 py-4 w-12 text-center border-b border-[#042a42]">
                                    <div className="flex items-center justify-center">
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                                            checked={selected.length === testimonials.length && testimonials.length > 0}
                                            onChange={toggleAll}
                                        />
                                    </div>
                                </th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-white tracking-wider border-b border-[#042a42]">Profile</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-white tracking-wider border-b border-[#042a42]">Name</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-white tracking-wider border-b border-[#042a42]">Designation</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold text-white tracking-wider border-b border-[#042a42]">Type</th>
                                <th className="px-5 py-4 text-center text-xs font-semibold text-white tracking-wider border-b border-[#042a42]">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="bg-white divide-y divide-gray-100">
                            {testimonials.map((item) => (
                                <tr key={item._id} className="hover:bg-gray-50/50 transition-colors group">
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
                                                <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden border border-gray-100 bg-gray-50 relative">
                                                    <Image src={item.featured_image} fill alt="avatar" className="object-cover" />
                                                </div>
                                            ) : (
                                                <div className="w-10 h-10 flex-shrink-0 rounded-lg border border-gray-100 bg-gray-50 flex items-center justify-center text-gray-400">
                                                    <FiImage size={18} />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{item.name}</td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">{item.designation}</td>
                                    <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">{item.type}</td>
                                    <td className="px-5 py-4 whitespace-nowrap text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                                                onClick={() => handleEdit(item._id)}
                                                title="Edit"
                                            >
                                                <FiEdit size={16} />
                                            </button>
                                            <button
                                                className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                                                onClick={() => handleDelete(item._id)}
                                                title="Move to Trash"
                                            >
                                                <FiTrash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {testimonials.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-5 py-8 text-center text-gray-500 text-sm">
                                        No testimonials found. Add some feedback!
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

export default function TestimonialsPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading testimonials...</div>}>
            <TestimonialsPageContent />
        </Suspense>
    );
}
