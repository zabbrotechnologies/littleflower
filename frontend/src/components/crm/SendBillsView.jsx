import { Send, CheckCircle2, Clock, RefreshCw } from 'lucide-react';

export default function SendBillsView({
  admissions = [],
  waStatus,
  loading = false,
  onSendBill,
  onSendAllBills,
  onRefresh,
}) {
  const isConnected = waStatus?.status === 'connected';
  const pendingCount = admissions.filter((a) => !a.whatsapp_sent).length;

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="bg-white rounded-xl border border-[#E8EDF3] p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-[#172033]">Send Bills via WhatsApp</h2>
          <p className="text-xs text-[#64748B]">
            Green = Pending bill to send • Grey = Already sent. Send All uses anti-ban delays.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            className="p-2 rounded-lg border border-[#E8EDF3] text-[#64748B] hover:text-[#172033] hover:bg-slate-50 transition-colors cursor-pointer"
            title="Refresh Bills"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={onSendAllBills}
            disabled={loading || !isConnected || pendingCount === 0}
            title={
              !isConnected
                ? 'Connect WhatsApp first to send bills'
                : 'Send all pending bills via WhatsApp with anti-ban delay'
            }
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send All ({pendingCount})</span>
          </button>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-xl border border-[#E8EDF3] overflow-hidden">
        {admissions.length === 0 ? (
          <div className="py-16 text-center text-xs text-[#64748B]">
            <p className="font-semibold text-sm text-[#172033]">No bills found</p>
            <p className="mt-1">Create a new admission in Billing &amp; Admissions to see bills here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E8EDF3] text-[#64748B] font-medium">
                <tr>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Receipt No</th>
                  <th className="py-3 px-4">Parent / WhatsApp</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Send Bill</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EDF3]">
                {admissions.map((bill) => (
                  <tr key={bill.id} className="hover:bg-[#F8FAFC]/60 transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#172033]">{bill.student_name}</td>
                    <td className="py-3 px-4 text-[#64748B] font-mono">{bill.receipt_no}</td>
                    <td className="py-3 px-4">
                      <div className="text-[#172033] font-medium">{bill.parent_name}</div>
                      <div className="text-[#64748B] text-[11px]">{bill.parent_phone}</div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#172033]">₹{bill.amount}</td>
                    <td className="py-3 px-4">
                      {bill.whatsapp_sent ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 text-[11px] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Sent
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-amber-600 text-[11px] font-medium">
                          <Clock className="w-3.5 h-3.5" /> Pending
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onSendBill?.(bill.id)}
                        disabled={loading || !isConnected}
                        title={
                          !isConnected
                            ? 'Connect WhatsApp first'
                            : bill.whatsapp_sent
                            ? 'Bill already sent (click to resend)'
                            : 'Send Bill via WhatsApp'
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer ${
                          bill.whatsapp_sent
                            ? 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                            : 'bg-emerald-600 text-white hover:bg-emerald-700'
                        }`}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{bill.whatsapp_sent ? 'Sent' : 'Send Bill'}</span>
                      </button>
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
