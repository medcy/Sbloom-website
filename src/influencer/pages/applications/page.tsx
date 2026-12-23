'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  FileText,
  Filter,
  Calendar,
  Building2,
  DollarSign,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  XCircle,
  HelpCircle,
} from 'lucide-react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@inf/components/ui/Card';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { Modal } from '@inf/components/ui/Modal';
import { demoStore } from '@inf/data/demoStore';
import { apiClient } from '@inf/lib/apiClient';
import { formatCurrency, formatDate } from '@inf/lib/utils';
import type { CampaignApplication, ApplicationStatus } from '@inf/types';

export default function ApplicationsTrackerPage() {
  const [applications, setApplications] = useState<CampaignApplication[]>(demoStore.getApplications());
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Withdrawal Modal State
  const [withdrawingApp, setWithdrawingApp] = useState<CampaignApplication | null>(null);
  const [withdrawalReason, setWithdrawalReason] = useState('Schedule conflict before agreement settlement');
  const [isProcessingWithdraw, setIsProcessingWithdraw] = useState(false);

  // Clarification / Query Response Modal State
  const [respondingApp, setRespondingApp] = useState<CampaignApplication | null>(null);
  const [clarificationReply, setClarificationReply] = useState('');
  const [isProcessingReply, setIsProcessingReply] = useState(false);

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const reloadApplications = () => {
    setApplications(demoStore.getApplications());
  };

  useEffect(() => {
    reloadApplications();
    const handleUpdate = () => reloadApplications();
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  const handleConfirmWithdraw = async () => {
    if (!withdrawingApp) return;
    setIsProcessingWithdraw(true);

    try {
      const res = await apiClient.withdrawApplication(withdrawingApp.id, withdrawalReason);
      setIsProcessingWithdraw(false);
      if (res.success) {
        setFeedback({ type: 'success', text: `Application ${withdrawingApp.id} has been withdrawn.` });
        setWithdrawingApp(null);
        reloadApplications();
      } else {
        setFeedback({ type: 'error', text: res.error || 'Failed to withdraw application.' });
      }
    } catch (err) {
      setIsProcessingWithdraw(false);
      setFeedback({ type: 'error', text: 'Error withdrawing application.' });
    }
  };

  const handleConfirmReply = async () => {
    if (!respondingApp || !clarificationReply.trim()) return;
    setIsProcessingReply(true);

    try {
      const res = await apiClient.respondToClarification(respondingApp.id, clarificationReply.trim());
      setIsProcessingReply(false);
      if (res.success) {
        setFeedback({
          type: 'success',
          text: `Clarification response delivered to ${respondingApp.clientName}. Application status updated to Under Review.`,
        });
        setRespondingApp(null);
        setClarificationReply('');
        reloadApplications();
      } else {
        setFeedback({ type: 'error', text: res.error || 'Failed to send clarification reply.' });
      }
    } catch (err) {
      setIsProcessingReply(false);
      setFeedback({ type: 'error', text: 'Error sending clarification reply.' });
    }
  };

  const statusFilters = [
    { id: 'ALL', label: 'All Submissions' },
    { id: 'draft', label: 'Draft' },
    { id: 'submitted', label: 'Submitted' },
    { id: 'under_review', label: 'Under Review' },
    { id: 'shortlisted', label: 'Shortlisted' },
    { id: 'clarification_requested', label: 'Clarification' },
    { id: 'negotiation', label: 'Negotiation' },
    { id: 'accepted', label: 'Accepted' },
    { id: 'rejected', label: 'Rejected' },
    { id: 'withdrawn', label: 'Withdrawn' },
    { id: 'expired', label: 'Expired' },
    { id: 'cancelled', label: 'Cancelled' },
  ];

  const filtered = applications.filter((app) => {
    if (filterStatus === 'ALL') return true;
    return app.status === filterStatus;
  });

  return (
    <InfluencerLayout
      title="My Applications"
      description="Track client selections and review statuses across your submitted campaign proposals."
      actions={
        <Link
          href="/campaigns"
          prefetch={true}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
        >
          <span>Explore Campaigns</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-3 ${feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback.text}</span>
          </div>
          <button type="button" onClick={() => setFeedback(null)} className="text-xs font-bold hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Status Filter Dropdown Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <label
            htmlFor="status-filter-select"
            className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Filter className="h-4 w-4 text-[#7C3AED]" />
            <span>Filter by Status</span>
          </label>

          <div className="relative w-full sm:w-auto sm:min-w-[240px]">
            <select
              id="status-filter-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full appearance-none bg-white text-slate-800 text-xs sm:text-sm font-medium border border-slate-200 rounded-xl px-3.5 py-2.5 pr-9 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#7C3AED] transition-all cursor-pointer shadow-2xs"
            >
              {statusFilters.map((tab) => (
                <option key={tab.id} value={tab.id} className="text-slate-800 py-1.5 font-medium">
                  {tab.label}
                </option>
              ))}
            </select>
            <ChevronDown className="h-4 w-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Showing <span className="font-bold text-slate-900">{filtered.length}</span> {filtered.length === 1 ? 'application' : 'applications'}
        </div>
      </div>

      {/* Applications List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center space-y-3">
          <FileText className="h-10 w-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-700">No applications found in this category</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            You don't have any applications matching the selected filter. Explore open client campaigns to pitch your next proposal.
          </p>
          <Link
            href="/campaigns"
            prefetch={true}
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
          >
            Discover Open Campaigns
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => {
            const isExpanded = expandedId === app.id;
            const canWithdraw = app.status === 'submitted' || app.status === 'under_review';
            const isAccepted = app.status === 'accepted';
            const needsClarification = app.status === 'clarification_requested';

            return (
              <div
                key={app.id}
                className="rounded-2xl border border-slate-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.02)] overflow-hidden hover:border-slate-200 transition-all"
              >
                {/* Main Row */}
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                        {app.id}
                      </span>
                      <StatusBadge status={app.status} />
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Submitted on {formatDate(app.submittedAt)}
                      </span>
                    </div>

                    <Link
                      href={`/campaigns/${app.campaignId}`}
                      className="text-base font-bold text-slate-900 hover:text-purple-700 block transition-colors truncate"
                    >
                      {app.campaignTitle}
                    </Link>

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" />
                      <span>Client: <strong className="text-slate-700">{app.clientName}</strong></span>
                    </div>
                  </div>

                  {/* Fee & Action Buttons */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                    <div className="text-left sm:text-right pr-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Proposed Fixed Fee
                      </span>
                      <span className="text-base font-black text-purple-700 font-mono">
                        {formatCurrency(app.proposal?.proposedFixedFee || 0, app.proposal?.currency || 'INR')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {needsClarification && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-purple-700 border-purple-200 hover:bg-purple-50"
                          onClick={() => {
                            setRespondingApp(app);
                            setClarificationReply('');
                          }}
                        >
                          Respond to Query
                        </Button>
                      )}

                      {isAccepted && (
                        <Link
                          href={(() => {
                            const matchingBooking = demoStore.getBookings().find((b) => b.applicationId === app.id);
                            return matchingBooking ? `/collaborations/${matchingBooking.id}` : '/collaborations';
                          })()}
                          prefetch={true}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
                        >
                          <span>Open Workspace</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}

                      {canWithdraw && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-rose-600 border-rose-200 hover:bg-rose-50"
                          onClick={() => setWithdrawingApp(app)}
                        >
                          Withdraw
                        </Button>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : app.id)}
                        className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition"
                        title={isExpanded ? 'Collapse proposal details' : 'Expand proposal details'}
                      >
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Drawer: Proposal Details */}
                {isExpanded && app.proposal && (
                  <div className="px-5 pb-5 pt-3 bg-slate-50/70 border-t border-slate-100 text-xs space-y-3">
                    <div>
                      <span className="font-bold text-slate-700 block mb-1">
                        Your Proposed Content Concept:
                      </span>
                      <p className="bg-white p-3 rounded-xl border border-slate-200 text-slate-700 leading-relaxed">
                        {app.proposal.contentApproach}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="font-bold text-slate-700 block mb-1">
                          Proposed Delivery Timeline:
                        </span>
                        <p className="text-slate-600 bg-white p-2.5 rounded-xl border border-slate-200">
                          {app.proposal.proposedTimeline}
                        </p>
                      </div>

                      <div>
                        <span className="font-bold text-slate-700 block mb-1">
                          Attached Sample Work:
                        </span>
                        <div className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1 font-mono text-[11px] text-purple-600">
                          {(app.proposal.sampleWorkLinks || app.proposal.sampleLinks || []).map((link: string, i: number) => (
                            <div key={i} className="truncate">
                              <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                                <ExternalLink className="h-3 w-3 shrink-0" /> {link}
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {app.clarificationQuestion && (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
                        <strong className="block text-amber-950 font-bold">Client Clarification Question:</strong>
                        <p>{app.clarificationQuestion}</p>
                      </div>
                    )}

                    {app.creatorClarificationReply && (
                      <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-purple-900 text-xs space-y-1">
                        <strong className="block text-purple-950 font-bold">Your Submitted Clarification Response:</strong>
                        <p>{app.creatorClarificationReply}</p>
                      </div>
                    )}

                    {app.negotiationTerms && (
                      <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs">
                        <strong className="block mb-0.5">Negotiation Counter-Proposal:</strong>
                        <p>{app.negotiationTerms}</p>
                      </div>
                    )}

                    {app.rejectionReason && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                        <strong className="block mb-0.5">Selection Decision Note:</strong>
                        <p>{app.rejectionReason}</p>
                      </div>
                    )}

                    {app.cancellationReason && (
                      <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs">
                        <strong className="block mb-0.5">Cancellation Reason:</strong>
                        <p>{app.cancellationReason}</p>
                      </div>
                    )}

                    {app.status === 'withdrawn' && app.withdrawalReason && (
                      <div className="p-2.5 rounded-xl bg-slate-200/60 text-slate-700 text-[11px]">
                        <strong>Withdrawal Reason:</strong> {app.withdrawalReason}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Clarification Response Modal */}
      <Modal
        isOpen={!!respondingApp}
        onClose={() => setRespondingApp(null)}
        title="Respond to Client Clarification"
        description="Submit your answers to the client's questions regarding your proposal. Step 4-5 of the collaboration journey."
        maxWidth="md"
      >
        {respondingApp && (
          <div className="space-y-4 text-xs">
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 space-y-1">
              <span className="font-bold block text-xs">Question from {respondingApp.clientName}:</span>
              <p className="text-xs leading-relaxed">{respondingApp.clarificationQuestion || 'Please provide additional clarification on your proposed delivery timeline and script format.'}</p>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Your Clarification Response</label>
              <textarea
                rows={3}
                value={clarificationReply}
                onChange={(e) => setClarificationReply(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 text-xs transition"
                placeholder="Write your detailed clarification for the client..."
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button variant="ghost" size="sm" onClick={() => setRespondingApp(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleConfirmReply}
                isLoading={isProcessingReply}
                disabled={!clarificationReply.trim()}
              >
                Deliver Response to Client
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Withdrawal Confirmation Modal */}
      <Modal
        isOpen={!!withdrawingApp}
        onClose={() => setWithdrawingApp(null)}
        title="Withdraw Campaign Application"
        description="Withdrawing will cancel your proposal. Only submitted or under-review applications may be withdrawn."
        maxWidth="md"
      >
        {withdrawingApp && (
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 space-y-1">
              <div className="font-bold">Are you sure you want to withdraw this application?</div>
              <p className="text-[11px]">
                Target: {withdrawingApp.campaignTitle} ({withdrawingApp.clientName})
              </p>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Reason for Withdrawal</label>
              <textarea
                rows={2}
                value={withdrawalReason}
                onChange={(e) => setWithdrawalReason(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 text-slate-900 focus:border-indigo-500 text-xs"
                placeholder="State your reason..."
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button variant="ghost" size="sm" onClick={() => setWithdrawingApp(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleConfirmWithdraw}
                isLoading={isProcessingWithdraw}
              >
                Confirm Withdrawal
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </InfluencerLayout>
  );
}

