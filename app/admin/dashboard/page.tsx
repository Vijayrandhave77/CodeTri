"use client";
import { useState } from "react";
import Card from "../components/Card";

const dummyContacts = [
  { id: 1, name: "John Doe", email: "john@example.com", message: "Hi, I need help." },
  { id: 2, name: "Jane Smith", email: "jane@example.com", message: "Interested in your services." },
];

const dummyPortfolio = [
  { id: 1, title: "E-commerce Website", tech: "MERN Stack" },
  { id: 2, title: "Landing Page Design", tech: "Next.js" },
  { id: 3, title: "Admin Panel", tech: "React + Tailwind" },
];

export default function DashboardPage() {
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);
  const [selectedPortfolio, setSelectedPortfolio] = useState<number[]>([]);

  const toggleAll = (data: any[], selected: number[], setSelected: any) => {
    if (selected.length === data.length) {
      setSelected([]);
    } else {
      setSelected(data.map((item) => item.id));
    }
  };

  const toggleOne = (id: number, selected: number[], setSelected: any) => {
    setSelected(
      selected.includes(id)
        ? selected.filter((item) => item !== id)
        : [...selected, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Blogs" value={12} gradient="linear-gradient(135deg,#033a69,#2563eb)" />
        <Card title="Portfolio Items" value={8} gradient="linear-gradient(135deg,#2563eb,#00b4d8)" />
        <Card title="Contact Messages" value={23} gradient="linear-gradient(135deg,#b0e0e9,#33cccc)" textColor="#222" />
        <Card title="Pending Approvals" value={5} gradient="linear-gradient(135deg,#ff9900,#ffcc33)" />
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-primary-color text-white">
              <tr>
                <th className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedContacts.length === dummyContacts.length}
                    onChange={() =>
                      toggleAll(dummyContacts, selectedContacts, setSelectedContacts)
                    }
                  />
                </th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Message</th>
              </tr>
            </thead>
            <tbody>
              {dummyContacts.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedContacts.includes(item.id)}
                      onChange={() =>
                        toggleOne(item.id, selectedContacts, setSelectedContacts)
                      }
                    />
                  </td>
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">{item.email}</td>
                  <td className="p-3">{item.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Portfolio Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-primary-color text-white">
              <tr>
                <th className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedPortfolio.length === dummyPortfolio.length}
                    onChange={() =>
                      toggleAll(dummyPortfolio, selectedPortfolio, setSelectedPortfolio)
                    }
                  />
                </th>
                <th className="p-3 text-left">Project</th>
                <th className="p-3 text-left">Technology</th>
              </tr>
            </thead>
            <tbody>
              {dummyPortfolio.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedPortfolio.includes(item.id)}
                      onChange={() =>
                        toggleOne(item.id, selectedPortfolio, setSelectedPortfolio)
                      }
                    />
                  </td>
                  <td className="p-3">{item.title}</td>
                  <td className="p-3">{item.tech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
