'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  CheckSquare,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  Video,
  Play,
  Home,
  ExternalLink,
} from 'lucide-react';
import { AdminLayout } from '@inf/components/layout/AdminLayout';
import { adminDataStore } from '@inf/lib/adminDataStore';

export default function AdminDeliverablesPage() {
  const [bookings, setBookings] = useState<ReturnType<typeof adminDataStore.getAllBookings>>([]);

  useEffect(() => {
    setBookings(adminDataStore.getAllBookings());
  }, []);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const flattenedDeliverables = bookings.flatMap((b) =>
    b.deliverables.map((del) => ({
      ...del,
      bookingId: b.id,
      campaignTitle: b.campaignTitle,
      clientName: b.clientName,
      creatorName: b.influencerProfileId || 'Creator',
    }))
  );

  const filtered = flattenedDeliverables.filter((d) => {
    if (statusFilter !== 'ALL' && d.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        d.title.toLowerCase().includes(q) ||
        d.campaignTitle.toLowerCase().includes(q) ||
        d.clientName.toLowerCase().includes(q) ||
        d.creatorName.toLowerCase().includes(q)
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
                Platform Deliverables Oversight
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
                <CheckSquare className="h-3.5 w-3.5" /> Quality &amp; Compliance
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Audit draft video submissions, client revision requests, and milestone approvals.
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

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold text-slate-700 shrink-0">Filter Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 outline-none focus:border-[#7C3AED]"
            >
              <option value="ALL">All Deliverables</option>
              <option value="approved">Approved &amp; Live</option>
              <option value="draft_submitted">Draft Submitted</option>
              <option value="revision_requested">Revision Requested</option>
            </select>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search deliverable or campaign..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </div>

        {/* Deliverables Table */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Deliverable Title</th>
                  <th className="py-3.5 px-4">Campaign &amp; Organization</th>
                  <th className="py-3.5 px-4">Assigned Creator</th>
                  <th className="py-3.5 px-4">Format</th>
                  <th className="py-3.5 px-4">Revisions Used</th>
                  <th className="py-3.5 px-4">Workflow Status</th>
                  <th className="py-3.5 px-5">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-xs text-slate-400">
                      No deliverables available for oversight yet.
                    </td>
                  </tr>
                ) : (
                  filtered.map((del) => {
                  const isApproved = del.status === 'approved' || del.status === 'completed';
                  const isRevision = del.status === 'revision_requested';

                  return (
                    <tr key={del.id} className="hover:bg-slate-50/60 transition">
                      <td className="py-4 px-5">
                        <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                          {del.format === 'reel_short' ? (
                            <Play className="h-4 w-4 text-purple-600 shrink-0" />
                          ) : (
                            <Video className="h-4 w-4 text-purple-600 shrink-0" />
                          )}
                          <span>{del.title}</span>
                        </div>
                        <div className="text-slate-400 text-[11px] font-mono mt-0.5">{del.id}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-slate-900">{del.campaignTitle}</div>
                        <div className="text-slate-400 text-[11px]">{del.clientName}</div>
                      </td>
                      <td className="py-4 px-4 font-semibold text-purple-700">
                        {del.creatorName}
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 uppercase">
                          {del.format.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono font-bold text-slate-800">
                        {del.revisionCount} revisions used
                      </td>
                      <td className="py-4 px-4">
                        {isApproved ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="h-3 w-3 text-emerald-600" /> Approved
                          </span>
                        ) : isRevision ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                            <AlertCircle className="h-3 w-3 text-rose-600" /> In Revision
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                            <Clock className="h-3 w-3 text-purple-600" /> Submitted
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5 text-slate-500 font-mono">
                        {del.dueDate}
                      </td>
                    </tr>
                  );
                })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

