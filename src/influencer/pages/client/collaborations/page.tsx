'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { Handshake, Search, ArrowRight, DollarSign, Calendar, Video, CheckCircle2 } from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { demoStore } from '@inf/data/demoStore';
import type { Booking } from '@inf/types';

export default function ClientCollaborationsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    setBookings(demoStore.getClientBookings());

    const handleUpdate = () => {
      setBookings(demoStore.getClientBookings());
    };
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  const filteredBookings = bookings.filter((b) => {
    if (filter !== 'all' && b.status !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const creator = (b.influencerProfileId || 'Verified Creator').toLowerCase();
      return (
        creator.includes(q) ||
        b.campaignTitle.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <ClientLayout
      title="Client Collaboration Hub"
      description="Oversee confirmed creator contracts, inspect draft media deliverables, submit structured revision requests within agreed limits, and approve milestone payouts."
    >
      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {['all', 'in_progress', 'completed', 'cancelled'].map((statusKey) => (
            <button
              key={statusKey}
              onClick={() => setFilter(statusKey)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                filter === statusKey
                  ? 'bg-purple-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {statusKey === 'all' ? 'All Contracts' : statusKey.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by creator or campaign..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-purple-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <Handshake className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-900">No active bookings found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Once you accept a creator&apos;s proposal, a confirmed Booking Agreement workspace will appear here.
            </p>
            <Link
              href="/client/proposals"
              prefetch={true}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
            >
              Review Proposals
            </Link>
          </div>
        ) : (
          filteredBookings.map((b) => {
            const pendingDelCount = b.deliverables.filter(
              (d) => d.status === 'draft_submitted' || d.status === 'client_review'
            ).length;

            return (
              <div
                key={b.id}
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs hover:border-purple-200 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={b.status} />
                    <span className="text-xs text-slate-400">
                      Contract ID: <span className="font-mono">{b.id}</span>
                    </span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                      Locked Agreement
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-slate-900">{b.campaignTitle}</h2>

                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <span>Hired Creator:</span>
                    <strong className="text-slate-900 font-bold">
                      {b.influencerProfileId || 'Verified Creator'}
                    </strong>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                    <div className="flex items-center gap-1 font-semibold text-slate-900">
                      <DollarSign className="h-3.5 w-3.5 text-purple-600" />
                      <span>Agreed Fee: ₹{(b.confirmedFee || 0).toLocaleString('en-IN')} INR</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Video className="h-3.5 w-3.5 text-slate-400" />
                      <span>
                        Deliverables: {b.deliverables.length} required (
                        {b.deliverables.filter((d) => d.status === 'approved' || d.status === 'published').length} completed)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Action */}
                <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
                  {pendingDelCount > 0 && (
                    <span className="text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-xl">
                      {pendingDelCount} Draft Awaiting Your Review
                    </span>
                  )}

                  <Link
                    href={`/client/collaborations/${b.id}`}
                    prefetch={true}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
                  >
                    <span>Open Workspace</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </ClientLayout>
  );
}

