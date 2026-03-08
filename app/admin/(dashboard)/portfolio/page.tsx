"use client";

import { useState } from "react";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";

const dummyPortfolio = [
  { id: 1, title: "E-commerce Website", date: "2026-02-01" },
  { id: 2, title: "Landing Page Design", date: "2026-02-02" },
];

export default function PortfolioPage() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selected.length === dummyPortfolio.length) {
      setSelected([]);
    } else {
      setSelected(dummyPortfolio.map(item => item.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Portfolio</h2>
          <p className="text-gray-500 mt-1 text-sm">Showcase your best projects and case studies.</p>
        </div>
        <div className="flex items-center gap-3">
          {selected.length > 0 && (
            <button
              className="admin-btn-danger flex items-center gap-2"
            >
              <FiTrash2 size={16} />
              <span>Delete Selected ({selected.length})</span>
            </button>
          )}

          <a
            href="/admin/portfolio/create"
            className="admin-btn flex items-center gap-2"
          >
            <FiPlus size={16} />
            <span>Add Portfolio</span>
          </a>
        </div>
      </div>

      <div className="admin-table-container">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="admin-th w-12">
                  <div className="flex items-center justify-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                      checked={selected.length === dummyPortfolio.length && dummyPortfolio.length > 0}
                      onChange={toggleAll}
                    />
                  </div>
                </th>
                <th className="admin-th">Title</th>
                <th className="admin-th">Date</th>
                <th className="admin-th text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {dummyPortfolio.map((item) => (
                <tr key={item.id} className="admin-tr">
                  <td className="admin-td text-center">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        checked={selected.includes(item.id)}
                        onChange={() => toggleSelect(item.id)}
                      />
                    </div>
                  </td>
                  <td className="admin-td font-medium text-gray-900">{item.title}</td>
                  <td className="admin-td text-gray-500">{item.date}</td>
                  <td className="admin-td">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Edit Portfolio"
                      >
                        <FiEdit size={16} />
                      </button>
                      <button
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete Portfolio"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {dummyPortfolio.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No portfolio items found. Create one to get started!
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
