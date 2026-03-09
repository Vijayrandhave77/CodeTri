"use client";
import Card from "../../components/Card";

import { useEffect, useState } from "react";
import BasicProvider from "@/utils/BasicProvider";

export default function DashboardPage() {
  const [stats, setStats] = useState({ blogs: 0, portfolio: 0, contacts: 0 });
  const [recentContacts, setRecentContacts] = useState<any[]>([]);
  const [recentPortfolio, setRecentPortfolio] = useState<any[]>([]);
  const basicProvider: any = BasicProvider();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const blogsRes = await basicProvider.getMethod("/api/blog");
        const blogsCount = blogsRes?.data?.totalData
        const portRes: any = await basicProvider.getMethod("/api/portfolio");
        const portCount = portRes?.data?.totalData;
        const portfolioData = portRes?.data?.data
        setRecentPortfolio(portfolioData?.slice(0, 3));

        const contactRes: any = await basicProvider.getMethod("/api/contact");
        const contactCount = contactRes?.data?.totalData;
        const contactsData = contactRes?.data?.data;
        setRecentContacts(contactsData?.slice(0, 4));

        setStats({
          blogs: blogsCount,
          portfolio: portCount,
          contacts: contactCount,
        });
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      }
    };
    fetchDashboardData();
  }, []);
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Dashboard Overview</h2>
        <p className="text-gray-500 mt-1 text-sm">Welcome back! Here's what's happening today.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Blogs" value={stats.blogs} />
        <Card title="Portfolio Items" value={stats.portfolio} />
        <Card title="Contact Messages" value={stats.contacts} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            Recent Inquiries
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">New</span>
          </h3>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-[#fcfdfd]">
                  <tr>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Name</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Email</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Message</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {recentContacts.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{item.name}</td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">{item.email}</td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-[150px]">{item.message}</td>
                    </tr>
                  ))}
                  {recentContacts.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-5 py-4 text-center text-sm text-gray-500">No new inquiries</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            Recent Portfolio
            <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">Active</span>
          </h3>
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-[#fcfdfd]">
                  <tr>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Project</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 tracking-wider border-b border-gray-200">Technology</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {recentPortfolio.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">{item.name || item.title}</td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {item.shortDescription ? 'Details provided' : 'No description'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {recentPortfolio.length === 0 && (
                    <tr>
                      <td colSpan={2} className="px-5 py-4 text-center text-sm text-gray-500">No portfolio items</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
