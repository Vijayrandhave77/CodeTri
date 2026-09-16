"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FolderKanban, Star, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CRMPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('new');

  const fetchCRMLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/crm/leads?limit=100');
      const data = await res.json();
      if (data.success) {
        setLeads(data.data.leads);
      } else {
        toast.error("Failed to fetch leads");
      }
    } catch (e) {
      console.error(e);
      toast.error("Error fetching leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCRMLeads();
  }, []);

  const pipelineStages = [
    { key: 'new', label: 'New Lead', color: 'border-t-blue-500 bg-blue-50/50' },
    { key: 'qualified', label: 'Qualified', color: 'border-t-indigo-500 bg-indigo-50/50' },
    { key: 'contacted', label: 'Contacted', color: 'border-t-yellow-500 bg-yellow-50/50' },
    { key: 'proposal_sent', label: 'Proposal Sent', color: 'border-t-purple-500 bg-purple-50/50' },
    { key: 'won', label: 'Won', color: 'border-t-emerald-500 bg-emerald-50/50' },
    { key: 'lost', label: 'Lost', color: 'border-t-red-500 bg-red-50/50' }
  ];

  const moveStage = async (leadId: string, currentStatus: string, direction: number) => {
    const currentIndex = pipelineStages.findIndex(s => s.key === currentStatus);
    const newIndex = currentIndex + direction;

    if (newIndex < 0 || newIndex >= pipelineStages.length) return;

    const newStatus = pipelineStages[newIndex].key;

    // Optimistically update
    setLeads(prev => prev.map(l => l._id === leadId ? { ...l, status: newStatus } : l));

    try {
      const res = await fetch(`/api/admin/crm/leads/${leadId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (!data.success) {
        toast.error(data.error || "Failed to update status");
        fetchCRMLeads(); // rollback on error
      } else {
        toast.success("Status updated");
      }
    } catch (e) {
      console.error(e);
      toast.error("Error updating status");
      fetchCRMLeads(); // rollback on error
    }
  };

  if (loading) {
    return <div className="space-y-4 animate-pulse p-6"><div className="h-10 w-44 bg-gray-200 rounded" /><div className="grid grid-cols-6 gap-4 h-96 bg-gray-100 rounded-xl border" /></div>;
  }

  return (
    <div className="space-y-6 text-sm h-[calc(100vh-6rem)] flex flex-col p-6">
      
      {/* Title */}
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-extrabold text-[#064268] tracking-tight flex items-center gap-3">
          <FolderKanban className="w-8 h-8 text-[#4DB7FF]" />
          Sales Pipeline
        </h2>
        <div className="flex items-center gap-3">
          <span className="flex h-2 w-2 rounded-full bg-[#4DB7FF] shadow-[0_0_10px_rgba(77,183,255,0.5)]"></span>
          <p className="text-gray-500 text-sm font-medium">Manage client discovery stages and outreach states in columns.</p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex overflow-x-auto border-b border-gray-200">
        <div className="flex gap-2 p-1">
          {pipelineStages.map((stage) => {
            const count = leads.filter(l => l.status === stage.key).length;
            const isActive = activeTab === stage.key;
            return (
              <button
                key={stage.key}
                onClick={() => setActiveTab(stage.key)}
                className={`px-5 py-3 text-sm font-bold rounded-t-xl transition-colors whitespace-nowrap flex items-center gap-2 border-b-4 ${
                  isActive 
                  ? 'border-[#4DB7FF] bg-white text-[#064268]' 
                  : 'border-transparent text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }`}
              >
                {stage.label}
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${isActive ? 'bg-[#064268] text-white' : 'bg-gray-200 text-gray-600'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Leads Table for Active Tab */}
      <div className="flex-1 overflow-y-auto pb-8 admin-table-container shadow-sm border border-gray-100/50 bg-white/80 backdrop-blur-xl rounded-2xl p-4">
        {(() => {
          const activeLeads = leads.filter(l => l.status === activeTab);
          
          if (activeLeads.length === 0) {
            return (
              <div className="py-20 text-center text-gray-400 font-medium italic border-2 border-dashed border-gray-100 rounded-xl">
                No leads currently in the {pipelineStages.find(s => s.key === activeTab)?.label} stage.
              </div>
            );
          }

          return (
            <div className="overflow-x-auto admin-scrollbar">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="admin-th">Business</th>
                    <th className="admin-th">Location</th>
                    <th className="admin-th">Rating</th>
                    <th className="admin-th text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50/50">
                  {activeLeads.map((lead) => {
                    const b = lead.business || { name: 'Unknown', industry: 'Unknown', city: 'Unknown', rating: 0 };
                    
                    return (
                      <tr key={lead._id} className="admin-tr">
                        <td className="admin-td">
                          <div className="flex items-center gap-2">
                            <div className="font-bold text-[#064268]">{b.name}</div>
                            {lead.isBookmarked && <Bookmark className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500 flex-shrink-0" />}
                          </div>
                          <div className="text-gray-400 text-xs mt-0.5 font-medium uppercase tracking-wide">{b.industry}</div>
                        </td>
                        <td className="admin-td text-gray-500 font-medium">{b.city}</td>
                        <td className="admin-td">
                          <div className="flex items-center gap-1.5">
                            <Star className="w-4 h-4 text-[#4DB7FF] fill-[#4DB7FF]" />
                            <span className="font-bold text-gray-700">{b.rating}</span>
                          </div>
                        </td>
                        <td className="admin-td text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button 
                              onClick={() => moveStage(lead._id, lead.status, -1)}
                              className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-colors disabled:opacity-30 disabled:hover:bg-gray-50 border border-transparent hover:border-gray-200"
                              title="Move to previous stage"
                              disabled={pipelineStages.findIndex(s => s.key === lead.status) === 0}
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <Link
                              href={`/admin/crm/search/${lead._id}`}
                              className="px-4 py-2 bg-[#064268] text-white rounded-lg hover:bg-[#0a5a8c] transition-colors text-xs font-bold uppercase tracking-wider shadow-sm"
                            >
                              Inspect
                            </Link>
                            <button 
                              onClick={() => moveStage(lead._id, lead.status, 1)}
                              className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-colors disabled:opacity-30 disabled:hover:bg-gray-50 border border-transparent hover:border-gray-200"
                              title="Move to next stage"
                              disabled={pipelineStages.findIndex(s => s.key === lead.status) === pipelineStages.length - 1}
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
