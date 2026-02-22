"use client";

import { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";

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

  return (
    <div className="overflow-x-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-dark-color">Portfolio</h2>
        <a
          href="/admin/portfolio/create"
          className="bg-primary-color text-white px-4 py-2 rounded"
        >
          + Add Portfolio
        </a>
      </div>

      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead className="bg-primary-color text-white">
          <tr>
            <th className="py-3 px-4">
              <input type="checkbox" />
            </th>
            <th className="py-3 px-6 text-left">Title</th>
            <th className="py-3 px-6 text-left">Date</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {dummyPortfolio.map((item) => (
            <tr key={item.id} className="border-b last:border-b-0 hover:bg-gray-50">
              <td className="px-4 text-center">
                <input
                  type="checkbox"
                  checked={selected.includes(item.id)}
                  onChange={() => toggleSelect(item.id)}
                />
              </td>
              <td className="py-3 px-6">{item.title}</td>
              <td className="py-3 px-6">{item.date}</td>
              <td className="py-3 px-6 flex justify-center gap-3">
                <button className="text-blue-600">
                  <FiEdit />
                </button>
                <button className="text-red-600">
                  <FiTrash2 />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
