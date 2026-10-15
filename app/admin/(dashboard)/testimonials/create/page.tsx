"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSave, FiX, FiUploadCloud } from "react-icons/fi";
import Image from "next/image";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError } from "@/utils/helpers/alertHelper";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const testimonialsNavOptions = [
    { label: "All Testimonials", href: "/admin/testimonials" },
    { label: "Add Testimonial", href: "/admin/testimonials/create" },
    { label: "Trashed Testimonials", href: "/admin/testimonials/trash" },
];
export default function CreateTestimonialPage() {
    const router = useRouter();
    const basicProvider = BasicProvider();

    const [isLoading, setIsLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        designation: "",
        type: "testimonial",
        description: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("designation", formData.designation);
            data.append("type", formData.type);
            data.append("description", formData.description);

            if (selectedFile) {
                data.append("image", selectedFile);
            }

            const res = await basicProvider.postMethod("/api/testimonials", data);

            if (res.status === 201 || res.status === 200) {
                showSuccess("Success", res?.message || "Testimonial created successfully");
                if (res.data?._id) {
                    router.push(`/admin/testimonials/edit/${res.data._id}`);
                } else {
                    router.push("/admin/testimonials");
                }
            } else {
                showError("Error", res?.message || res?.error || "Error creating testimonial");
            }
        } catch (error) {
            console.error(error);
            showError("Error", "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="mb-2">
                <PageHeaderNav options={testimonialsNavOptions} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        {/* Main Details */}
                        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                                Client Details
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Client Name <span className="text-red-500">*</span>
                                    </label>
                                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" placeholder="John Doe" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Designation / Role <span className="text-red-500">*</span>
                                    </label>
                                    <input type="text" name="designation" required value={formData.designation} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" placeholder="CEO, TechCorp" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Display Type <span className="text-red-500">*</span>
                                    </label>
                                    <input type="text" name="type" required value={formData.type} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" placeholder="testimonial, home, etc." />
                                </div>
                            </div>
                        </div>

                        {/* Feedback Description */}
                        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                                Feedback Description
                            </div>
                            <div className="p-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    name="description"
                                    required
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 min-h-[140px]"
                                    placeholder="What did the client say about your service?"
                                />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="space-y-6">
                        {/* Publish Action */}
                        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                                Publish
                            </div>
                            <div className="p-4 space-y-4">
                                <div className="flex gap-2 pt-2">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="bg-[#00c5cc] hover:bg-[#00b0b6] text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                                    >
                                        {isLoading ? "Saving..." : "Save Testimonial"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.push("/admin/testimonials")}
                                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Client Photo Area */}
                        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                                Client Photo
                            </div>
                            <div className="p-4">
                                <label className="border-2 border-dashed border-gray-300 rounded p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors relative cursor-pointer" style={{ minHeight: '180px' }}>
                                    <input
                                        type="file"
                                        accept="image/jpeg, image/png, image/webp"
                                        onChange={handleImageChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    {imagePreview ? (
                                        <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-sm">
                                            <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                                        </div>
                                    ) : (
                                        <div className="text-gray-400 flex flex-col items-center">
                                            <FiUploadCloud size={32} className="mb-2" />
                                            <p className="font-medium text-sm text-gray-600">Click or drag image here</p>
                                            <p className="text-xs mt-1 text-gray-500">PNG, JPG, WEBP (Max 5MB)</p>
                                        </div>
                                    )}
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
