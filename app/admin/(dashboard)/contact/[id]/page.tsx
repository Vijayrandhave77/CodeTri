"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { FiArrowLeft, FiMail, FiTrash2, FiClock, FiUser, FiPhone } from "react-icons/fi";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";

type ContactItem = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
};

export default function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const basicProvider = BasicProvider();
  const { id } = use(params);

  const [inquiry, setInquiry] = useState<ContactItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchInquiry = async () => {
      try {
        const res: any = await basicProvider.getMethod(`/api/contact/${id}`);
        const data = res?.data || res;
        if (data) {
          setInquiry(data);
        } else {
          showError("Error", "Inquiry not found.");
          router.push("/admin/contact");
        }
      } catch (error) {
        console.error("Error fetching contact:", error);
        showError("Error", "Failed to load inquiry details.");
      } finally {
        setLoading(false);
      }
    };

    fetchInquiry();
  }, [id]);

  const handleDelete = async () => {
    const confirm = await confirmAction("Move to trash?", "Are you sure you want to move this contact message to trash?", "Yes, trash it");
    if (!confirm) return;

    try {
      const res = await basicProvider.deleteMethod(`/api/contact/${id}`);
      if (res?.status === 200) {
        showSuccess("Success", "Inquiry moved to trash successfully");
        router.push("/admin/contact");
      } else {
        showError("Error", res?.message || "Delete failed");
      }
    } catch (error) {
      showError("Error", "Something went wrong.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!inquiry) return null;

  const initials = inquiry.name ? inquiry.name.substring(0, 2).toUpperCase() : "U";
  const formattedDate = inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }) : "Unknown Date";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <button
          onClick={() => router.push("/admin/contact")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors bg-white px-4 py-2 border border-gray-200 rounded-lg shadow-sm font-medium text-sm"
        >
          <FiArrowLeft size={16} /> Back to Inquiries
        </button>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${inquiry.email}?subject=Reply to your inquiry`}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors"
          >
            <FiMail size={16} /> Reply via Email
          </a>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 bg-white text-red-600 border border-red-200 hover:bg-red-50 px-4 py-2 rounded-lg shadow-sm transition-colors text-sm font-medium"
          >
            <FiTrash2 size={16} /> Trash
          </button>
        </div>
      </div>

      {/* Email-style Container */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

        {/* Email Header */}
        <div className="p-6 md:p-8 border-b border-gray-100 bg-[#fefefe]">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 tracking-tight flex items-center gap-3">
            <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-md tracking-wider font-semibold uppercase shrink-0">Inquiry</span>
            <span className="truncate">Message from {inquiry.name}</span>
          </h2>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold text-lg shadow-inner shrink-0 mt-1">
                {initials}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-gray-900 text-lg">{inquiry.name}</span>
                  <span className="text-gray-500 text-sm hidden sm:inline-block">
                    &lt;<a href={`mailto:${inquiry.email}`} className="hover:text-blue-600 hover:underline">{inquiry.email}</a>&gt;
                  </span>
                </div>
                <span className="text-gray-500 text-sm inline-block sm:hidden mt-0.5">
                  <a href={`mailto:${inquiry.email}`} className="hover:text-blue-600 hover:underline">{inquiry.email}</a>
                </span>
                <div className="text-gray-500 text-sm flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-2">
                  {inquiry.phone && (
                    <span className="flex items-center gap-1.5"><FiPhone size={14} /> {inquiry.phone}</span>
                  )}
                  <span className="flex items-center gap-1.5 md:hidden"><FiClock size={14} /> {formattedDate}</span>
                </div>
              </div>
            </div>

            <div className="text-gray-400 text-sm hidden md:flex items-center gap-1.5 font-medium whitespace-nowrap mt-2">
              <FiClock size={14} />
              {formattedDate}
            </div>
          </div>
        </div>

        {/* Email Body */}
        <div className="p-6 md:p-8 min-h-[300px] text-gray-800 leading-relaxed text-[15px] whitespace-pre-wrap font-sans bg-white">
          {inquiry.message}
        </div>

      </div>
    </div>
  );
}
