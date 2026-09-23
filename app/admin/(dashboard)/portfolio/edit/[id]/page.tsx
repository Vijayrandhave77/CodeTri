"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { FiLink, FiImage, FiFileText, FiSave, FiX } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError } from "@/utils/helpers/alertHelper";

export default function EditPortfolioPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const basicProvider = BasicProvider();

    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [featuredImage, setFeaturedImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [removeImageFlag, setRemoveImageFlag] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        projectUrl: "",
        shortDescription: "",
    });

    useEffect(() => {
        if (!id) return;
        const fetchProject = async () => {
            try {
                const res = await basicProvider.getMethod(`/api/portfolio/${id}`);
                const data = res?.data || res;
                if (data) {
                    setFormData({
                        name: data.name || "",
                        slug: data.slug || "",
                        projectUrl: data.projectUrl || "",
                        shortDescription: data.shortDescription || "",
                    });
                    if (data.featured_image) {
                        setImagePreview(data.featured_image);
                    }
                }
            } catch (error) {
                console.error("Error fetching portfolio item:", error);
            } finally {
                setPageLoading(false);
            }
        };
        fetchProject();
    }, [id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setFeaturedImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("slug", formData.slug);
            data.append("projectUrl", formData.projectUrl);
            data.append("shortDescription", formData.shortDescription);
            if (featuredImage) {
                data.append("image", featuredImage);
            }
            if (removeImageFlag && !featuredImage) {
                data.append("removeImage", "true");
            }

            const res = await basicProvider.putMethod(`/api/portfolio/${id}`, data);

            if (res.status === 200 || res.data) {
                showSuccess("Portfolio Item Updated!", "Successfully saved your changes.");
            } else {
                showError("Error", res?.message || "Failed to update portfolio item");
            }
        } catch (error) {
            console.error(error);
            showError("Error", "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#064268]"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="mb-2">
                <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Edit Portfolio Item</h1>
                <p className="text-gray-500 mt-1 text-sm">Update project details and case study information.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Main Details */}
                    <div className="bg-white rounded border border-gray-100 overflow-hidden">
                        <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                            Main Details of Portfolio
                        </div>
                        <div className="p-6 space-y-4">
                            {/* Title */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Project Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
                                />
                            </div>

                            {/* Slug */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Slug (URL Segment) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="slug"
                                    required
                                    value={formData.slug}
                                    onChange={handleChange}
                                    placeholder="e.g. modern-ecommerce-platform"
                                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 font-mono"
                                />
                            </div>

                            {/* URL */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Project URL <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="url"
                                    name="projectUrl"
                                    value={formData.projectUrl}
                                    onChange={handleChange}
                                    placeholder="https://example.com"
                                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 font-mono"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Short Description
                                </label>
                                <textarea
                                    name="shortDescription"
                                    value={formData.shortDescription}
                                    onChange={handleChange}
                                    placeholder="Brief overview of the project..."
                                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 min-h-[100px]"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="space-y-6">
                    {/* Publish Action */}
                    <div className="bg-white rounded border border-gray-100 overflow-hidden">
                        <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                            Update
                        </div>
                        <div className="p-4 space-y-4">
                            <div className="flex gap-2 pt-2">
                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="bg-[#00c5cc] hover:bg-[#00b0b6] text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                                >
                                    {loading ? "Updating..." : "Update"}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => router.push("/admin/portfolio")}
                                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className="bg-white rounded border border-gray-100 overflow-hidden">
                        <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                            Featured Image
                        </div>
                        <div className="p-4">
                            <label className="flex items-center gap-2 w-full border border-gray-200 rounded px-3 py-2 cursor-pointer bg-white hover:bg-gray-50 text-sm text-gray-600">
                                <FiImage className="text-gray-500" />
                                <span className="flex-1 truncate">
                                    {featuredImage ? featuredImage.name : "Choose a File..."}
                                </span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>

                            {imagePreview && (
                                <div className="mt-4 relative rounded overflow-hidden border border-gray-200">
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="w-full h-40 object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setFeaturedImage(null);
                                            setImagePreview(null);
                                            setRemoveImageFlag(true);
                                        }}
                                        className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
                                    >
                                        Remove
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
