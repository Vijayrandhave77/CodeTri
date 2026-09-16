"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, Star, Globe, Mail, CheckSquare, Clock, Sparkles, MessageCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function LeadDetailsPage() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('tasks');
  const [activeChannel, setActiveChannel] = useState('email');
  
  // New task form
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // AI Email
  const [emailType, setEmailType] = useState('cold_email');
  const [emailCustom, setEmailCustom] = useState('');
  const [generating, setGenerating] = useState(false);
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [emailId, setEmailId] = useState('');
  const [sendingEmail, setSendingEmail] = useState(false);

  // AI WhatsApp
  const [whatsappType, setWhatsappType] = useState('intro');
  const [whatsappCustom, setWhatsappCustom] = useState('');
  const [generatedWhatsapp, setGeneratedWhatsapp] = useState('');
  const [generatingWhatsapp, setGeneratingWhatsapp] = useState(false);
  const [loggingWhatsapp, setLoggingWhatsapp] = useState(false);

  // AI Audit
  const [scanningWebsite, setScanningWebsite] = useState(false);

  const fetchLeadDetails = async () => {
    try {
      const res = await fetch(`/api/admin/crm/leads/${id}`);
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      } else {
        toast.error("Failed to load lead details");
      }
    } catch (e) {
      toast.error("Error loading lead");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeadDetails();
  }, [id]);

  // Tasks Handlers
  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    try {
      const res = await fetch('/api/admin/crm/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTaskTitle, lead: id })
      });
      if (res.ok) {
        setNewTaskTitle('');
        toast.success("Task added");
        fetchLeadDetails();
      }
    } catch (error) {
      toast.error("Error adding task");
    }
  };

  const handleCompleteTask = async (taskId: string, currentStatus: string) => {
    try {
      await fetch(`/api/admin/crm/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: currentStatus === 'pending' ? 'completed' : 'pending' })
      });
      fetchLeadDetails();
    } catch (error) {
      toast.error("Error updating task");
    }
  };

  // Email Handlers
  const handleGenerateEmail = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/admin/crm/ai/generate-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: id,
          businessName: data.lead.business.name,
          industry: data.lead.business.industry,
          type: emailType,
          customPoints: emailCustom
        })
      });
      const json = await res.json();
      if (json.success) {
        setEmailSubject(json.data.subject);
        setEmailBody(json.data.body);
        setEmailId(json.data._id);
        toast.success("AI Email Drafted");
        fetchLeadDetails();
      } else {
        toast.error(json.error || "Generation failed");
      }
    } catch (error) {
      toast.error("Error generating email");
    } finally {
      setGenerating(false);
    }
  };

  const handleSendEmail = async () => {
    if (!emailId) return;
    setSendingEmail(true);
    try {
      const res = await fetch('/api/admin/crm/emails/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailId })
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Email sent successfully!");
        setEmailSubject('');
        setEmailBody('');
        setEmailId('');
        fetchLeadDetails();
      } else {
        toast.error("Failed to send email");
      }
    } catch (error) {
      toast.error("Error sending email");
    } finally {
      setSendingEmail(false);
    }
  };

  // WhatsApp Handlers
  const handleGenerateWhatsapp = async () => {
    setGeneratingWhatsapp(true);
    setGeneratedWhatsapp('');
    try {
      const res = await fetch(`/api/admin/crm/ai/whatsapp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: id, type: whatsappType, customPoints: whatsappCustom })
      });
      const json = await res.json();
      if (json.success) {
        setGeneratedWhatsapp(json.data.message);
      } else {
        toast.error(json.error || 'Error generating WhatsApp pitch');
      }
    } catch (err) {
      toast.error('Error generating WhatsApp pitch');
    } finally {
      setGeneratingWhatsapp(false);
    }
  };

  const handleLaunchWhatsapp = async () => {
    const phone = data?.lead?.business?.phone;
    if (!phone) {
      toast.error('This business does not have a phone number configured.');
      return;
    }
    setLoggingWhatsapp(true);
    try {
      let formattedPhone = phone.replace(/\D/g, '');
      if (formattedPhone.length === 10) {
        formattedPhone = '91' + formattedPhone; // Assuming India for now based on reference project
      }
      
      const message = generatedWhatsapp || `Hi ${data.lead.business.name}, I would love to connect!`;

      // Log in backend CRM
      await fetch(`/api/admin/crm/ai/whatsapp/log`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: id, message })
      });

      fetchLeadDetails();

      // Open WhatsApp Web/App
      const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    } catch (err) {
      toast.error('Error launching WhatsApp');
    } finally {
      setLoggingWhatsapp(false);
    }
  };

  // Audit Handler
  const handleRunAudit = async () => {
    setScanningWebsite(true);
    try {
      const res = await fetch(`/api/admin/crm/ai/audit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: id })
      });
      const json = await res.json();
      if (json.success) {
        toast.success("AI Audit Completed!");
        fetchLeadDetails();
      } else {
        toast.error(json.error || 'Error running audit');
      }
    } catch (err) {
      toast.error('Error running audit');
    } finally {
      setScanningWebsite(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-[#064268] font-bold animate-pulse">Loading lead profile...</div>;
  if (!data || !data.lead) return <div className="p-12 text-center text-red-500 font-bold">Lead not found</div>;

  const { lead, tasks, activities, emails, analysis } = data;
  const b = lead.business;

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex items-center gap-5">
        <Link href="/admin/crm/search" className="p-3 bg-white border border-gray-100 hover:bg-gray-50 rounded-xl transition-all shadow-sm group">
          <ArrowLeft className="w-5 h-5 text-[#064268] group-hover:-translate-x-1 transition-transform" />
        </Link>
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-extrabold text-[#064268] tracking-tight">{b.name}</h2>
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
            <p className="text-gray-500 text-sm font-medium">{b.industry} • {b.city}</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-3">
          {analysis && (
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm ${analysis.opportunityScore > 75 ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : analysis.opportunityScore > 40 ? 'bg-yellow-50 text-yellow-600 border border-yellow-200' : 'bg-red-50 text-red-600 border border-red-200'}`}>
              Score: {analysis.opportunityScore}
            </span>
          )}
          <span className="bg-[#4DB7FF]/10 text-[#4DB7FF] border border-[#4DB7FF]/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
            {lead.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col - Info */}
        <div className="space-y-6">
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-gray-100/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <h3 className="text-xl font-bold text-[#064268] flex items-center gap-3 mb-6">
              <div className="w-1.5 h-6 bg-[#4DB7FF] rounded-full"></div>
              Business Info
            </h3>
            <div className="space-y-4 text-sm font-medium">
              <div className="flex items-center gap-3 text-gray-600">
                <Globe className="w-5 h-5 text-[#4DB7FF]" />
                {b.website ? <a href={b.website} target="_blank" className="text-[#064268] hover:text-[#4DB7FF] transition-colors">{b.website}</a> : <span className="text-gray-400 italic">No website available</span>}
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Star className="w-5 h-5 text-[#4DB7FF] fill-[#4DB7FF]" />
                <span><strong className="text-[#064268] text-base">{b.rating}</strong> Rating ({b.userRatingsTotal || 0} reviews)</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MessageCircle className="w-5 h-5 text-[#4DB7FF]" />
                <span>{b.phone || <span className="text-gray-400 italic">No Phone Configured</span>}</span>
              </div>
              <div className="pt-4 border-t border-gray-100 mt-6">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2">Location</p>
                <p className="text-gray-600 leading-relaxed">{b.address || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col - Tabs */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-2xl border border-gray-100/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col h-[600px] overflow-hidden">
          {/* Tab Headers */}
          <div className="flex border-b border-gray-100 bg-gray-50/30 px-2 pt-2">
            <button onClick={() => setActiveTab('tasks')} className={`px-6 py-4 font-bold text-sm rounded-t-xl transition-all ${activeTab === 'tasks' ? 'bg-white text-[#064268] shadow-[0_-4px_10px_rgba(0,0,0,0.02)]' : 'text-gray-400 hover:text-[#064268] hover:bg-white/50'}`}>
              Tasks <span className="ml-2 bg-[#064268] text-white px-2 py-0.5 rounded-full text-[10px]">{tasks?.length || 0}</span>
            </button>
            <button onClick={() => setActiveTab('activities')} className={`px-6 py-4 font-bold text-sm rounded-t-xl transition-all ${activeTab === 'activities' ? 'bg-white text-[#064268] shadow-[0_-4px_10px_rgba(0,0,0,0.02)]' : 'text-gray-400 hover:text-[#064268] hover:bg-white/50'}`}>
              Timeline
            </button>
            <button onClick={() => setActiveTab('audit')} className={`px-6 py-4 font-bold text-sm rounded-t-xl transition-all flex items-center gap-2 ${activeTab === 'audit' ? 'bg-white text-indigo-500 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]' : 'text-gray-400 hover:text-indigo-500 hover:bg-white/50'}`}>
              AI Audit
            </button>
            <button onClick={() => setActiveTab('ai')} className={`px-6 py-4 font-bold text-sm rounded-t-xl transition-all flex items-center gap-2 ${activeTab === 'ai' ? 'bg-white text-[#4DB7FF] shadow-[0_-4px_10px_rgba(0,0,0,0.02)]' : 'text-gray-400 hover:text-[#4DB7FF] hover:bg-white/50'}`}>
              <Sparkles size={16}/> AI Outreach
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-8 admin-scrollbar">
            
            {activeTab === 'tasks' && (
              <div className="space-y-6">
                <form onSubmit={handleAddTask} className="flex gap-3">
                  <input 
                    type="text" 
                    value={newTaskTitle} 
                    onChange={(e) => setNewTaskTitle(e.target.value)} 
                    placeholder="Enter a new task..." 
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all" 
                  />
                  <button type="submit" className="bg-[#064268] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md hover:bg-[#0a5a8c] transition-all">
                    Add Task
                  </button>
                </form>
                <div className="space-y-3 mt-6">
                  {tasks?.map((t: any) => (
                    <div key={t._id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50/50 transition-colors group">
                      <button 
                        onClick={() => handleCompleteTask(t._id, t.status)} 
                        className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-all ${t.status === 'completed' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 group-hover:border-emerald-500'}`}
                      >
                        {t.status === 'completed' && <CheckSquare size={16} />}
                      </button>
                      <span className={`text-sm font-semibold transition-all ${t.status === 'completed' ? 'line-through text-gray-400' : 'text-[#064268]'}`}>
                        {t.title}
                      </span>
                    </div>
                  ))}
                  {(!tasks || tasks.length === 0) && <p className="text-sm font-medium text-gray-400 text-center py-10">No pending tasks.</p>}
                </div>
              </div>
            )}

            {activeTab === 'activities' && (
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#4DB7FF]/30 before:to-transparent">
                {activities?.map((a: any) => (
                  <div key={a._id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-[#064268] text-white shadow-lg shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                      <Clock size={18} />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-5 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-[#4DB7FF] text-xs uppercase tracking-widest">{a.type.replace('_', ' ')}</span>
                        <time className="text-xs font-semibold text-gray-400">{new Date(a.createdAt).toLocaleDateString()}</time>
                      </div>
                      <div className="text-gray-600 text-sm font-medium leading-relaxed">{a.description}</div>
                    </div>
                  </div>
                ))}
                {(!activities || activities.length === 0) && <p className="text-sm font-medium text-gray-400 text-center py-10 relative z-10 bg-white">No activity logged.</p>}
              </div>
            )}

            {activeTab === 'audit' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-indigo-500" />
                    <h3 className="font-bold text-[#064268]">AI Website Opportunity Auditor</h3>
                  </div>
                  <button 
                    disabled={scanningWebsite}
                    onClick={handleRunAudit}
                    className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl flex items-center gap-2 transition-all shadow-md shadow-indigo-500/20 disabled:opacity-50 text-sm"
                  >
                    <span>{scanningWebsite ? 'Auditing with Gemini...' : 'Run AI Website Audit'}</span>
                  </button>
                </div>

                {analysis ? (
                  <div className="space-y-8">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center w-full md:w-1/3 relative overflow-hidden">
                        <div className="text-4xl font-extrabold text-[#064268] mb-1">{analysis.opportunityScore}</div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Opportunity Score</span>
                        <div className={`absolute bottom-0 left-0 w-full h-1.5 ${analysis.opportunityScore > 75 ? 'bg-emerald-500' : analysis.opportunityScore > 40 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                      </div>
                      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex-1">
                        <h4 className="font-bold text-sm text-[#064268] mb-3 uppercase tracking-wider">Audit Summary & Opportunities</h4>
                        <ul className="list-disc pl-5 space-y-2 text-gray-600 text-sm font-medium">
                          {analysis.reasons?.map((r: string, i: number) => <li key={i}>{r}</li>)}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50/50 rounded-2xl border border-gray-100 p-6">
                      <h4 className="font-bold text-[#064268] text-sm uppercase tracking-wider mb-4">Strategic Suggestions</h4>
                      <p className="text-gray-600 text-sm leading-relaxed font-medium">{analysis.suggestions}</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">Mobile Responsive</p>
                        <p className="font-bold text-[#064268]">{analysis.mobileResponsive ? 'Yes' : 'No'}</p>
                      </div>
                      <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">SEO Score</p>
                        <p className="font-bold text-[#064268]">{analysis.seoScore}/100</p>
                      </div>
                      <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">Speed</p>
                        <p className="font-bold text-[#064268]">{analysis.loadingSpeed}</p>
                      </div>
                      <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">SSL Certificate</p>
                        <p className="font-bold text-[#064268]">{analysis.sslCertificate ? 'Valid' : 'Missing'}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-12 bg-gray-50/50 border border-dashed border-gray-200 rounded-2xl">
                    <AlertCircle className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                    <p className="font-bold text-gray-500">No audit data available</p>
                    <p className="text-xs text-gray-400 mt-1 font-medium">Click the "Run AI Website Audit" button above to evaluate this business via Gemini.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-6">
                
                {/* Channel Toggle */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                  <div className="flex items-center gap-3 bg-gray-100 p-1.5 rounded-xl">
                    <button 
                      onClick={() => setActiveChannel('email')}
                      className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeChannel === 'email' ? 'bg-white text-[#064268] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      <Mail size={16} /> Email
                    </button>
                    <button 
                      onClick={() => setActiveChannel('whatsapp')}
                      className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeChannel === 'whatsapp' ? 'bg-emerald-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      <MessageCircle size={16} /> WhatsApp
                    </button>
                  </div>
                </div>

                {activeChannel === 'email' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                    <div className="relative overflow-hidden bg-gradient-to-br from-[#064268] to-[#0a5a8c] rounded-2xl p-8 text-white text-center shadow-xl">
                      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/5 blur-3xl"></div>
                      <Sparkles className="w-10 h-10 mx-auto mb-4 text-[#4DB7FF]" />
                      <h3 className="font-extrabold text-2xl tracking-tight">AI Email Generator</h3>
                      
                      <div className="max-w-md mx-auto space-y-4 my-6 text-left relative z-10">
                        <div>
                          <label className="text-[11px] font-bold text-blue-200 uppercase tracking-widest mb-1.5 block">Email Type</label>
                          <select 
                            value={emailType}
                            onChange={e => setEmailType(e.target.value)}
                            className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-sm font-medium text-white focus:outline-none focus:border-[#4DB7FF] appearance-none"
                          >
                            <option value="cold_email" className="text-gray-900">Cold Pitch</option>
                            <option value="follow_up" className="text-gray-900">Follow Up</option>
                            <option value="proposal_email" className="text-gray-900">Send Proposal</option>
                            <option value="reminder" className="text-gray-900">Unsigned Agreement Reminder</option>
                            <option value="thank_you" className="text-gray-900">Thank You Note</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-blue-200 uppercase tracking-widest mb-1.5 block">Custom Instructions (Optional)</label>
                          <textarea 
                            value={emailCustom}
                            onChange={e => setEmailCustom(e.target.value)}
                            placeholder="e.g. mention our 20% discount..."
                            className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-sm font-medium text-white placeholder:text-blue-200/50 focus:outline-none focus:border-[#4DB7FF] resize-y h-16"
                          />
                        </div>
                      </div>

                      <button 
                        onClick={handleGenerateEmail} 
                        disabled={generating}
                        className="bg-[#4DB7FF] text-[#064268] font-extrabold px-8 py-3.5 rounded-xl shadow-[0_0_20px_rgba(77,183,255,0.4)] hover:shadow-[0_0_30px_rgba(77,183,255,0.6)] hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0 flex items-center justify-center mx-auto gap-2"
                      >
                        {generating ? 'Drafting with Gemini...' : 'Generate AI Email'}
                      </button>
                    </div>

                    {(emailSubject || emailBody) && (
                      <div className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50 space-y-5 shadow-sm">
                        <div>
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 block">Subject</label>
                          <input type="text" value={emailSubject} onChange={e => setEmailSubject(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl bg-white text-sm font-semibold text-[#064268] focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] transition-all" />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 block">Message Body</label>
                          <textarea value={emailBody} onChange={e => setEmailBody(e.target.value)} rows={8} className="w-full p-4 border border-gray-200 rounded-xl bg-white text-sm font-medium text-gray-700 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] transition-all resize-y" />
                        </div>
                        <button 
                          onClick={handleSendEmail}
                          disabled={sendingEmail}
                          className="w-full bg-blue-600 text-white font-extrabold py-3.5 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-500/20"
                        >
                          <Mail size={18} /> {sendingEmail ? 'Transmitting Email...' : 'Send Live Email'}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeChannel === 'whatsapp' && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-gray-50/50 border border-gray-100 rounded-2xl p-6 space-y-5">
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Message Type</label>
                        <select 
                          value={whatsappType}
                          onChange={e => setWhatsappType(e.target.value)}
                          className="w-full p-3 border border-gray-200 rounded-xl bg-white text-sm font-medium text-[#064268] focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF]"
                        >
                          <option value="intro">Cold Introduction</option>
                          <option value="followup">Follow Up</option>
                          <option value="audit_results">Audit Results Pitch</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Custom Instructions (Optional)</label>
                        <textarea 
                          placeholder="e.g. keep it super short, conversational tone..."
                          value={whatsappCustom}
                          onChange={e => setWhatsappCustom(e.target.value)}
                          className="w-full p-3 border border-gray-200 rounded-xl bg-white text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] h-20 resize-y"
                        />
                      </div>

                      <button 
                        disabled={generatingWhatsapp}
                        onClick={handleGenerateWhatsapp}
                        className="w-full py-3.5 bg-[#064268] hover:bg-[#0a5a8c] text-white font-extrabold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {generatingWhatsapp ? 'Generating Pitch...' : 'Generate AI WhatsApp Pitch'}
                      </button>
                    </div>

                    {generatedWhatsapp && (
                      <div className="border border-emerald-100 rounded-2xl p-6 bg-emerald-50/30 space-y-5 shadow-sm">
                        <div>
                          <label className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 block">Generated Pitch</label>
                          <textarea
                            rows={5}
                            value={generatedWhatsapp}
                            onChange={e => setGeneratedWhatsapp(e.target.value)}
                            className="w-full p-4 border border-emerald-200 rounded-xl bg-white text-sm font-medium text-gray-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500"
                          />
                        </div>

                        {!b.phone ? (
                          <div className="p-4 bg-red-50 text-red-500 rounded-xl text-sm text-center font-bold border border-red-100">
                            This lead has no business phone number configured. WhatsApp outreach is disabled.
                          </div>
                        ) : (
                          <button 
                            disabled={loggingWhatsapp}
                            onClick={handleLaunchWhatsapp}
                            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-xl text-sm shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                          >
                            <MessageCircle size={18} />
                            <span>{loggingWhatsapp ? 'Opening WhatsApp...' : 'Start WhatsApp Chat'}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
                
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
