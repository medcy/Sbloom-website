'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { PlusCircle, Search, Eye, Users, FileText, ArrowRight, Calendar, DollarSign } from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { demoStore } from '@inf/data/demoStore';
import type { Campaign, CampaignApplication } from '@inf/types';

export default function ClientCampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [proposals, setProposals] = useState<CampaignApplication[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    setCampaigns(demoStore.getClientCampaigns());
    setProposals(demoStore.getAllClientProposals());

    const handleUpdate = () => {
      setCampaigns(demoStore.getClientCampaigns());
      setProposals(demoStore.getAllClientProposals());
    };
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  const filteredCampaigns = campaigns.filter((c) => {
    if (filter !== 'all' && c.status !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <ClientLayout
      title="Campaign Management"
      description="Create, monitor, and manage your verified fixed-fee campaigns. Review creator proposals and oversee campaign milestones."
      actions={
        <Link
          href="/client/campaigns/new"
          prefetch={true}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Post New Campaign</span>
        </Link>
      }
    >
      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {['all', 'active', 'in_review', 'completed', 'draft'].map((statusKey) => (
            <button
              key={statusKey}
              onClick={() => setFilter(statusKey)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                filter === statusKey
                  ? 'bg-purple-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {statusKey === 'all' ? 'All Campaigns' : statusKey.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search campaigns by keyword..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-purple-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Campaigns List */}
      <div className="space-y-4">
        {filteredCampaigns.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <FileText className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-900">No campaigns match your filter</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You haven&apos;t posted any campaigns in this status or matching your search criteria.
            </p>
            <Link
              href="/client/campaigns/new"
              prefetch={true}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
            >
              Create First Campaign
            </Link>
          </div>
        ) : (
          filteredCampaigns.map((camp) => {
            const campProposals = proposals.filter((p) => p.campaignId === camp.id);
            const pendingCount = campProposals.filter(
              (p) => p.status === 'submitted' || p.status === 'under_review'
            ).length;

            return (
              <div
                key={camp.id}
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs hover:border-purple-200 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={camp.status === 'active' ? 'emerald' : 'slate'} size="sm">
                      {camp.status.toUpperCase()}
                    </Badge>
                    <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full">
                      {camp.industry}
                    </span>
                    <span className="text-xs text-slate-400">
                      ID: <span className="font-mono">{camp.id}</span>
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-slate-900">{camp.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {camp.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                    <div className="flex items-center gap-1 font-semibold text-slate-900">
                      <DollarSign className="h-3.5 w-3.5 text-purple-600" />
                      <span>Fixed Fee: ₹{camp.fixedBudget.toLocaleString('en-IN')} INR</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>Deadline: {camp.applicationDeadline}</span>
                    </div>
                    <span>•</span>
                    <span>
                      Deliverables: <strong>{camp.deliverableRequirements?.length || 1} required</strong>
                    </span>
                  </div>
                </div>

                {/* Right: Proposals Badge and Actions */}
                <div className="shrink-0 flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1 rounded-xl">
                      {campProposals.length} Proposals Received
                    </span>
                    {pendingCount > 0 && (
                      <span className="text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-md">
                        {pendingCount} Awaiting Review
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Link
                      href={`/client/campaigns/${camp.id}`}
                      prefetch={true}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
                    >
                      View Campaign
                    </Link>
                    <Link
                      href="/client/proposals"
                      prefetch={true}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
                    >
                      <span>Review Pitches</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </ClientLayout>
  );
}

