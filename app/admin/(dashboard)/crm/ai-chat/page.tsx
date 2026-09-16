"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, Plus, MessageSquare, Trash2, Menu, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AIChatPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [chatId, setChatId] = useState<string | null>(null);
  
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: 'assistant', content: "Hi! I'm your CRM AI Assistant powered by Gemini. How can I help you manage your leads today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false); // Mobile sidebar toggle

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadSessions = async () => {
    try {
      const res = await fetch('/api/admin/crm/ai/chat');
      const json = await res.json();
      if (json.success) {
        setSessions(json.data);
      }
    } catch (e) {
      console.error("Failed to load chat sessions");
    }
  };

  // Load a specific chat's history
  const loadChatHistory = async (id: string) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/crm/ai/chat?chatId=${id}`);
      const json = await res.json();
      if (json.success && json.data) {
        setChatId(id);
        const historyMessages = json.data.messages.map((m: any) => ({
          role: m.role,
          content: m.content
        }));
        setMessages(historyMessages);
      }
    } catch (e) {
      toast.error("Failed to load chat history");
    } finally {
      setLoading(false);
      setSidebarOpen(false); // Close sidebar on mobile
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleNewChat = () => {
    setChatId(null);
    setMessages([
      { role: 'assistant', content: "Hi! I'm your CRM AI Assistant powered by Gemini. How can I help you manage your leads today?" }
    ]);
    setSidebarOpen(false);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/crm/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chatId, message: userText })
      });
      const json = await res.json();
      
      if (json.success) {
        if (!chatId) {
          setChatId(json.data.chatId);
          loadSessions(); // Refresh sidebar to show new chat
        }
        setMessages(prev => [...prev, { role: 'assistant', content: json.data.message.content }]);
      } else {
        toast.error(json.error || "Failed to get AI response");
        setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error. Please try again." }]);
      }
    } catch (error) {
      toast.error("Error connecting to AI");
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col md:flex-row overflow-hidden rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white/80 backdrop-blur-xl">
      
      {/* Mobile Header Toggle */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-2 font-bold text-[#064268]">
          <Sparkles className="text-[#4DB7FF] w-5 h-5" /> AI Assistant
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-gray-500 bg-gray-50 rounded-lg">
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'block' : 'hidden'} md:flex flex-col w-full md:w-80 lg:w-96 border-r border-gray-100/80 bg-gray-50/50 absolute md:relative z-10 h-full md:h-auto`}>
        <div className="p-5 border-b border-gray-100">
          <button 
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 bg-[#064268] hover:bg-[#0a5a8c] text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-[#064268]/10"
          >
            <Plus size={18} /> New Chat Session
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-3 admin-scrollbar space-y-1">
          {sessions.length === 0 ? (
            <p className="text-center text-sm font-medium text-gray-400 mt-6">No previous chats.</p>
          ) : (
            sessions.map((session) => (
              <button
                key={session._id}
                onClick={() => loadChatHistory(session._id)}
                className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all ${chatId === session._id ? 'bg-[#4DB7FF]/10 text-[#064268] font-bold border border-[#4DB7FF]/20 shadow-sm' : 'hover:bg-white text-gray-600 font-medium border border-transparent hover:border-gray-100'}`}
              >
                <MessageSquare size={16} className={chatId === session._id ? 'text-[#4DB7FF]' : 'text-gray-400'} />
                <div className="flex-1 truncate text-sm">{session.title}</div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white/50">
        {/* Header */}
        <div className="hidden md:flex items-center justify-between px-8 py-5 border-b border-gray-100/80 bg-white/50">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-xl font-extrabold text-[#064268] tracking-tight flex items-center gap-2">
              <Sparkles className="text-[#4DB7FF] w-6 h-6" /> 
              {chatId ? sessions.find(s => s._id === chatId)?.title : 'New AI Session'}
            </h2>
            <div className="flex items-center gap-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#4DB7FF] shadow-[0_0_10px_rgba(77,183,255,0.5)]"></span>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest">Powered by Google Gemini</p>
            </div>
          </div>
        </div>

        {/* Messages list */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 admin-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 max-w-[95%] lg:max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md ${msg.role === 'user' ? 'bg-[#064268] text-white' : 'bg-gradient-to-br from-[#4DB7FF] to-blue-500 text-white'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div className={`p-5 rounded-2xl text-[15px] leading-relaxed shadow-sm font-medium ${msg.role === 'user' ? 'bg-[#064268] text-white rounded-tr-sm' : 'bg-white border border-gray-100/80 rounded-tl-sm text-gray-700'}`}>
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4DB7FF] to-blue-500 text-white flex items-center justify-center shrink-0 shadow-md">
                <Bot size={18} />
              </div>
              <div className="p-5 rounded-2xl bg-white border border-gray-100/80 rounded-tl-sm flex items-center gap-3 text-gray-500 font-bold text-sm shadow-sm">
                <Loader2 size={18} className="animate-spin text-[#4DB7FF]" /> Processing Request...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-gray-50/50 border-t border-gray-100">
          <form onSubmit={handleSend} className="relative flex items-center max-w-5xl mx-auto">
            <input 
              type="text" 
              value={input} 
              onChange={e => setInput(e.target.value)}
              placeholder="Ask the AI anything..." 
              className="w-full pl-6 pr-14 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4DB7FF]/50 focus:border-[#4DB7FF] bg-white text-[15px] font-medium text-[#064268] placeholder:text-gray-400 shadow-sm transition-all"
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={!input.trim() || loading}
              className="absolute right-3 p-2.5 bg-[#4DB7FF] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-500 transition-all shadow-md hover:shadow-lg"
            >
              <Send size={18} className="ml-0.5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
