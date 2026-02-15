"use client";

import { FiRotateCcw, FiTrash2 } from "react-icons/fi";

const trashPortfolio = [
  { id: 1, title: "Old Website", deletedAt: "2026-01-28" },
  { id: 2, title: "Test Design", deletedAt: "2026-01-30" },
];

export default function PortfolioTrashPage() {
  return (
    <div className="overflow-x-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-dark-color">
          Portfolio Trash
        </h2>
        <a
          href="/admin/portfolio"
          className="text-sm text-primary-color underline"
        >
          Back to Portfolio
        </a>
      </div>

      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-primary-color text-white">
          <tr>
            <th className="py-3 px-4">
              <input type="checkbox" />
            </th>
            <th className="py-3 px-6 text-left">Title</th>
            <th className="py-3 px-6 text-left">Deleted At</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {trashPortfolio.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-100">
              <td className="px-4 text-center">
                <input type="checkbox" />
              </td>
              <td className="py-3 px-6">{item.title}</td>
              <td className="py-3 px-6 text-gray-600">
                {item.deletedAt}
              </td>
              <td className="py-3 px-6 flex justify-center gap-4">
                <button className="text-green-600 hover:text-green-800 flex items-center gap-1">
                  <FiRotateCcw /> Restore
                </button>
                <button className="text-red-600 hover:text-red-800 flex items-center gap-1">
                  <FiTrash2 /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
