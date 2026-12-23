'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { Modal } from '@inf/components/ui/Modal';
import { demoStore } from '@inf/data/demoStore';
import {
  Wallet,
  TrendingUp,
  Clock,
  CheckCircle2,
  Download,
  FileText,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Building,
  Receipt,
  Info,
  HelpCircle,
} from 'lucide-react';
import type { PaymentRecord } from '@inf/types';

export default function EarningsPage() {
  const [payments] = useState<PaymentRecord[]>(demoStore.getEarnings());
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentRecord | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const bookings = demoStore.getBookings();
  const totalConfirmed = bookings.reduce((acc, b) => acc + (b.confirmedFee || 0), 0);
  const totalPaid = payments
    .filter((p) => p.status === 'paid')
    .reduce((acc, curr) => acc + curr.amount, 0);
  const totalProcessing = payments
    .filter((p) => p.status === 'processing')
    .reduce((acc, curr) => acc + curr.amount, 0);
  const totalPending = payments
    .filter((p) => p.status === 'pending')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const handleSimulateDownload = (p: PaymentRecord) => {
    setSelectedReceipt(p);
  };

  const handleConfirmDownload = () => {
    if (!selectedReceipt) return;
    const ref = selectedReceipt.transactionReference || selectedReceipt.id;
    setDownloadSuccess(`Payment voucher #${ref} ready.`);
    setTimeout(() => {
      setSelectedReceipt(null);
      setDownloadSuccess(null);
    }, 2000);
  };

  return (
    <InfluencerLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
              <FileText className="h-3.5 w-3.5" /> Earnings &amp; Settlements
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Earnings &amp; Payments
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            Review agreed fixed collaboration fees, milestone payment schedules, and settlement statuses.
          </p>
        </div>

        {/* Architecture Open Decision Notice */}
        <div className="bg-amber-50/80 p-4 rounded-xl border border-amber-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-600 text-white shrink-0">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-950">
                Architecture Status: Payment Processing Method is OPEN
              </h4>
              <p className="text-xs text-amber-900/90 mt-0.5 leading-relaxed">
                As documented in Section 13 &amp; 20 of the product architecture, whether clients pay influencers directly or through a platform-integrated payment provider remains an open business decision. The platform does not assume escrow, automatic split payouts, or platform-held funds without approved business confirmation.
              </p>
            </div>
          </div>
          <div className="shrink-0 text-xs text-amber-900 font-semibold bg-white/90 px-3 py-1.5 rounded-lg border border-amber-300">
            Open Business Decision
          </div>
        </div>

        {/* 4 Financial Stat Cards (Clearly Identified Demonstration Data) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Confirmed Value */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Agreed Fee
              </span>
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <TrendingUp className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900">
              ₹{totalConfirmed.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">From agreed booking terms</p>
          </div>

          {/* Paid */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Recorded Paid
              </span>
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-emerald-600">
              ₹{totalPaid.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Settled milestone record (Demo)</p>
          </div>

          {/* Processing */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Processing
              </span>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <Clock className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-amber-600">
              ₹{totalProcessing.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Awaiting client payment confirmation</p>
          </div>

          {/* Scheduled / Pending */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Upcoming Milestones
              </span>
              <div className="p-2 bg-slate-50 text-slate-600 rounded-lg">
                <Wallet className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-700">
              ₹{totalPending.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Scheduled per agreement terms</p>
          </div>
        </div>

        {/* Milestone Payment Records Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Milestone Payment Records</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Milestone schedules and payment statuses based on agreed booking terms.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                  <th className="py-3.5 px-6">Milestone &amp; Campaign</th>
                  <th className="py-3.5 px-6">Agreed Amount</th>
                  <th className="py-3.5 px-6">Payment Status</th>
                  <th className="py-3.5 px-6">Due / Paid Date</th>
                  <th className="py-3.5 px-6">Reference ID</th>
                  <th className="py-3.5 px-6 text-right">Voucher</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400 text-xs">
                      No payment records or milestone payouts recorded yet.
                    </td>
                  </tr>
                ) : (
                  payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-900 text-sm">{p.milestoneDescription}</div>
                      <div className="text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <span>Booking ID: <code className="font-mono text-purple-600">{p.bookingId}</code></span>
                        <span>•</span>
                        <Link
                          href={`/collaborations/${p.bookingId}`}
                          className="text-purple-600 hover:underline inline-flex items-center gap-0.5"
                        >
                          Workspace <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-900 text-sm">
                        ₹{p.amount.toLocaleString('en-IN')}
                      </div>
                      <span className="text-[10px] text-slate-500 uppercase">{p.currency}</span>
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="py-4 px-6">
                      {p.paidAt ? (
                        <div>
                          <div className="font-semibold text-slate-800">
                            {new Date(p.paidAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </div>
                          <span className="text-[10px] text-emerald-600 font-medium">Payment Recorded</span>
                        </div>
                      ) : (
                        <div>
                          <div className="text-slate-600 font-medium">
                            {p.dueDate
                              ? new Date(p.dueDate).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                })
                              : 'Upon Milestone Sign-off'}
                          </div>
                          <span className="text-[10px] text-slate-500">Scheduled</span>
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6 font-mono text-slate-700">
                      {p.transactionReference ? (
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] text-slate-800">
                          {p.transactionReference}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic">Pending settlement</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right">
                      {p.status === 'paid' ? (
                        <button
                          onClick={() => handleSimulateDownload(p)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium transition"
                        >
                          <Receipt className="h-3.5 w-3.5 text-purple-600" /> View Voucher
                        </button>
                      ) : (
                        <span className="text-slate-400 text-xs italic">Available upon payout</span>
                      )}
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payout Destination & Tax Invoicing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building className="h-5 w-5 text-purple-600" />
                <h3 className="font-bold text-slate-900">Payout Destination</h3>
              </div>
              <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                Not Configured
              </span>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-dashed border-slate-300 space-y-2 text-xs text-slate-600">
              <p className="leading-relaxed">
                Bank account, UPI ID, or payment provider details will appear here once configured under confirmed platform settlement rules.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                <h3 className="font-bold text-slate-900">Tax &amp; Invoicing</h3>
              </div>
              <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                Pending Setup
              </span>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-dashed border-slate-300 space-y-2 text-xs text-slate-600">
              <p className="leading-relaxed">
                Tax compliance, PAN/GST records, and invoice generation will be configured according to your confirmed billing entity workflow.
              </p>
            </div>
          </div>
        </div>

        {/* Voucher / Receipt Modal */}
        {selectedReceipt && (
          <Modal
            isOpen={!!selectedReceipt}
            onClose={() => setSelectedReceipt(null)}
            title="Payment Voucher"
            maxWidth="lg"
          >
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Reference ID
                    </span>
                    <div className="font-mono text-sm font-black text-purple-600">
                      {selectedReceipt.transactionReference}
                    </div>
                  </div>
                  <StatusBadge status={selectedReceipt.status} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Milestone:</span>
                    <strong className="text-slate-900">{selectedReceipt.milestoneDescription}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Recorded Amount:</span>
                    <strong className="text-slate-900 text-sm">
                      ₹{selectedReceipt.amount.toLocaleString('en-IN')} {selectedReceipt.currency}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Recorded Date:</span>
                    <span className="text-slate-800">
                      {selectedReceipt.paidAt
                        ? new Date(selectedReceipt.paidAt).toLocaleDateString('en-IN')
                        : 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Settlement Context:</span>
                    <span className="text-slate-800">Agreed Milestone Delivery</span>
                  </div>
                </div>
              </div>

              {downloadSuccess ? (
                <div className="p-3 rounded-lg bg-emerald-50 text-emerald-800 font-medium text-center">
                  {downloadSuccess}
                </div>
              ) : (
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedReceipt(null)}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-100 font-semibold text-xs"
                  >
                    Close
                  </button>
                  <button
                    onClick={handleConfirmDownload}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold text-xs inline-flex items-center gap-1.5 shadow-sm"
                  >
                    <Download className="h-3.5 w-3.5" /> Download Voucher
                  </button>
                </div>
              )}
            </div>
          </Modal>
        )}
      </div>
    </InfluencerLayout>
  );
}
