"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSave, FiX, FiPlus, FiTrash2 } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError } from "@/utils/helpers/alertHelper";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const faqNavOptions = [
    { label: "All FAQs", href: "/admin/faq" },
    { label: "Create FAQ", href: "/admin/faq/create" },
    { label: "Trashed FAQs", href: "/admin/faq/trash" },
];
export default function CreateFaqPage() {
    const router = useRouter();
    const basicProvider: any = BasicProvider();

    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        type: "faq",
        meta_title: "",
        meta_description: "",
        meta_keywords: "",
    });

    const [questions, setQuestions] = useState([{ ques: "", ans: "" }]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleQuestionChange = (index: number, field: string, value: string) => {
        const updatedQs = [...questions];
        updatedQs[index] = { ...updatedQs[index], [field]: value };
        setQuestions(updatedQs);
    };

    const addQuestion = () => setQuestions([...questions, { ques: "", ans: "" }]);

    const removeQuestion = (index: number) => {
        if (questions.length > 1) {
            setQuestions(questions.filter((_, i) => i !== index));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const payload = { ...formData, values: questions };
            const res = await basicProvider.postMethod("/api/faq", payload);

            if (res.status === 201 || res.status === 200) {
                showSuccess("FAQ Created!", "Your FAQ was successfully created.");
                if (res.data?._id) {
                    router.push(`/admin/faq/edit/${res.data._id}`);
                } else {
                    router.push("/admin/faq");
                }
            } else {
                showError("Error", res?.data?.error || "Error creating FAQ");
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
                <PageHeaderNav options={faqNavOptions} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        {/* Main Info */}
                        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                                Basic Information
                            </div>
                            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Title <span className="text-red-500">*</span></label>
                                    <input type="text" name="title" required value={formData.title} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" placeholder="FAQ Title" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Type <span className="text-red-500">*</span></label>
                                    <input type="text" name="type" required value={formData.type} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" placeholder="e.g. home, about" />
                                </div>
                            </div>
                        </div>

                        {/* Questions */}
                        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                            <div className="flex justify-between items-center bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                                Questions & Answers
                                <button type="button" onClick={addQuestion} className="flex items-center gap-1 text-xs bg-white text-[#042b3d] px-2 py-1 rounded hover:bg-gray-100 transition-colors">
                                    <FiPlus /> Add
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                {questions.map((q, index) => (
                                    <div key={index} className="flex gap-4 items-start border border-gray-200 p-4 rounded bg-gray-50 relative">
                                        <div className="flex-1 space-y-3">
                                            <input type="text" placeholder="Question" required value={q.ques} onChange={(e) => handleQuestionChange(index, "ques", e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" />
                                            <textarea placeholder="Answer" required value={q.ans} onChange={(e) => handleQuestionChange(index, "ans", e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 min-h-[80px]" />
                                        </div>
                                        {questions.length > 1 && (
                                            <button type="button" onClick={() => removeQuestion(index)} className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-md transition-colors">
                                                <FiTrash2 size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* SEO Info */}
                        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                                SEO Metadata
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
                                    <input type="text" name="meta_title" value={formData.meta_title} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                                    <textarea name="meta_description" value={formData.meta_description} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" rows={3} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords</label>
                                    <input type="text" name="meta_keywords" value={formData.meta_keywords} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" />
                                </div>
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
                                        {isLoading ? "Saving..." : "Submit"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.push("/admin/faq")}
                                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-sm font-medium transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Slug Area */}
                        <div className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
                                Slug
                            </div>
                            <div className="p-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Slug <span className="text-red-500">*</span></label>
                                <input type="text" name="slug" required value={formData.slug} onChange={handleChange} className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500" placeholder="e.g. faq-home" />
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
