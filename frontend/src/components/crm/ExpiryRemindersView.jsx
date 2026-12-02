import { useState } from 'react';
import {
  Bell,
  Clock,
  AlertTriangle,
  AlertOctagon,
  Send,
  CheckCircle2,
  RefreshCw,
  Search,
} from 'lucide-react';

export default function ExpiryRemindersView({
  admissions = [],
  onSendReminder,
  onSendBulkReminders,
  autoReminderEnabled = true,
  onToggleAutoReminder,
  onRefresh,
  loading,
  waStatus,
}) {
  const [filterType, setFilterType] = useState('3days'); // 'all' | '7days' | '3days' | 'tomorrow' | 'expired'
  const [search, setSearch] = useState('');

  const computeDaysRemaining = (item) => {
    if (item.days_remaining !== undefined && item.days_remaining !== null) {
      return Number(item.days_remaining);
    }
    if (!item.validity_end) return 999;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(item.validity_end);
    expiry.setHours(0, 0, 0, 0);
    return Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  };

  // Filter logic based on days_remaining
  const categorized = admissions
    .map((item) => ({
      ...item,
      days_remaining: computeDaysRemaining(item),
    }))
    .filter((item) => {
      const days = item.days_remaining;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        item.student_name?.toLowerCase().includes(q) ||
        item.parent_name?.toLowerCase().includes(q) ||
        item.parent_phone?.includes(q);

      if (!matchesSearch) return false;

      if (filterType === 'tomorrow') return days >= 0 && days <= 1;
      if (filterType === '3days') return days >= 0 && days <= 3;
      if (filterType === '7days') return days >= 0 && days <= 7;
      if (filterType === 'expired') return days < 0;
      return days <= 14; // 'all' upcoming
    });

  const isWhatsAppConnected = waStatus?.status === 'connected';

  return (
    <div className="space-y-4">
      {/* Automatic + Manual Reminder Control Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#E8EDF3] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
              autoReminderEnabled
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                : 'bg-slate-100 text-slate-500 border border-slate-200'
            }`}
          >
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#172033]">Automatic Expiry Reminders</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  autoReminderEnabled
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {autoReminderEnabled ? 'AUTO ON' : 'AUTO OFF'}
              </span>
            </div>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              Automatically sends WhatsApp renewal reminders every hour for students expiring within 3 days.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => onToggleAutoReminder?.(!autoReminderEnabled)}
            disabled={loading}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              autoReminderEnabled
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                : 'bg-[#F8FAFC] text-[#64748B] border-[#E8EDF3] hover:text-[#172033]'
            }`}
          >
            {autoReminderEnabled ? 'Auto Reminder: ON' : 'Auto Reminder: OFF'}
          </button>

          <button
            type="button"
            onClick={() => onSendBulkReminders?.(categorized.map((r) => r.id))}
            disabled={loading || !isWhatsAppConnected || categorized.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold shadow-xs transition-colors disabled:opacity-40 cursor-pointer"
            title={
              !isWhatsAppConnected
                ? 'Link WhatsApp first to send manual reminders'
                : 'Send manual reminder to all students in the current list'
            }
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Reminder ({categorized.length})</span>
          </button>
        </div>
      </div>

      {/* Top Filter Buttons + Search */}
      <div className="bg-white p-4 rounded-xl border border-[#E8EDF3] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setFilterType('3days')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filterType === '3days'
                ? 'bg-[#4F46E5] text-white'
                : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#172033] border border-[#E8EDF3]'
            }`}
          >
            Expiring in ≤ 3 Days
          </button>
          <button
            onClick={() => setFilterType('tomorrow')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filterType === 'tomorrow'
                ? 'bg-[#4F46E5] text-white'
                : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#172033] border border-[#E8EDF3]'
            }`}
          >
            Expiring Tomorrow
          </button>
          <button
            onClick={() => setFilterType('7days')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filterType === '7days'
                ? 'bg-[#4F46E5] text-white'
                : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#172033] border border-[#E8EDF3]'
            }`}
          >
            Expiring in 7 Days
          </button>
          <button
            onClick={() => setFilterType('expired')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filterType === 'expired'
                ? 'bg-[#4F46E5] text-white'
                : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#172033] border border-[#E8EDF3]'
            }`}
          >
            Already Expired
          </button>
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filterType === 'all'
                ? 'bg-[#4F46E5] text-white'
                : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#172033] border border-[#E8EDF3]'
            }`}
          >
            All Upcoming
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student or phone..."
              className="pl-8 pr-3 py-1.5 rounded-lg border border-[#E8EDF3] bg-[#F8FAFC] text-xs text-[#172033] focus:outline-none focus:border-[#4F46E5]"
            />
          </div>
          <button
            onClick={onRefresh}
            className="p-2 rounded-lg border border-[#E8EDF3] text-slate-600 hover:text-[#172033] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            title="Refresh Reminders"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Reminders Table */}
      <div className="bg-white rounded-xl border border-[#E8EDF3] overflow-hidden">
        {categorized.length === 0 ? (
          <div className="py-16 text-center text-xs text-[#64748B]">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500 mb-2" />
            <p className="font-semibold text-sm text-[#172033]">No Subscriptions Matching Filter</p>
            <p className="mt-1">All student accounts under this filter are current and active.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E8EDF3] text-[#64748B] font-medium">
                <tr>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Program</th>
                  <th className="py-3 px-4">Parent WhatsApp</th>
                  <th className="py-3 px-4">Expiry Date</th>
                  <th className="py-3 px-4">Days Left</th>
                  <th className="py-3 px-4">Monthly Fee</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EDF3]">
                {categorized.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#172033]">
                      {row.student_name}
                    </td>
                    <td className="py-3.5 px-4 text-[#64748B]">{row.program}</td>
                    <td className="py-3.5 px-4">
                      <div className="text-[#172033]">{row.parent_name}</div>
                      <div className="text-[11px] text-[#64748B] font-mono">{row.parent_phone}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#172033]">
                      {new Date(row.validity_end).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          row.days_remaining < 0
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : row.days_remaining <= 1
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : row.days_remaining <= 3
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {row.days_remaining < 0
                          ? 'Expired'
                          : row.days_remaining === 0
                          ? 'Today'
                          : row.days_remaining === 1
                          ? 'Tomorrow'
                          : `${row.days_remaining} days`}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#172033]">
                      ₹{Number(row.amount).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {row.last_reminder_sent_at && (
                          <span
                            className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"
                            title={`Last reminded: ${new Date(row.last_reminder_sent_at).toLocaleString('en-IN')}`}
                          >
                            Reminded
                          </span>
                        )}
                        <button
                          onClick={() => onSendReminder(row.id)}
                          disabled={loading || !isWhatsAppConnected}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold shadow-xs transition-colors disabled:opacity-40 cursor-pointer"
                        >
                          <Send className="w-3 h-3" />
                          <span>Send Reminder</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
