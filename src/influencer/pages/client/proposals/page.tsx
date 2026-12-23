'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Users,
  Search,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Bookmark,
  ArrowRight,
  DollarSign,
  Calendar,
  Clock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Badge } from '@inf/components/ui/Badge';
import { Modal } from '@inf/components/ui/Modal';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { demoStore } from '@inf/data/demoStore';
import type { CampaignApplication, Campaign } from '@inf/types';

export default function ClientProposalsPage() {
  const [proposals, setProposals] = useState<CampaignApplication[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  // Modals
  const [activeProposal, setActiveProposal] = useState<CampaignApplication | null>(null);
  const [clarifyModalOpen, setClarifyModalOpen] = useState(false);
  const [clarificationNote, setClarificationNote] = useState('');
  const [acceptSuccessModal, setAcceptSuccessModal] = useState(false);

  useEffect(() => {
    setProposals(demoStore.getAllClientProposals());
    setCampaigns(demoStore.getClientCampaigns());

    const handleUpdate = () => {
      setProposals(demoStore.getAllClientProposals());
      setCampaigns(demoStore.getClientCampaigns());
    };
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  const getCreatorName = (app?: CampaignApplication | null) => {
    if (!app) return 'Verified Influencer';
    return app.influencerProfileId || 'Verified Influencer';
  };

  const filteredProposals = proposals.filter((p) => {
    if (filter !== 'all' && p.status !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const creatorName = getCreatorName(p).toLowerCase();
      const approach = (p.proposal?.contentApproach || '').toLowerCase();
      return creatorName.includes(q) || approach.includes(q);
    }
    return true;
  });

  const handleAcceptProposal = (proposal: CampaignApplication) => {
    const res = demoStore.updateApplicationDecision(proposal.id, 'accepted');
    if (res.success) {
      setActiveProposal(proposal);
      setAcceptSuccessModal(true);
    }
  };

  const handleShortlist = (proposal: CampaignApplication) => {
    demoStore.updateApplicationDecision(proposal.id, 'shortlisted');
  };

  const handleReject = (proposal: CampaignApplication) => {
    const creatorName = getCreatorName(proposal);
    if (confirm(`Are you sure you want to decline the proposal from ${creatorName}?`)) {
      demoStore.updateApplicationDecision(proposal.id, 'rejected');
    }
  };

  const handleSendClarification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProposal || !clarificationNote.trim()) return;

    demoStore.updateApplicationDecision(
      activeProposal.id,
      'clarification_requested',
      clarificationNote.trim()
    );
    setClarifyModalOpen(false);
    setClarificationNote('');
  };

  return (
    <ClientLayout
      title="Creator Proposals &amp; Pitches"
      description="Evaluate custom fixed-fee proposals from verified creators. Request clarification, shortlist top candidates, or accept and lock a formal Booking Agreement."
    >
      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {['all', 'submitted', 'reviewing', 'shortlisted', 'accepted', 'rejected'].map(
            (statusKey) => (
              <button
                key={statusKey}
                onClick={() => setFilter(statusKey)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                  filter === statusKey
                    ? 'bg-purple-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {statusKey === 'all' ? 'All Pitches' : statusKey}
              </button>
            )
          )}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search creator name or approach..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-purple-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Proposals List */}
      <div className="space-y-4">
        {filteredProposals.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <Users className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-900">No proposals in this status</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You do not have any proposals matching this criteria. Invite creators from the Discovery tab.
            </p>
            <Link
              href="/client/creators"
              prefetch={true}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
            >
              Discover Creators
            </Link>
          </div>
        ) : (
          filteredProposals.map((prop) => {
            const camp = campaigns.find((c) => c.id === prop.campaignId);

            return (
              <div
                key={prop.id}
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs hover:border-purple-200 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-3 max-w-3xl">
                  {/* Top Status & Campaign Ref */}
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={prop.status} />
                    <span className="text-xs text-slate-400">
                      Campaign: <strong className="text-slate-700">{camp?.title || prop.campaignId}</strong>
                    </span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className="text-xs text-slate-400">
                      Pitch ID: <span className="font-mono">{prop.id}</span>
                    </span>
                  </div>

                  {/* Creator Header */}
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-xs">
                      {getCreatorName(prop)
                        .split(' ')
                        .map((n: string) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{getCreatorName(prop)}</h3>
                      <div className="text-xs text-slate-500">
                        Quoted Fixed Fee:{' '}
                        <strong className="text-purple-700 font-extrabold text-sm">
                          ₹{(prop.proposal?.proposedFixedFee || 45000).toLocaleString('en-IN')} INR
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Pitch Approach Text */}
                  <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-100 text-xs text-slate-700 space-y-1.5">
                    <span className="font-bold text-[10px] text-purple-700 uppercase tracking-wider block">
                      Creator&apos;s Creative Proposal:
                    </span>
                    <p className="leading-relaxed">
                      {prop.proposal?.contentApproach || 'Creative proposal approach submitted by creator.'}
                    </p>
                  </div>

                  {/* Timeline & Feedback */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <span>
                        Estimated Timeline:{' '}
                        <strong className="text-slate-800">{prop.proposal?.proposedTimeline || '12 days'}</strong>
                      </span>
                    </div>

                    {(prop.clarificationQuestion || prop.rejectionReason) && (
                      <span className="text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded text-[11px] font-medium border border-amber-200">
                        Client Note: {prop.clarificationQuestion || prop.rejectionReason}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="shrink-0 flex flex-wrap lg:flex-col items-start lg:items-end gap-2 pt-2 lg:pt-0">
                  {prop.status !== 'accepted' && prop.status !== 'rejected' && (
                    <>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleAcceptProposal(prop)}
                        leftIcon={<CheckCircle2 className="h-4 w-4" />}
                      >
                        Accept &amp; Lock Terms
                      </Button>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setActiveProposal(prop);
                            setClarifyModalOpen(true);
                          }}
                          leftIcon={<HelpCircle className="h-3.5 w-3.5" />}
                        >
                          Clarify
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleShortlist(prop)}
                          leftIcon={<Bookmark className="h-3.5 w-3.5" />}
                        >
                          Shortlist
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:bg-red-50"
                          onClick={() => handleReject(prop)}
                        >
                          Decline
                        </Button>
                      </div>
                    </>
                  )}

                  {prop.status === 'accepted' && (
                    <div className="text-right space-y-1">
                      <Badge variant="emerald" size="sm">
                        Agreement Confirmed
                      </Badge>
                      <Link href="/client/collaborations" className="block text-xs font-semibold text-purple-700 hover:underline">
                        Open Collaboration Workspace &rarr;
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Clarification Request Modal */}
      <Modal
        isOpen={clarifyModalOpen}
        onClose={() => setClarifyModalOpen(false)}
        title={`Request Clarification from ${getCreatorName(activeProposal)}`}
      >
        <form onSubmit={handleSendClarification} className="space-y-4 text-xs">
          <p className="text-slate-600">
            Send specific questions or scope adjustments to the creator before confirming the booking agreement.
          </p>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Your Clarification Query</label>
            <textarea
              rows={4}
              required
              value={clarificationNote}
              onChange={(e) => setClarificationNote(e.target.value)}
              placeholder="e.g. Could you confirm if the vertical reel will include voiceover narration and onscreen subtitles?"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-purple-500"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={() => setClarifyModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Send Clarification
            </Button>
          </div>
        </form>
      </Modal>

      {/* Acceptance Confirmation Modal */}
      <Modal
        isOpen={acceptSuccessModal}
        onClose={() => setAcceptSuccessModal(false)}
        title="Proposal Accepted &amp; Agreement Locked"
      >
        <div className="space-y-4 text-xs text-center py-2">
          <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Collaboration Agreement Active!</h3>
            <p className="text-slate-600 mt-1">
              You accepted {getCreatorName(activeProposal)}&apos;s quote of ₹{(activeProposal?.proposal?.proposedFixedFee || 45000).toLocaleString('en-IN')} INR.
              A locked Booking Agreement has been generated.
            </p>
          </div>

          <div className="p-3 bg-purple-50 rounded-xl text-left text-[11px] text-purple-900 space-y-1">
            <div className="font-bold">Next Collaboration Steps:</div>
            <div>• Creator has been notified to produce Draft 1.</div>
            <div>• Up to 2 revisions contractually guaranteed before final sign-off.</div>
            <div>• Direct settlement recorded upon deliverable completion.</div>
          </div>

          <div className="pt-2">
            <Link
              href="/client/collaborations"
              prefetch={true}
              className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
            >
              Proceed to Collaboration Workspace
            </Link>
          </div>
        </div>
      </Modal>
    </ClientLayout>
  );
}

