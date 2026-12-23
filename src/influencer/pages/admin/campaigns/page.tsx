'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  FileText,
  Search,
  Building2,
  Calendar,
  CheckCircle2,
  DollarSign,
  Home,
  Layers,
} from 'lucide-react';
import { AdminLayout } from '@inf/components/layout/AdminLayout';
import { adminDataStore } from '@inf/lib/adminDataStore';

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState<ReturnType<typeof adminDataStore.getAllCampaigns>>([]);

  useEffect(() => {
    setCampaigns(adminDataStore.getAllCampaigns());
  }, []);
  const [search, setSearch] = useState('');

  const filtered = campaigns.filter((c) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.clientName.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Platform Campaigns
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
                <FileText className="h-3.5 w-3.5" /> All Organizations
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Audit fixed-budget campaigns published across all multi-tenant corporate accounts.
            </p>
          </div>

          <Link
            href="/"
            prefetch={true}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-purple-50 text-slate-700 hover:text-[#7C3AED] text-xs font-semibold transition shadow-2xs self-start sm:self-center"
          >
            <Home className="h-4 w-4" />
            <span>Public Home</span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by campaign title, client, or industry..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <span className="text-xs text-slate-400 font-medium hidden sm:inline">
            Showing {filtered.length} of {campaigns.length} campaigns
          </span>
        </div>

        {/* Campaigns Table */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Campaign Title &amp; ID</th>
                  <th className="py-3.5 px-4">Client Organization</th>
                  <th className="py-3.5 px-4">Industry Niche</th>
                  <th className="py-3.5 px-4">Fixed Budget</th>
                  <th className="py-3.5 px-4">Deliverables Required</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5">Application Deadline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-xs text-slate-400">
                      No campaigns available yet.
                    </td>
                  </tr>
                ) : (
                  filtered.map((camp) => (
                  <tr key={camp.id} className="hover:bg-slate-50/60 transition">
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-900 text-sm">{camp.title}</div>
                      <div className="text-slate-400 text-[11px] font-mono">{camp.id}</div>
                    </td>
                    <td className="py-4 px-4 font-semibold text-slate-900">
                      {camp.clientName}
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-purple-50 text-purple-700">
                        {camp.industry}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-slate-900">
                      ₹{camp.fixedBudget.toLocaleString('en-IN')} INR
                    </td>
                    <td className="py-4 px-4 text-slate-600">
                      {camp.deliverableRequirements.length} Deliverables ({camp.maxRevisionsDefault || 2} rev limit)
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" /> {camp.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-slate-500 font-mono">
                      {camp.applicationDeadline}
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

