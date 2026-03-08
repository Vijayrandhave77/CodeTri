"use client";
import Card from "../../components/Card";

const dummyContacts = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    message: "Hi, I need help.",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    message: "Interested in your services.",
  },
];

const dummyPortfolio = [
  { id: 1, title: "E-commerce Website", tech: "MERN Stack" },
  { id: 2, title: "Landing Page Design", tech: "Next.js" },
  { id: 3, title: "Admin Panel", tech: "React + Tailwind" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Dashboard Overview</h2>
        <p className="text-gray-500 mt-1 text-sm">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Blogs" value={12} />
        <Card title="Portfolio Items" value={8} />
        <Card title="Contact Messages" value={23} />
        <Card title="Pending Approvals" value={5} />
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Preview */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            Recent Inquiries
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">New</span>
          </h3>
          <div className="admin-table-container">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="admin-th">Name</th>
                    <th className="admin-th">Email</th>
                    <th className="admin-th">Message</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {dummyContacts.map((item) => (
                    <tr key={item.id} className="admin-tr">
                      <td className="admin-td font-medium text-gray-900">{item.name}</td>
                      <td className="admin-td text-gray-500">{item.email}</td>
                      <td className="admin-td text-gray-500 truncate max-w-[150px]">{item.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Portfolio Preview */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            Recent Portfolio
            <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">Active</span>
          </h3>
          <div className="admin-table-container">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="admin-th">Project</th>
                    <th className="admin-th">Technology</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {dummyPortfolio.map((item) => (
                    <tr key={item.id} className="admin-tr">
                      <td className="admin-td font-medium text-gray-900">{item.title}</td>
                      <td className="admin-td">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {item.tech}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
