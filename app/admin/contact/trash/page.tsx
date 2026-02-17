"use client";

import { FiRotateCcw, FiTrash2 } from "react-icons/fi";

const trashContacts = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    deletedAt: "2026-02-01",
  },
];

export default function ContactTrashPage() {
  return (
    <div className="overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-6 text-dark-color">
        Contact Trash
      </h2>

      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead className="bg-primary-color text-white">
          <tr>
            <th className="py-3 px-4">
              <input type="checkbox" />
            </th>
            <th className="py-3 px-6 text-left">Name</th>
            <th className="py-3 px-6 text-left">Email</th>
            <th className="py-3 px-6 text-left">Deleted At</th>
            <th className="py-3 px-6 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {trashContacts.map((item) => (
            <tr key={item.id} className="border-b last:border-b-0 hover:bg-red-50">
              <td className="px-4 text-center">
                <input type="checkbox" />
              </td>
              <td className="py-3 px-6">{item.name}</td>
              <td className="py-3 px-6">{item.email}</td>
              <td className="py-3 px-6">{item.deletedAt}</td>
              <td className="py-3 px-6 flex justify-center gap-3">
                <button className="text-green-600">
                  <FiRotateCcw />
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
