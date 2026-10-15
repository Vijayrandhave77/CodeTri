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
    <div className="space-y-10 pb-10">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-extrabold text-[#064268] tracking-tight">Dashboard Overview</h2>
        <div className="flex items-center gap-3">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
          <p className="text-gray-500 text-sm font-medium">Welcome back, Administrator. Systems are running smoothly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        <Card title="Total Blogs" value={stats.blogs} />
        <Card title="Portfolio Items" value={stats.portfolio} />
        <Card title="Contact Messages" value={stats.contacts} />
        {/* Added a placeholder for visitor metrics to balance the grid if needed, or just keep 3 */}
        <Card title="System Performance" value="98%" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold text-[#064268] flex items-center gap-3">
              <div className="w-1.5 h-6 bg-[#4DB7FF] rounded-full"></div>
              Recent Inquiries
            </h3>
            <span className="bg-blue-50 text-blue-600 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-blue-100 shadow-sm">Real-time</span>
          </div>
          
          <div className="admin-table-container">
            <div className="overflow-x-auto admin-scrollbar">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="admin-th">Name</th>
                    <th className="admin-th">Email</th>
                    <th className="admin-th">Message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50/50">
                  {recentContacts.map((item) => (
                    <tr key={item._id} className="admin-tr">
                      <td className="admin-td text-[#064268] font-bold">{item.name}</td>
                      <td className="admin-td text-gray-500 font-medium">{item.email}</td>
                      <td className="admin-td text-gray-400 italic truncate max-w-[150px]">{item.message}</td>
                    </tr>
                  ))}
                  {recentContacts.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-6 py-10 text-center text-sm text-gray-400 font-medium">No new inquiries found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold text-[#064268] flex items-center gap-3">
              <div className="w-1.5 h-6 bg-emerald-400 rounded-full"></div>
              Recent Portfolio
            </h3>
            <span className="bg-emerald-50 text-emerald-600 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-emerald-100 shadow-sm">Syncing</span>
          </div>
          
          <div className="admin-table-container">
            <div className="overflow-x-auto admin-scrollbar">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="admin-th">Project</th>
                    <th className="admin-th">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50/50">
                  {recentPortfolio.map((item) => (
                    <tr key={item._id} className="admin-tr">
                      <td className="admin-td text-[#064268] font-bold">{item.name || item.title}</td>
                      <td className="admin-td">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg text-[11px] font-bold bg-[#4DB7FF]/10 text-[#4DB7FF] border border-[#4DB7FF]/20">
                          {item.shortDescription ? 'VERIFIED' : 'PENDING'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {recentPortfolio.length === 0 && (
                    <tr>
                      <td colSpan={2} className="px-6 py-10 text-center text-sm text-gray-400 font-medium">No portfolio items found.</td>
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
