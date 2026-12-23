'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import {
  DollarSign,
  Download,
  Receipt,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  FileText,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Badge } from '@inf/components/ui/Badge';
import { Button } from '@inf/components/ui/Button';
import { demoStore } from '@inf/data/demoStore';

export default function ClientPaymentsPage() {
  const client = demoStore.getClientProfile();
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const transactions: {
    id: string;
    date: string;
    campaignTitle: string;
    creatorName: string;
    milestone: string;
    amount: number;
    currency: string;
    status: string;
    invoiceNumber: string;
  }[] = [];

  const handleDownloadInvoice = (invNum: string) => {
    setDownloadSuccess(invNum);
    setTimeout(() => {
      setDownloadSuccess(null);
    }, 2500);
  };

  return (
    <ClientLayout
      title="Payments, Invoices &amp; Milestone Disbursements"
      description="Review contractual milestone disbursements, download tax-compliant GST receipts, and manage your billing entity details."
    >
      {/* 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-slate-500">Total Disbursed to Creators</span>
          <div className="text-2xl font-black text-slate-900 tracking-tight">₹0 INR</div>
          <p className="text-[11px] text-slate-400 font-medium">No milestones disbursed yet</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-slate-500">Committed in Active Contracts</span>
          <div className="text-2xl font-black text-slate-900 tracking-tight">₹0 INR</div>
          <p className="text-[11px] text-slate-400 font-medium">Releases upon deliverable sign-off</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-slate-500">Total Contracted Budget</span>
          <div className="text-2xl font-black text-slate-900 tracking-tight">₹0 INR</div>
          <p className="text-[11px] text-slate-400">Fixed-fee certainty guaranteed</p>
        </div>
      </div>

      {/* Transactions Ledger */}
      <Card className="border-slate-100 shadow-xs">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Milestone Disbursement Records</h2>
              <p className="text-xs text-slate-500">Every payment record is tied to signed-off deliverables.</p>
            </div>
            {downloadSuccess && (
              <span className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
                Downloaded receipt {downloadSuccess}!
              </span>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-bold border-y border-slate-100">
                <tr>
                  <th className="py-3 px-4">Transaction / Invoice</th>
                  <th className="py-3 px-4">Campaign &amp; Creator</th>
                  <th className="py-3 px-4">Milestone Basis</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400 text-xs">
                      No payment disbursements or milestone invoices recorded yet.
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 font-mono font-medium">
                      <div className="text-slate-900 font-bold">{tx.id}</div>
                      <div className="text-[11px] text-slate-400">{tx.invoiceNumber}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900">{tx.campaignTitle}</div>
                      <div className="text-[11px] text-slate-500">Creator: {tx.creatorName}</div>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">{tx.milestone}</td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                      ₹{tx.amount.toLocaleString('en-IN')} {tx.currency}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <Badge variant={tx.status === 'disbursed' ? 'emerald' : 'amber'} size="sm">
                        {tx.status === 'disbursed' ? 'Disbursed' : 'Awaiting Sign-off'}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {tx.status === 'disbursed' ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadInvoice(tx.invoiceNumber)}
                          leftIcon={<Download className="h-3 w-3" />}
                        >
                          Invoice PDF
                        </Button>
                      ) : (
                        <span className="text-slate-400 text-[11px]">Pending Approval</span>
                      )}
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Billing Information Entity Card */}
      <Card className="border-slate-100 shadow-xs">
        <CardContent className="p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <Building2 className="h-5 w-5 text-purple-600" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Registered Billing Legal Entity</h3>
                <span className="text-[11px] text-slate-400">Used for GST tax invoices and settlement accounting</span>
              </div>
            </div>
            <Link
              href="/client/settings"
              prefetch={true}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
            >
              Edit Billing Profile
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <span className="text-slate-400 block text-[11px]">Company Name</span>
              <strong className="text-slate-800">{client.billingLegalName || client.companyName || 'Not configured'}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">GSTIN / Tax Identification</span>
              <strong className="text-slate-800 font-mono">{client.taxId || 'Not provided'}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Registered Address</span>
              <strong className="text-slate-800">
                {[client.billingAddress, client.billingCity, client.billingCountry].filter(Boolean).join(', ') || 'Not provided'}
              </strong>
            </div>
          </div>
        </CardContent>
      </Card>
    </ClientLayout>
  );
}

