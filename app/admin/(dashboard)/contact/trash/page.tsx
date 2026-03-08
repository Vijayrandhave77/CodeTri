"use client";

import { useState } from "react";
import { FiRotateCcw, FiTrash2, FiRefreshCw } from "react-icons/fi";
import Link from "next/link";

const trashContacts = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    deletedAt: "2026-02-01",
  },
];

export default function ContactTrashPage() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggleAll = () => {
    setSelected(
      selected.length === trashContacts.length
        ? []
        : trashContacts.map((p) => p.id)
    );
  };

  const toggleOne = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Contact Trash</h2>
          <p className="text-gray-500 mt-1 text-sm">Manage deleted contact inquiries.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          {selected.length > 0 && (
            <div className="flex gap-2">
              <button className="admin-btn flex items-center gap-2 bg-green-600 hover:bg-green-700 focus:ring-green-500 border-green-600 py-1.5 px-3">
                <FiRefreshCw size={14} /> Restore
              </button>
              <button className="admin-btn-danger flex items-center gap-2 py-1.5 px-3">
                <FiTrash2 size={14} /> Delete
              </button>
            </div>
          )}
          <Link
            href="/admin/contact"
            className="text-sm font-medium text-blue-600 hover:text-blue-800 underline transition-colors"
          >
            Back to Contacts
          </Link>
        </div>
      </div>

      <div className="admin-table-container">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="admin-th w-12 text-center">
                  <div className="flex items-center justify-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                      checked={selected.length === trashContacts.length && trashContacts.length > 0}
                      onChange={toggleAll}
                    />
                  </div>
                </th>
                <th className="admin-th">Name</th>
                <th className="admin-th">Email</th>
                <th className="admin-th">Deleted At</th>
                <th className="admin-th text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {trashContacts.map((item) => (
                <tr key={item.id} className="admin-tr hover:bg-red-50/30">
                  <td className="admin-td text-center">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        checked={selected.includes(item.id)}
                        onChange={() => toggleOne(item.id)}
                      />
                    </div>
                  </td>
                  <td className="admin-td font-medium text-gray-900">{item.name}</td>
                  <td className="admin-td text-gray-500">{item.email}</td>
                  <td className="admin-td text-gray-500">{item.deletedAt}</td>
                  <td className="admin-td">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        title="Restore"
                        className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                      >
                        <FiRotateCcw size={16} />
                      </button>
                      <button
                        title="Delete Permanently"
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {trashContacts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No items in trash.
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
