'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  FileText,
  Users,
  CheckSquare,
  DollarSign,
  ArrowRight,
  PlusCircle,
  Sparkles,
  Compass,
  AlertCircle,
  Eye,
  Handshake,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { demoStore } from '@inf/data/demoStore';
import type { Campaign, Booking, CampaignApplication } from '@inf/types';

export default function ClientDashboardPage() {
  const [client, setClient] = useState(demoStore.getClientProfile());
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [proposals, setProposals] = useState<CampaignApplication[]>([]);

  useEffect(() => {
    setClient(demoStore.getClientProfile());
    setCampaigns(demoStore.getClientCampaigns());
    setBookings(demoStore.getClientBookings());
    setProposals(demoStore.getAllClientProposals());

    const handleUpdate = () => {
      setClient(demoStore.getClientProfile());
      setCampaigns(demoStore.getClientCampaigns());
      setBookings(demoStore.getClientBookings());
      setProposals(demoStore.getAllClientProposals());
    };

    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  const activeCampaigns = campaigns.filter((c) => c.status === 'active');
  const pendingProposals = proposals.filter((p) => p.status === 'submitted' || p.status === 'under_review');
  const pendingDeliverables = bookings.flatMap((b) =>
    b.deliverables.filter((d) => d.status === 'draft_submitted' || d.status === 'client_review')
  );
  const totalCommittedBudget = campaigns.reduce((acc, c) => acc + (c.fixedBudget || 0), 0);

  return (
    <ClientLayout>
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Business Command Center
            </span>
            <span className="text-xs text-slate-400">• Business Account</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Welcome back, {client.brandName || client.companyName || 'Business'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your verified campaigns, review creator proposals, and sign off milestone deliverables.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/client/creators"
            prefetch={true}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
          >
            <Compass className="h-4 w-4 text-slate-500" />
            <span>Discover Influencers</span>
          </Link>
          <Link
            href="/client/campaigns/new"
            prefetch={true}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Post New Campaign</span>
          </Link>
        </div>
      </div>

      {/* 2. Four Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-100/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Active Campaigns</span>
            <div className="h-8 w-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <FileText className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {campaigns.length}
          </div>
          <p className="text-[11px] text-slate-400">
            {activeCampaigns.length} actively receiving pitches
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Proposals Received</span>
            <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {proposals.length}
          </div>
          <p className="text-[11px] text-slate-400">
            {pendingProposals.length} awaiting your decision
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Deliverables in Review</span>
            <div className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <CheckSquare className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {pendingDeliverables.length}
          </div>
          <p className="text-[11px] text-amber-600 font-medium">Requires creative review</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100/90 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Allocated Fixed Budget</span>
            <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            ₹{totalCommittedBudget.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-400">INR • Direct milestone settlement</p>
        </div>
      </div>

      {/* 3. Highest Priority Attention Card: Deliverable Pending Review */}
      {pendingDeliverables.length > 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                  Action Required
                </span>
                <span className="text-xs text-amber-700 font-medium">
                  Deliverable Draft Submitted
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900">
                &ldquo;{pendingDeliverables[0]?.title || 'Deliverable Draft'}&rdquo; is awaiting your review
              </h3>
              <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
                Review the content draft, ensure compliance with brand messaging, and either approve for publishing or request a structured revision (within the agreed 2 revision limits).
              </p>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <Link
              href="/client/deliverables"
              prefetch={true}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
            >
              <span>Review &amp; Give Feedback</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* 4. Active Campaigns & Proposals Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Client Campaigns */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-slate-900 tracking-tight">Your Campaigns</h2>
              <span className="text-xs text-slate-400">({campaigns.length})</span>
            </div>
            <Link
              href="/client/campaigns"
              className="text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1"
            >
              <span>Manage All</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="space-y-3">
            {campaigns.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-200 text-center space-y-2.5">
                <FileText className="h-8 w-8 text-slate-300 mx-auto" />
                <h3 className="text-sm font-bold text-slate-900">No campaigns published yet</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Publish your first fixed-fee campaign to invite creators and start receiving proposals.
                </p>
                <Link
                  href="/client/campaigns/new"
                  prefetch={true}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span>Post First Campaign</span>
                </Link>
              </div>
            ) : (
              campaigns.slice(0, 3).map((camp) => (
              <div
                key={camp.id}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-purple-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2">
                    <Badge variant={camp.status === 'active' ? 'emerald' : 'slate'} size="sm">
                      {camp.status.toUpperCase()}
                    </Badge>
                    <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                      {camp.industry}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{camp.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-1">{camp.description}</p>
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                    <span>
                      Budget: <strong className="text-slate-700">₹{camp.fixedBudget.toLocaleString('en-IN')}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Deadline: <strong className="text-slate-700">{camp.applicationDeadline}</strong>
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <Link
                    href={`/client/campaigns/${camp.id}`}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
                  >
                    <Eye className="h-3.5 w-3.5 text-slate-500" />
                    <span>View Campaign</span>
                  </Link>
                  <Link
                    href="/client/proposals"
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition"
                  >
                    <span>Proposals ({proposals.filter((p) => p.campaignId === camp.id).length})</span>
                  </Link>
                </div>
              </div>
            ))
            )}
          </div>
        </div>

        {/* Right 1 Col: Quick Actions & Collaboration Status */}
        <div className="space-y-6">
          {/* Quick Actions Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Business Quick Actions</h3>
            <div className="space-y-2">
              <Link
                href="/client/campaigns/new"
                className="flex items-center justify-between p-3 rounded-xl bg-purple-50/60 hover:bg-purple-50 text-xs font-semibold text-purple-800 transition"
              >
                <div className="flex items-center gap-2.5">
                  <PlusCircle className="h-4 w-4 text-purple-600" />
                  <span>Post Fixed-Fee Campaign</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-purple-400" />
              </Link>

              <Link
                href="/client/discovery"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100/70 text-xs font-semibold text-slate-700 transition"
              >
                <div className="flex items-center gap-2.5">
                  <Compass className="h-4 w-4 text-slate-500" />
                  <span>Discover Verified Influencers</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>

              <Link
                href="/client/deliverables"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100/70 text-xs font-semibold text-slate-700 transition"
              >
                <div className="flex items-center gap-2.5">
                  <CheckSquare className="h-4 w-4 text-slate-500" />
                  <span>Review Deliverables ({pendingDeliverables.length})</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>

              <Link
                href="/client/payments"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100/70 text-xs font-semibold text-slate-700 transition"
              >
                <div className="flex items-center gap-2.5">
                  <DollarSign className="h-4 w-4 text-slate-500" />
                  <span>Download Invoices &amp; Receipts</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>
            </div>
          </div>

          {/* Active Booking Snapshot */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Active Creator Contract</h3>
              <Badge variant="emerald" size="sm">
                Locked Agreement
              </Badge>
            </div>

            {bookings.length > 0 ? (
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-500">
                  <span>Hired Creator:</span>
                  <strong className="text-slate-900 font-mono">{bookings[0].influencerProfileId || 'Assigned Creator'}</strong>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Agreed Fixed Fee:</span>
                  <strong className="text-slate-900">₹{(bookings[0].confirmedFee || 0).toLocaleString('en-IN')} INR</strong>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Revisions Allowed:</span>
                  <strong className="text-slate-900">Max {bookings[0].agreement?.revisionLimit || 2} Revisions</strong>
                </div>
                <div className="pt-2">
                  <Link
                    href={`/client/collaborations/${bookings[0].id}`}
                    prefetch={true}
                    className="w-full inline-flex items-center justify-center py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
                  >
                    Open Client Workspace
                  </Link>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">No active bookings currently.</p>
            )}
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}

