"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Plus, Star, ExternalLink, ChevronLeft, ChevronRight, X, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LeadSearchPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search parameters
  const [searchTerm, setSearchTerm] = useState('');
  const [industry, setIndustry] = useState('');
  const [city, setCity] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLeads, setTotalLeads] = useState(0);

  // Manual Add Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '', website: '', email: '', phone: '', address: '', city: 'Mumbai', industry: 'Restaurants', rating: '4.0', googleMapsUrl: ''
  });
  const [creating, setCreating] = useState(false);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams({
        page: page.toString(),
        limit: '10',
        ...(searchTerm && { search: searchTerm }),
        ...(industry && { industry }),
        ...(city && { city }),
        ...(sourceFilter && { source: sourceFilter }),
      });
      
      const res = await fetch(`/api/admin/crm/leads?${query.toString()}`);
      const data = await res.json();
      if (data.success) {
        setLeads(data.data.leads);
        setTotalPages(data.data.totalPages);
        setTotalLeads(data.data.total);
      } else {
        toast.error("Failed to fetch leads");
      }
    } catch (error) {
      toast.error("Error fetching leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [page, searchTerm, industry, city, sourceFilter]);

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch('/api/admin/crm/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead)
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Lead added successfully");
        setModalOpen(false);
        setNewLead({ name: '', website: '', email: '', phone: '', address: '', city: 'Mumbai', industry: 'Restaurants', rating: '4.0', googleMapsUrl: '' });
        fetchLeads();
      } else {
        toast.error(json.error || "Failed to add lead");
      }
    } catch (err) {
      toast.error("An error occurred");
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lead? This will also delete all associated activities, emails, and audit reports.")) return;
    
    try {
      const res = await fetch(`/api/admin/crm/leads/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        toast.success("Lead deleted successfully");
        fetchLeads();
      } else {
        toast.error(json.error || "Failed to delete lead");
      }
    } catch (err) {
      toast.error("Error deleting lead");
    }
  };

  return (
    <div className="space-y-10 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-extrabold text-[#064268] tracking-tight">Lead Database</h2>
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 rounded-full bg-[#4DB7FF] shadow-[0_0_10px_rgba(77,183,255,0.5)]"></span>
            <p className="text-gray-500 text-sm font-medium">Search and filter through your compiled leads.</p>
          </div>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-[#064268] text-white px-5 py-2.5 rounded-xl hover:bg-[#0a5a8c] transition-all shadow-md font-semibold text-sm"
        >
          <Plus size={18} />
          <span>Add Lead</span>
        </button>
      </div>

      {/* Tabs for Source Filter */}
      <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
        <button onClick={() => setSourceFilter('')} className={`px-4 py-2 text-sm font-bold transition-all border-b-2 ${sourceFilter === '' ? 'border-[#4DB7FF] text-[#064268]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>All Leads</button>
        <button onClick={() => setSourceFilter('Manual')} className={`px-4 py-2 text-sm font-bold transition-all border-b-2 ${sourceFilter === 'Manual' ? 'border-[#4DB7FF] text-[#064268]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Manually Added</button>
        <button onClick={() => setSourceFilter('AI Generated')} className={`px-4 py-2 text-sm font-bold transition-all border-b-2 ${sourceFilter === 'AI Generated' ? 'border-[#4DB7FF] text-[#064268]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>AI Generated</button>
      </div>

      <div className="bg-white/80 backdrop-blur-xl p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4DB7FF] w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by business name..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] transition-all font-medium text-gray-700 placeholder:text-gray-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <input 
              type="text" 
              placeholder="Industry" 
              className="w-36 px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] transition-all font-medium text-gray-700 placeholder:text-gray-400"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            />
            <input 
              type="text" 
              placeholder="City" 
              className="w-32 px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] transition-all font-medium text-gray-700 placeholder:text-gray-400"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="admin-table-container">
        {loading ? (
          <div className="p-12 text-center text-[#064268] font-bold animate-pulse">Fetching records...</div>
        ) : leads.length === 0 ? (
          <div className="p-12 text-center text-gray-400 font-medium">No leads found matching your criteria.</div>
        ) : (
          <div className="overflow-x-auto admin-scrollbar">
            <table className="min-w-full">
              <thead>
                <tr>
                  <th className="admin-th">Business</th>
                  <th className="admin-th">Location</th>
                  <th className="admin-th">Status</th>
                  <th className="admin-th">Website</th>
                  <th className="admin-th">Rating</th>
                  <th className="admin-th text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50/50">
                {leads.map((lead) => {
                  const b = lead.business || {};
                  return (
                    <tr key={lead._id} className="admin-tr">
                      <td className="admin-td">
                        <div className="flex items-center gap-2">
                          <div className="font-bold text-[#064268]">{b.name || 'Unknown'}</div>
                          {lead.source === 'AI Generated' && (
                            <span className="bg-indigo-50 text-indigo-600 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border border-indigo-100 shadow-sm">AI Agent</span>
                          )}
                        </div>
                        <div className="text-gray-400 text-xs mt-0.5 font-medium uppercase tracking-wide">{b.industry || 'Unknown'}</div>
                      </td>
                      <td className="admin-td text-gray-500 font-medium">{b.city || 'Unknown'}</td>
                      <td className="admin-td">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg text-[11px] font-bold bg-[#4DB7FF]/10 text-[#4DB7FF] border border-[#4DB7FF]/20 uppercase tracking-widest">
                          {lead.status}
                        </span>
                      </td>
                      <td className="admin-td">
                        {b.website ? (
                          <a href={b.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-100 transition-colors uppercase tracking-widest">
                            Available <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span className="inline-flex items-center px-3 py-1 rounded-lg text-[11px] font-bold bg-rose-50 text-rose-600 border border-rose-100 uppercase tracking-widest">
                            Missing
                          </span>
                        )}
                      </td>
                      <td className="admin-td">
                        <div className="flex items-center gap-1.5">
                          <Star className="w-4 h-4 text-[#4DB7FF] fill-[#4DB7FF]" />
                          <span className="font-bold text-gray-700">{b.rating || 0}</span>
                        </div>
                      </td>
                      <td className="admin-td text-right space-x-3">
                        <Link href={`/admin/crm/search/${lead._id}`} className="inline-block px-4 py-2 bg-[#064268] text-white rounded-lg hover:bg-[#0a5a8c] transition-colors text-xs font-bold uppercase tracking-wider shadow-sm">
                          Inspect
                        </Link>
                        <button onClick={() => handleDeleteLead(lead._id)} className="inline-block p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-100">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Pagination */}
        {totalPages > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between rounded-b-2xl">
            <span className="text-sm font-bold text-gray-400">Page {page} of {totalPages} ({totalLeads} records)</span>
            <div className="flex gap-2">
              <button 
                disabled={page === 1} 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                className="p-2 border border-gray-200 rounded-lg bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-[#064268] transition-colors shadow-sm"
              >
                <ChevronLeft size={18} />
              </button>
              <button 
                disabled={page === totalPages} 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                className="p-2 border border-gray-200 rounded-lg bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-[#064268] transition-colors shadow-sm"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Manual Insert Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl p-8 w-full max-w-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-extrabold text-[#064268]">Add Business Lead Manually</h2>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleCreateLead} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Company Name</label>
                <input 
                  type="text" required placeholder="e.g. Apex Gyms"
                  className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] font-medium text-gray-700"
                  value={newLead.name}
                  onChange={e => setNewLead(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Website URL</label>
                <input 
                  type="url" placeholder="https://site.com"
                  className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] font-medium text-gray-700"
                  value={newLead.website}
                  onChange={e => setNewLead(prev => ({ ...prev, website: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Business Email</label>
                <input 
                  type="email" placeholder="hello@site.com"
                  className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] font-medium text-gray-700"
                  value={newLead.email}
                  onChange={e => setNewLead(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Phone</label>
                <input 
                  type="text" placeholder="+91 99999 88888"
                  className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] font-medium text-gray-700"
                  value={newLead.phone}
                  onChange={e => setNewLead(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">City</label>
                <input 
                  type="text" placeholder="Mumbai" required
                  className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] font-medium text-gray-700"
                  value={newLead.city}
                  onChange={e => setNewLead(prev => ({ ...prev, city: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Industry</label>
                <input 
                  type="text" placeholder="Restaurants" required
                  className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] font-medium text-gray-700"
                  value={newLead.industry}
                  onChange={e => setNewLead(prev => ({ ...prev, industry: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Google Rating</label>
                <input 
                  type="number" step="0.1" min="0" max="5" required
                  className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] font-medium text-gray-700"
                  value={newLead.rating}
                  onChange={e => setNewLead(prev => ({ ...prev, rating: e.target.value }))}
                />
              </div>

              <div className="md:col-span-2 flex justify-end gap-3 mt-4 pt-6 border-t border-gray-100">
                <button 
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2.5 bg-gray-100 rounded-xl text-gray-700 hover:bg-gray-200 font-bold transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={creating}
                  className="px-6 py-2.5 bg-[#064268] text-white rounded-xl hover:bg-[#0a5a8c] font-bold shadow-md disabled:opacity-50 transition-colors"
                >
                  {creating ? 'Inserting...' : 'Insert Lead'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
