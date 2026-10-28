"use client";

import { useEffect, useState, useMemo } from "react";
import {
  FiClock,
  FiPlus,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiSend,
  FiCalendar,
  FiMail,
  FiCheckCircle,
  FiAlertCircle,
  FiRefreshCw,
  FiX,
  FiPlay,
  FiPause,
  FiLayers,
} from "react-icons/fi";
import PageHeaderNav from "@/components/Admin/PageHeaderNav";
import { showSuccess, showError, confirmAction } from "@/utils/helpers/alertHelper";
import toast from "react-hot-toast";

const blogNavOptions = [
  { label: "All Blogs", href: "/admin/blogs" },
  { label: "Create Blog", href: "/admin/blogs/create" },
  { label: "Upload Reminders", href: "/admin/blogs/reminders" },
  { label: "Trashed Blogs", href: "/admin/blogs/trash" },
];

const DAYS_OF_WEEK = [
  { label: "Sun", value: 0 },
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
];

interface Reminder {
  _id: string;
  title: string;
  startDate: string;
  endDate: string;
  reminderTime: string;
  frequency: "daily" | "weekdays" | "weekly" | "custom_days";
  selectedDays: number[];
  recipients: string[];
  subject: string;
  notes?: string;
  isActive: boolean;
  lastSentAt?: string;
  history?: Array<{
    sentAt: string;
    status: "success" | "failed";
    recipients: string[];
    error?: string;
  }>;
  createdAt: string;
}

export default function BlogRemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive" | "expired">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [activeHistoryReminder, setActiveHistoryReminder] = useState<Reminder | null>(null);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    reminderTime: "09:00",
    frequency: "daily" as "daily" | "weekdays" | "weekly" | "custom_days",
    selectedDays: [1] as number[],
    recipients: "",
    subject: "Reminder: Time to publish a new blog post! ✍️",
    notes: "",
    isActive: true,
  });

  const [saving, setSaving] = useState(false);
  const [sendingTestId, setSendingTestId] = useState<string | null>(null);
  const [runningCron, setRunningCron] = useState(false);

  // Fetch Reminders
  const fetchReminders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/blogs/reminders`);
      const data = await res.json();
      if (data.success) {
        setReminders(data.data || []);
      } else {
        toast.error(data.message || "Failed to load reminders");
      }
    } catch (err: any) {
      toast.error("Network error fetching reminders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  // Filtered list
  const filteredReminders = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    return reminders.filter((item) => {
      // Search
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        !searchTerm ||
        item.title.toLowerCase().includes(searchLower) ||
        item.subject.toLowerCase().includes(searchLower) ||
        (item.notes && item.notes.toLowerCase().includes(searchLower)) ||
        item.recipients.some((r) => r.toLowerCase().includes(searchLower));

      if (!matchesSearch) return false;

      // Status
      const end = new Date(item.endDate).getTime();
      const isExpired = end < todayStart;

      if (filterStatus === "active") return item.isActive && !isExpired;
      if (filterStatus === "inactive") return !item.isActive;
      if (filterStatus === "expired") return isExpired;

      return true;
    });
  }, [reminders, filterStatus, searchTerm]);

  // Metrics
  const metrics = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    const total = reminders.length;
    const active = reminders.filter(
      (r) => r.isActive && new Date(r.endDate).getTime() >= todayStart
    ).length;
    const inactive = reminders.filter((r) => !r.isActive).length;
    const totalSent = reminders.reduce(
      (acc, r) => acc + (r.history?.filter((h) => h.status === "success").length || 0),
      0
    );

    return { total, active, inactive, totalSent };
  }, [reminders]);

  // Handle open modal for create
  const handleOpenCreate = () => {
    setEditingReminder(null);
    const today = new Date().toISOString().split("T")[0];
    const oneMonthLater = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];

    setFormData({
      title: "",
      startDate: today,
      endDate: oneMonthLater,
      reminderTime: "09:00",
      frequency: "daily",
      selectedDays: [1, 3, 5],
      recipients: "",
      subject: "Reminder: Time to publish a new blog post! ✍️",
      notes: "",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  // Handle open modal for edit
  const handleOpenEdit = (reminder: Reminder) => {
    setEditingReminder(reminder);
    setFormData({
      title: reminder.title,
      startDate: new Date(reminder.startDate).toISOString().split("T")[0],
      endDate: new Date(reminder.endDate).toISOString().split("T")[0],
      reminderTime: reminder.reminderTime || "09:00",
      frequency: reminder.frequency || "daily",
      selectedDays: reminder.selectedDays || [1],
      recipients: (reminder.recipients || []).join(", "),
      subject: reminder.subject || "Reminder: Time to publish a new blog post! ✍️",
      notes: reminder.notes || "",
      isActive: reminder.isActive,
    });
    setIsModalOpen(true);
  };

  // Toggle selected day in custom frequency
  const toggleDay = (dayVal: number) => {
    setFormData((prev) => {
      const exists = prev.selectedDays.includes(dayVal);
      const newDays = exists
        ? prev.selectedDays.filter((d) => d !== dayVal)
        : [...prev.selectedDays, dayVal].sort();
      return { ...prev, selectedDays: newDays.length ? newDays : [dayVal] };
    });
  };

  // Submit create or edit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Please enter a reminder title");
      return;
    }

    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      toast.error("End date cannot be earlier than start date");
      return;
    }

    try {
      setSaving(true);
      const url = editingReminder
        ? `/api/admin/blogs/reminders/${editingReminder._id}`
        : `/api/admin/blogs/reminders`;
      const method = editingReminder ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recipients: formData.recipients
            .split(",")
            .map((r) => r.trim())
            .filter(Boolean),
        }),
      });

      const data = await res.json();
      if (data.success) {
        showSuccess(
          editingReminder ? "Updated!" : "Created!",
          data.message || "Reminder schedule saved successfully."
        );
        setIsModalOpen(false);
        fetchReminders();
      } else {
        showError("Failed", data.message || "Could not save reminder");
      }
    } catch (err: any) {
      showError("Error", "Network error occurred while saving reminder");
    } finally {
      setSaving(false);
    }
  };

  // Toggle Active / Inactive
  const handleToggleActive = async (reminder: Reminder) => {
    const updatedStatus = !reminder.isActive;
    try {
      const res = await fetch(`/api/admin/blogs/reminders/${reminder._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: updatedStatus }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(
          `Schedule ${updatedStatus ? "activated" : "paused"} successfully`
        );
        setReminders((prev) =>
          prev.map((r) =>
            r._id === reminder._id ? { ...r, isActive: updatedStatus } : r
          )
        );
      } else {
        toast.error(data.message || "Failed to update status");
      }
    } catch (err) {
      toast.error("Error updating reminder status");
    }
  };

  // Delete Reminder
  const handleDelete = async (id: string) => {
    const confirmed = await confirmAction(
      "Delete Reminder?",
      "Are you sure you want to delete this reminder schedule? This action cannot be undone.",
      "Yes, Delete"
    );

    if (!confirmed) return;

    try {
      const res = await fetch(`/api/admin/blogs/reminders/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Reminder deleted");
        setReminders((prev) => prev.filter((r) => r._id !== id));
      } else {
        showError("Delete Failed", data.message || "Could not delete reminder");
      }
    } catch (err) {
      showError("Error", "Network error occurred");
    }
  };

  // Send Test Email
  const handleSendTest = async (reminder: Reminder) => {
    try {
      setSendingTestId(reminder._id);
      const res = await fetch(`/api/admin/blogs/reminders/${reminder._id}/test`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success) {
        showSuccess(
          "Test Email Sent! 🚀",
          data.message || "Check your recipient inbox to view the email template."
        );
        fetchReminders(); // Refresh history
      } else {
        showError("Failed to Send", data.message || "Check email configuration.");
      }
    } catch (err: any) {
      showError("Error", "Failed to trigger test email");
    } finally {
      setSendingTestId(null);
    }
  };

  // Run Cron Check Now
  const handleTriggerCronNow = async () => {
    try {
      setRunningCron(true);
      const res = await fetch(`/api/cron/blog-reminder`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        const { checkedCount, dueCount, sentCount } = data.summary || {};
        showSuccess(
          "Cron Evaluated",
          `Checked ${checkedCount} active schedule(s). ${dueCount} due today, ${sentCount} reminder email(s) sent.`
        );
        fetchReminders();
      } else {
        showError("Cron Error", data.message || "Failed to execute cron check");
      }
    } catch (err) {
      showError("Error", "Network error running cron");
    } finally {
      setRunningCron(false);
    }
  };

  // Helper to format frequency
  const formatFrequencyLabel = (reminder: Reminder) => {
    if (reminder.frequency === "daily") return "Daily";
    if (reminder.frequency === "weekdays") return "Weekdays (Mon-Fri)";
    if (reminder.frequency === "weekly") {
      const dayNames = reminder.selectedDays
        ?.map((d) => DAYS_OF_WEEK.find((x) => x.value === d)?.label)
        .filter(Boolean);
      return `Weekly (${dayNames?.join(", ") || "Mon"})`;
    }
    if (reminder.frequency === "custom_days") {
      const dayNames = reminder.selectedDays
        ?.map((d) => DAYS_OF_WEEK.find((x) => x.value === d)?.label)
        .filter(Boolean);
      return `Custom (${dayNames?.join(", ") || "All"})`;
    }
    return reminder.frequency;
  };

  return (
    <div className="space-y-6">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#064268] to-[#0c5685] flex items-center justify-center text-white shadow-md shadow-[#064268]/20">
              <FiClock size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                Blog Upload Reminders
              </h1>
              <p className="text-sm text-gray-500">
                Automate scheduled email reminders so your team uploads blog posts consistently.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <PageHeaderNav options={blogNavOptions} currentHref="/admin/blogs/reminders" />

          {/* Trigger Cron Now */}
          <button
            onClick={handleTriggerCronNow}
            disabled={runningCron}
            title="Manually trigger cron evaluation right now"
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#064268] bg-blue-50/80 hover:bg-blue-100/80 border border-blue-200/60 rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-60"
          >
            <FiRefreshCw size={14} className={runningCron ? "animate-spin" : ""} />
            <span className="hidden sm:inline">Run Cron Check</span>
          </button>

          {/* Create Button */}
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#064268] to-[#0c5685] hover:from-[#053654] hover:to-[#09476f] rounded-xl transition-all shadow-sm shadow-[#064268]/25 hover:shadow-md active:scale-95"
          >
            <FiPlus size={16} />
            <span>Create Schedule</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#064268] flex items-center justify-center shrink-0">
            <FiLayers size={22} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Schedules</p>
            <p className="text-2xl font-bold text-gray-900 mt-0.5">{metrics.total}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <FiPlay size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Active</p>
            <p className="text-2xl font-bold text-emerald-600 mt-0.5">{metrics.active}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <FiPause size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Paused</p>
            <p className="text-2xl font-bold text-amber-600 mt-0.5">{metrics.inactive}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <FiMail size={22} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Emails Dispatched</p>
            <p className="text-2xl font-bold text-purple-700 mt-0.5">{metrics.totalSent}</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-gray-50 border border-gray-200/60 rounded-xl w-full md:w-auto overflow-x-auto">
          {(["all", "active", "inactive", "expired"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-all whitespace-nowrap ${
                filterStatus === status
                  ? "bg-white text-[#064268] font-semibold shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search reminders, recipients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all"
          />
        </div>
      </div>

      {/* Reminders List / Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-gray-400">
            <FiRefreshCw size={28} className="animate-spin mb-3 text-[#064268]" />
            <p className="text-sm font-medium">Loading reminder schedules...</p>
          </div>
        ) : filteredReminders.length === 0 ? (
          <div className="py-16 px-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#064268] mx-auto flex items-center justify-center mb-4">
              <FiClock size={28} />
            </div>
            <h3 className="text-base font-semibold text-gray-900">No reminder schedules found</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto mt-1 mb-5">
              {searchTerm || filterStatus !== "all"
                ? "Try adjusting your search query or status filter."
                : "Create your first reminder schedule to get automated email alerts when it's time to upload a blog."}
            </p>
            <button
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#064268] hover:bg-[#053654] rounded-xl transition-all"
            >
              <FiPlus size={16} />
              Create Reminder Schedule
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/70 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Schedule Title & Topic</th>
                  <th className="py-3.5 px-4">Period</th>
                  <th className="py-3.5 px-4">Timing & Frequency</th>
                  <th className="py-3.5 px-4">Recipients</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Last Sent</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {filteredReminders.map((reminder) => {
                  const now = new Date();
                  const end = new Date(reminder.endDate);
                  const isExpired = end < new Date(now.getFullYear(), now.getMonth(), now.getDate());

                  const formattedStart = new Date(reminder.startDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  });
                  const formattedEnd = new Date(reminder.endDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  });

                  return (
                    <tr
                      key={reminder._id}
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      {/* Title & Notes */}
                      <td className="py-4 px-5 max-w-xs">
                        <div className="font-semibold text-gray-900 group-hover:text-[#064268] transition-colors">
                          {reminder.title}
                        </div>
                        {reminder.notes && (
                          <p className="text-xs text-gray-500 truncate mt-0.5" title={reminder.notes}>
                            {reminder.notes}
                          </p>
                        )}
                        <div className="text-[11px] text-gray-400 mt-1">
                          Subj: {reminder.subject}
                        </div>
                      </td>

                      {/* Period */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                          <FiCalendar size={13} className="text-gray-400" />
                          <span>{formattedStart}</span>
                        </div>
                        <div className="text-[11px] text-gray-400 pl-4">to {formattedEnd}</div>
                      </td>

                      {/* Timing & Frequency */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-[#064268] text-xs font-semibold">
                          <FiClock size={12} />
                          <span>{reminder.reminderTime}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {formatFrequencyLabel(reminder)}
                        </div>
                      </td>

                      {/* Recipients */}
                      <td className="py-4 px-4 max-w-[200px]">
                        {reminder.recipients && reminder.recipients.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {reminder.recipients.map((email, idx) => (
                              <span
                                key={idx}
                                className="inline-block px-2 py-0.5 text-[11px] font-medium bg-gray-100 text-gray-700 rounded-md truncate max-w-[170px]"
                                title={email}
                              >
                                {email}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400 italic">Default Admin</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleActive(reminder)}
                            title={reminder.isActive ? "Click to Pause" : "Click to Activate"}
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                              reminder.isActive ? "bg-emerald-500" : "bg-gray-300"
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                reminder.isActive ? "translate-x-4" : "translate-x-0"
                              }`}
                            />
                          </button>
                          <span
                            className={`text-xs font-medium ${
                              isExpired
                                ? "text-gray-400"
                                : reminder.isActive
                                ? "text-emerald-700"
                                : "text-amber-600"
                            }`}
                          >
                            {isExpired ? "Expired" : reminder.isActive ? "Active" : "Paused"}
                          </span>
                        </div>
                      </td>

                      {/* Last Sent & History */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        {reminder.lastSentAt ? (
                          <button
                            onClick={() => {
                              setActiveHistoryReminder(reminder);
                              setIsHistoryModalOpen(true);
                            }}
                            className="text-left group/btn"
                          >
                            <div className="text-xs text-gray-700 font-medium group-hover/btn:text-[#064268] underline decoration-dotted">
                              {new Date(reminder.lastSentAt).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                              })}{" "}
                              at{" "}
                              {new Date(reminder.lastSentAt).toLocaleTimeString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                            <div className="text-[11px] text-gray-400">
                              {reminder.history?.length || 0} run(s) logged
                            </div>
                          </button>
                        ) : (
                          <span className="text-xs text-gray-400">Never</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {/* Send Test Email Button */}
                          <button
                            onClick={() => handleSendTest(reminder)}
                            disabled={sendingTestId === reminder._id}
                            title="Send test email now"
                            className="p-1.5 text-blue-600 hover:text-white hover:bg-blue-600 rounded-lg transition-colors border border-blue-200 hover:border-blue-600 disabled:opacity-50"
                          >
                            <FiSend
                              size={14}
                              className={sendingTestId === reminder._id ? "animate-pulse" : ""}
                            />
                          </button>

                          {/* Edit Button */}
                          <button
                            onClick={() => handleOpenEdit(reminder)}
                            title="Edit schedule"
                            className="p-1.5 text-gray-600 hover:text-[#064268] hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
                          >
                            <FiEdit size={14} />
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() => handleDelete(reminder._id)}
                            title="Delete schedule"
                            className="p-1.5 text-red-500 hover:text-white hover:bg-red-500 rounded-lg transition-colors border border-red-200 hover:border-red-500"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal: Create & Edit Schedule */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#064268] to-[#0c5685] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FiClock size={18} />
                <h3 className="font-bold text-base">
                  {editingReminder ? "Edit Reminder Schedule" : "Create Blog Reminder Schedule"}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg transition-colors"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 admin-scrollbar">
              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Schedule Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Weekly Tech Blog Upload Reminder"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all"
                />
              </div>

              {/* Start Date & End Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Start Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    End Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.endDate}
                    min={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all"
                  />
                </div>
              </div>

              {/* Reminder Time & Frequency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Reminder Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.reminderTime}
                    onChange={(e) => setFormData({ ...formData, reminderTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all"
                  />
                  <div className="flex gap-2 mt-1.5">
                    {["09:00", "14:00", "18:00"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setFormData({ ...formData, reminderTime: t })}
                        className="text-[11px] px-2 py-0.5 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Frequency
                  </label>
                  <select
                    value={formData.frequency}
                    onChange={(e: any) => setFormData({ ...formData, frequency: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all"
                  >
                    <option value="daily">Daily (Every Day)</option>
                    <option value="weekdays">Weekdays Only (Mon-Fri)</option>
                    <option value="weekly">Weekly (Specific Days)</option>
                    <option value="custom_days">Custom Days of Week</option>
                  </select>
                </div>
              </div>

              {/* Selected Days (if weekly or custom) */}
              {(formData.frequency === "weekly" || formData.frequency === "custom_days") && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Select Days to Send
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DAYS_OF_WEEK.map((d) => {
                      const selected = formData.selectedDays.includes(d.value);
                      return (
                        <button
                          key={d.value}
                          type="button"
                          onClick={() => toggleDay(d.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            selected
                              ? "bg-[#064268] text-white shadow-sm"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                          }`}
                        >
                          {d.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Recipients */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Recipient Email(s)
                </label>
                <input
                  type="text"
                  placeholder="e.g. content@example.com, writer@example.com"
                  value={formData.recipients}
                  onChange={(e) => setFormData({ ...formData, recipients: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all"
                />
                <p className="text-[11px] text-gray-400 mt-1">
                  Separate multiple emails with commas. Leave empty to send to the default admin email.
                </p>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Email Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all"
                />
              </div>

              {/* Notes / Instructions */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Notes & Suggested Topics (Included in Email)
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g., Focus on Next.js 15 features, Cloud AI integrations, or case studies."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#064268]/20 focus:border-[#064268] transition-all resize-none"
                />
              </div>

              {/* Active Toggle */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="isActiveCheck"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-4 h-4 text-[#064268] rounded border-gray-300 focus:ring-[#064268]"
                />
                <label htmlFor="isActiveCheck" className="text-sm font-medium text-gray-700 select-none">
                  Activate this schedule immediately
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#064268] to-[#0c5685] hover:from-[#053654] hover:to-[#09476f] rounded-xl transition-all shadow-md shadow-[#064268]/20 disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingReminder ? "Update Schedule" : "Create Schedule"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Execution History */}
      {isHistoryModalOpen && activeHistoryReminder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[80vh]">
            <div className="px-6 py-4 bg-gradient-to-r from-[#064268] to-[#0c5685] text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Execution History</h3>
                <p className="text-xs text-blue-100 truncate max-w-sm">
                  {activeHistoryReminder.title}
                </p>
              </div>
              <button
                onClick={() => setIsHistoryModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg transition-colors"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-3 admin-scrollbar">
              {activeHistoryReminder.history && activeHistoryReminder.history.length > 0 ? (
                activeHistoryReminder.history.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-gray-50 border border-gray-200/80 rounded-xl flex items-start gap-3"
                  >
                    <div className="mt-0.5">
                      {item.status === "success" ? (
                        <FiCheckCircle className="text-emerald-500" size={16} />
                      ) : (
                        <FiAlertCircle className="text-red-500" size={16} />
                      )}
                    </div>
                    <div className="flex-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-800 capitalize">
                          {item.status}
                        </span>
                        <span className="text-gray-400">
                          {new Date(item.sentAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-gray-600 mt-0.5">
                        Sent to: {item.recipients?.join(", ") || "Default Admin"}
                      </div>
                      {item.error && (
                        <div className="text-red-500 mt-1 font-mono text-[11px]">
                          Error: {item.error}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-gray-400 text-sm">
                  No execution logs recorded yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
