"use client";

import { FiArrowLeft, FiTrash2 } from "react-icons/fi";
import Link from "next/link";

/* Dummy single inquiry */
const inquiry = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  phone: "+91 98765 43210",
  subject: "Website Development",
  message:
    "Hi, I am interested in getting a website developed for my business. Please contact me with pricing and timeline details.",
  createdAt: "2026-02-02 11:45 AM",
};

export default function ContactDetailPage() {
  return (
    <div className="max-w-4xl bg-white shadow-md rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b">
        <Link
          href="/admin/contact"
          className="flex items-center gap-2 text-primary-color hover:underline"
        >
          <FiArrowLeft />
          Back to Contact List
        </Link>

        <button className="flex items-center gap-2 text-red-600 hover:text-red-800">
          <FiTrash2 />
          Move to Trash
        </button>
      </div>

      {/* Details */}
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Detail label="Name" value={inquiry.name} />
          <Detail label="Email" value={inquiry.email} />
          <Detail label="Phone" value={inquiry.phone} />
          <Detail label="Subject" value={inquiry.subject} />
        </div>

        <Detail label="Message">
          <p className="whitespace-pre-line text-gray-700">
            {inquiry.message}
          </p>
        </Detail>

        <Detail label="Received On" value={inquiry.createdAt} />
      </div>
    </div>
  );
}

/* Reusable field */
function Detail({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-500 mb-1">{label}</p>
      {value && <p className="text-gray-900">{value}</p>}
      {children}
    </div>
  );
}
