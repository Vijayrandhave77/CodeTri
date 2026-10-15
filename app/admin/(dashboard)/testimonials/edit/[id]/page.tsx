"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { FiSave, FiX, FiUploadCloud } from "react-icons/fi";
import Image from "next/image";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError } from "@/utils/helpers/alertHelper";

export default function EditTestimonialPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const basicProvider: any = BasicProvider();

    const [isLoading, setIsLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [removeImageFlag, setRemoveImageFlag] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        designation: "",
        type: "testimonial",
        description: "",
    });

    useEffect(() => {
        if (!id) return;
        const fetchTestimonial = async () => {
            try {
                const response: any = await basicProvider.getMethod(`/api/testimonials/${id}`);
                const data = response?.data;
                if (data) {
                    setFormData({
                        name: data.name || "",
                        designation: data.designation || "",
                        type: data.type || "testimonial",
                        description: data.description || "",
                    });
                    if (data.featured_image) {
                        setImagePreview(data.featured_image);
                    }
                }
            } catch (error) {
                console.error("Error fetching testimonial:", error);
                showError("Error", "Failed to load testimonial data.");
            }
        };
        fetchTestimonial();
    }, [id]);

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
            if (removeImageFlag && !selectedFile) {
                data.append("removeImage", "true");
            }

            const res = await basicProvider.putMethod(`/api/testimonials/${id}`, data);

            if (res.status === 200 || res.data) {
                showSuccess("Success", res?.message || "Testimonial updated successfully");
            } else {
                showError("Error", res?.message || res?.error || "Error updating testimonial");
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
                <h2 className="text-2xl font-bold text-gray-800">Edit Testimonial</h2>
                <p className="text-gray-500 text-sm mt-1">Modify client feedback and roles.</p>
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
                                Update
                            </div>
                            <div className="p-4 space-y-4">
                                <div className="flex gap-2 pt-2">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="bg-[#00c5cc] hover:bg-[#00b0b6] text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                                    >
                                        {isLoading ? "Saving..." : "Update Testimonial"}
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
                                <label className="border-2 border-dashed border-gray-300 rounded p-6 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer relative" style={{ minHeight: '180px' }}>
                                    {imagePreview ? (
                                        <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-sm">
                                            <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    setImagePreview(null);
                                                    setSelectedFile(null);
                                                    setRemoveImageFlag(true);
                                                }}
                                                className="absolute inset-0 m-auto w-8 h-8 flex items-center justify-center bg-red-500/80 text-white rounded-full hover:bg-red-600 z-10"
                                                title="Remove Image"
                                            >
                                                <FiX size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="text-gray-400 flex flex-col items-center">
                                            <FiUploadCloud size={32} className="mb-2" />
                                            <p className="font-medium text-sm text-gray-600">Click to upload image</p>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
