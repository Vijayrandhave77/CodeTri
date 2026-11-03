"use client";

import { FiImage, FiPlus, FiTrash2 } from "react-icons/fi";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError } from "@/utils/helpers/alertHelper";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const caseStudiesNavOptions = [
  { label: "All Case Studies", href: "/admin/case-studies" },
  { label: "Add Case Study", href: "/admin/case-studies/create" },
  { label: "Trashed Case Studies", href: "/admin/case-studies/trash" },
];

export default function EditCaseStudyPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const basicProvider = BasicProvider();

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const [results, setResults] = useState<{ stat: string; label: string }[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    industry: "",
    liveUrl: "",
    shortDescription: "",
    projectOverview: "",
    challenge: "",
    solution: "",
    techStackText: "",
  });

  useEffect(() => {
    if (id) {
      fetchCaseStudy();
    }
  }, [id]);

  const fetchCaseStudy = async () => {
    try {
      const res: any = await basicProvider.getMethod(`/api/case-studies/${id}`);
      if (res?.data) {
        const doc = res.data;
        setFormData({
          name: doc.name || "",
          slug: doc.slug || "",
          industry: doc.industry || "",
          liveUrl: doc.liveUrl || "",
          shortDescription: doc.shortDescription || "",
          projectOverview: doc.projectOverview || "",
          challenge: doc.challenge || "",
          solution: doc.solution || "",
          techStackText: doc.technologyStack ? doc.technologyStack.join(", ") : "",
        });

        if (doc.results && Array.isArray(doc.results) && doc.results.length > 0) {
          setResults(
            doc.results.map((r: any) => ({
              stat: r?.stat || "",
              label: r?.label || "",
            }))
          );
        } else {
          setResults([]);
        }

        if (doc.featured_image) {
          setPreviewImage(doc.featured_image);
        }
      } else {
        showError("Error", "Case study not found");
        router.push("/admin/case-studies");
      }
    } catch (error) {
      console.error(error);
      showError("Error", "Failed to fetch data");
    } finally {
      setInitialLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFeaturedImage(e.target.files[0]);
      setPreviewImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleAddResult = () => {
    setResults([...results, { stat: "", label: "" }]);
  };

  const handleResultChange = (index: number, field: "stat" | "label", value: string) => {
    const updated = [...results];
    updated[index][field] = value;
    setResults(updated);
  };

  const handleRemoveResult = (index: number) => {
    setResults(results.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("slug", formData.slug);
      data.append("industry", formData.industry);
      data.append("liveUrl", formData.liveUrl);
      data.append("shortDescription", formData.shortDescription);
      data.append("projectOverview", formData.projectOverview);
      data.append("challenge", formData.challenge);
      data.append("solution", formData.solution);

      const techStackArr = formData.techStackText
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
      data.append("technologyStack", JSON.stringify(techStackArr));

      // Append clean valid results
      const validResults = results.filter(
        (r) => r.stat.trim().length > 0 || r.label.trim().length > 0
      );
      data.append("results", JSON.stringify(validResults));

      if (featuredImage) {
        data.append("image", featuredImage);
      }

      const res = await basicProvider.putMethod(`/api/case-studies/${id}`, data);

      if (res?.status === 200) {
        showSuccess("Success", res?.message || "Case Study updated successfully");
        router.push("/admin/case-studies");
      } else {
        showError("Error", res?.message || "Failed to update case study");
      }
    } catch (error) {
      console.error(error);
      showError("Error", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <div className="p-8 text-center text-slate-500">Loading case study...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <PageHeaderNav options={caseStudiesNavOptions} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Main Details of Case Study
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project Title (Client Name) <span className="text-red-500">*</span>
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
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Industry <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="industry"
                    required
                    value={formData.industry}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Live URL
                  </label>
                  <input
                    type="url"
                    name="liveUrl"
                    value={formData.liveUrl}
                    onChange={handleChange}
                    placeholder="https://example.com"
                    className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Short Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="shortDescription"
                  required
                  value={formData.shortDescription}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 h-20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Project Overview
                </label>
                <textarea
                  name="projectOverview"
                  value={formData.projectOverview}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 h-32"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              The Challenge & Solution
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  The Challenge
                </label>
                <textarea
                  name="challenge"
                  value={formData.challenge}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 h-32"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  The Solution
                </label>
                <textarea
                  name="solution"
                  value={formData.solution}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 h-32"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Update
            </div>
            <div className="p-4 space-y-4">
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-[#00c5cc] hover:bg-[#00b0b6] text-white px-5 py-2 rounded text-sm font-medium transition-colors w-full"
                >
                  {loading ? "Updating..." : "Update Case Study"}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Featured Image
            </div>
            <div className="p-4">
              <label className="flex items-center gap-2 w-full border border-gray-200 rounded px-3 py-2 cursor-pointer bg-white hover:bg-gray-50 text-sm text-gray-600">
                <FiImage className="text-gray-500" />
                <span className="flex-1 truncate">
                  {featuredImage ? featuredImage.name : "Replace File..."}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {previewImage && (
                <div className="mt-4 relative rounded overflow-hidden border border-gray-200">
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="w-full h-40 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setFeaturedImage(null);
                      setPreviewImage(null);
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded border border-gray-100 overflow-hidden">
            <div className="bg-[#042b3d] text-white px-4 py-3 font-semibold text-sm">
              Metadata & Measurable Results
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tech Stack (Comma separated)
                </label>
                <input
                  type="text"
                  name="techStackText"
                  value={formData.techStackText}
                  onChange={handleChange}
                  placeholder="React, Next.js, Node.js"
                  className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Measurable Results Builder */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Measurable Results (Metrics)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddResult}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#00c5cc] hover:text-[#009ca2] transition-colors"
                  >
                    <FiPlus className="w-3.5 h-3.5" />
                    <span>Add Metric</span>
                  </button>
                </div>

                {results.length === 0 ? (
                  <div className="text-xs text-gray-400 p-3 bg-gray-50 rounded border border-dashed border-gray-200 text-center">
                    No metrics added. Click &quot;Add Metric&quot; to add stats like &quot;300+&quot; or &quot;50%&quot;.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {results.map((result, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                            Metric #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveResult(idx)}
                            className="text-red-500 hover:text-red-700 text-xs flex items-center gap-1"
                          >
                            <FiTrash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        </div>

                        <div>
                          <label className="block text-[11px] text-gray-500 mb-0.5">
                            Stat / Number (e.g. 300+, 50%, 99.9%)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. 300+ or 50%"
                            value={result.stat}
                            onChange={(e) => handleResultChange(idx, "stat", e.target.value)}
                            className="w-full border border-gray-200 rounded px-2.5 py-1.5 text-xs bg-white focus:outline-none focus:border-cyan-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] text-gray-500 mb-0.5">
                            Label / Description (e.g. Businesses Onboarded)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Businesses Onboarded"
                            value={result.label}
                            onChange={(e) => handleResultChange(idx, "label", e.target.value)}
                            className="w-full border border-gray-200 rounded px-2.5 py-1.5 text-xs bg-white focus:outline-none focus:border-cyan-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
