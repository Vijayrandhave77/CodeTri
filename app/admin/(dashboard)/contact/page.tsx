"use client";

import { FiMail, FiTrash2 } from "react-icons/fi";

const dummyContacts = [
  { id: 1, name: "John Doe", email: "john@example.com", message: "Hi, I need help." },
  { id: 2, name: "Jane Smith", email: "jane@example.com", message: "Interested in your services." },
];

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Contact Inquiries</h2>
          <p className="text-gray-500 mt-1 text-sm">Manage messages from your website visitors.</p>
        </div>
      </div>

      <div className="admin-table-container">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="admin-th">Name</th>
                <th className="admin-th">Email</th>
                <th className="admin-th">Message</th>
                <th className="admin-th text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {dummyContacts.map((contact) => (
                <tr key={contact.id} className="admin-tr">
                  <td className="admin-td font-medium text-gray-900">{contact.name}</td>
                  <td className="admin-td text-gray-500">{contact.email}</td>
                  <td className="admin-td text-gray-500 max-w-xs truncate">{contact.message}</td>
                  <td className="admin-td">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Reply via Email"
                      >
                        <FiMail size={16} />
                      </button>
                      <button
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete Inquiry"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {dummyContacts.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No inquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
