"use client";

import { FiEdit, FiTrash2 } from "react-icons/fi";

const dummyPortfolio = [
  { id: 1, title: "E-commerce Website", date: "2026-02-01" },
  { id: 2, title: "Landing Page Design", date: "2026-02-02" },
];

export default function PortfolioPage() {
  return (
    <div className="overflow-x-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-dark-color">Portfolio</h2>
        <a
          href="/admin/portfolio/create"
          className="bg-primary-color hover:bg-primary-color/80 text-white px-4 py-2 rounded"
        >
          + Add Portfolio
        </a>
      </div>

      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-primary-color text-white">
          <tr>
            <th className="py-3 px-6 text-left">Title</th>
            <th className="py-3 px-6 text-left">Date</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {dummyPortfolio.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-100">
              <td className="py-3 px-6">{item.title}</td>
              <td className="py-3 px-6">{item.date}</td>
              <td className="py-3 px-6 text-center flex justify-center gap-2">
                <button className="text-blue-600 hover:text-blue-800">
                  <FiEdit />
                </button>
                <button className="text-red-600 hover:text-red-800">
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
