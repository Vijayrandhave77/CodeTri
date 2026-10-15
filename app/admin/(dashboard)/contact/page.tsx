"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FiMail, FiTrash2, FiEye, FiSearch } from "react-icons/fi";
import Link from "next/link";
import BasicProvider from "@/utils/BasicProvider";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import AdminPagination from "@/components/Admin/Pagination";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";

const contactNavOptions = [
  { label: "All Contacts", href: "/admin/contact" },
  { label: "Trashed Contacts", href: "/admin/contact/trash" },
];

type ContactItem = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
};

function ContactPageContent() {
  const [contacts, setContacts] = useState<ContactItem[]>([]);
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
    const fetchContacts = async () => {
      try {
        const response: any = await basicProvider.getMethod(`/api/contact?page=${page}&search=${debouncedSearch}`);
        const doc = response?.data;
        if (doc?.data) {
          setContacts(doc.data);
          setPaginationData(doc);
        } else if (doc?.docs) {
          setContacts(doc.docs);
          setPaginationData(doc);
        } else if (Array.isArray(doc)) {
          setContacts(doc);
          setPaginationData(null);
        } else {
          setContacts([]);
          setPaginationData(null);
        }
      } catch (error) {
        console.error("Error fetching contacts:", error);
      }
    };
    fetchContacts();
  }, [page, debouncedSearch]);

  const handleDelete = async (id: string) => {
    const confirm = await confirmAction("Delete Inquiry?", "Are you sure you want to delete this contact message?", "Yes, delete");
    if (!confirm) return;

    try {
      const res = await basicProvider.deleteMethod(`/api/contact/${id}`);

      if (res?.status === 200) {
        setContacts((prev) => prev.filter((c) => c._id !== id));
        showSuccess("Success", "Inquiry deleted successfully");
      } else {
        showError("Error", res?.message || "Delete failed");
      }
    } catch (error) {
      showError("Error", "Something went wrong.");
    }
  };

  const handleBulkDelete = async () => {
    if (selected.length === 0) return;

    const confirm = await confirmAction(
      "Trash Selected?",
      `Are you sure you want to move ${selected.length} inquiries to trash?`,
      "Yes, trash them"
    );
    if (!confirm) return;

    try {
      const res = await basicProvider.putMethod("/api/contact/bulk-delete", {
        ids: selected,
      });

      if (res?.status === 200 || res?.status === 201 || res?.message?.toLowerCase().includes("trash")) {
        setContacts((prev) => prev.filter((c) => !selected.includes(c._id)));
        setSelected([]);
        showSuccess("Success", "Selected inquiries moved to trash.");
      } else {
        showError("Error", res?.message || "Bulk action failed");
      }
    } catch (error) {
      console.error(error);
      showError("Error", "Something went wrong.");
    }
  };

  const toggleAll = () => {
    setSelected(
      selected.length === contacts.length && contacts.length > 0
        ? []
        : contacts.map((c) => c._id)
    );
  };

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="mb-2">
          <PageHeaderNav options={contactNavOptions} />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search Contacts"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-3">
            {selected.length > 0 && (
              <button
                onClick={handleBulkDelete}
                className="admin-btn-danger flex items-center gap-2"
              >
                <FiTrash2 size={16} />
                <span>Trash Selected ({selected.length})</span>
              </button>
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
                      checked={selected.length === contacts.length && contacts.length > 0}
                      onChange={toggleAll}
                    />
                  </div>
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Name</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Email</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Phone</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Message</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Date</th>
                <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {contacts.map((contact) => (
                <tr key={contact._id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-5 py-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        checked={selected.includes(contact._id)}
                        onChange={() => toggleOne(contact._id)}
                      />
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{contact.name}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">{contact.email}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">{contact.phone || "-"}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate">{contact.message}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">
                    {contact.createdAt ? new Date(contact.createdAt).toLocaleDateString() : "N/A"}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/admin/contact/${contact._id}`}
                        className="p-1.5 text-[#064268] bg-[#064268]/10 hover:bg-[#064268]/20 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <FiEye size={16} />
                      </Link>
                      <a
                        href={`mailto:${contact.email}`}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Reply via Email"
                      >
                        <FiMail size={16} />
                      </a>
                      <button
                        onClick={() => handleDelete(contact._id)}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        title="Move to Trash"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {contacts.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-gray-500 text-sm">
                    No inquiries found.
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

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading contacts...</div>}>
      <ContactPageContent />
    </Suspense>
  );
}
