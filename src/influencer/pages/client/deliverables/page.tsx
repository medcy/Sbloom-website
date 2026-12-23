'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  CheckSquare,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  Video,
  Play,
  Search,
  AlertCircle,
  ChevronDown,
  Sparkles,
  ArrowRight,
  Clock,
  MessageSquare,
  FileText,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Modal } from '@inf/components/ui/Modal';
import { demoStore } from '@inf/data/demoStore';
import type { Booking, Deliverable } from '@inf/types';

interface DeliverableWithBooking extends Deliverable {
  bookingId: string;
  campaignTitle: string;
  creatorName: string;
  revisionLimit: number;
}

export default function ClientDeliverablesPage() {
  const [deliverables, setDeliverables] = useState<DeliverableWithBooking[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  // Detailed Review Modal State
  const [reviewItem, setReviewItem] = useState<DeliverableWithBooking | null>(null);
  const [isRequestingRevision, setIsRequestingRevision] = useState(false);
  const [revisionFeedback, setRevisionFeedback] = useState('');
  const [feedbackError, setFeedbackError] = useState('');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const loadData = () => {
    const bookings = demoStore.getClientBookings();
    const flattened: DeliverableWithBooking[] = bookings.flatMap((b) =>
      b.deliverables.map((del) => ({
        ...del,
        bookingId: b.id,
        campaignTitle: b.campaignTitle,
        creatorName: b.influencerProfileId || 'Creator',
        revisionLimit: b.agreement?.revisionLimit || 2,
      }))
    );
    setDeliverables(flattened);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('influencer-store-update', loadData);
    return () => window.removeEventListener('influencer-store-update', loadData);
  }, []);

  const filteredDeliverables = deliverables.filter((d) => {
    if (filter === 'pending' && d.status !== 'draft_submitted' && d.status !== 'client_review') return false;
    if (filter === 'approved' && d.status !== 'approved') return false;
    if (filter === 'revision_requested' && d.status !== 'revision_requested') return false;
    if (filter === 'published' && d.status !== 'published') return false;

    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        d.title.toLowerCase().includes(q) ||
        d.creatorName.toLowerCase().includes(q) ||
        d.campaignTitle.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleApprove = (item: DeliverableWithBooking) => {
    demoStore.approveDeliverable(item.bookingId, item.id);
    setSuccessToast(`"${item.title}" approved! Milestone marked ready for disbursement.`);
    setReviewItem(null);
    loadData();
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const handleSendRevision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewItem || !revisionFeedback.trim()) return;

    const res = demoStore.requestDeliverableRevision(
      reviewItem.bookingId,
      reviewItem.id,
      revisionFeedback.trim()
    );

    if (!res.success) {
      setFeedbackError(res.error || 'Failed to submit revision');
      return;
    }

    setSuccessToast(`Revision request sent to ${reviewItem.creatorName}.`);
    setReviewItem(null);
    setIsRequestingRevision(false);
    setRevisionFeedback('');
    setFeedbackError('');
    loadData();
    setTimeout(() => setSuccessToast(null), 4000);
  };

  // Helper for status badge presentation
  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            Approved
          </span>
        );
      case 'draft_submitted':
      case 'client_review':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
            <Clock className="h-3.5 w-3.5 text-[#7C3AED]" />
            Submitted for Review
          </span>
        );
      case 'revision_requested':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertCircle className="h-3.5 w-3.5 text-rose-600" />
            Revision Requested
          </span>
        );
      case 'published':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
            <CheckCircle2 className="h-3.5 w-3.5 text-sky-600" />
            Live &amp; Attributed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            In Progress
          </span>
        );
    }
  };

  return (
    <ClientLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Deliverable Reviews
          </h1>
          <p className="text-sm text-slate-500">
            Review submitted content and approve or request revisions.
          </p>
        </div>

        {/* Success Toast */}
        {successToast && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 flex items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{successToast}</span>
            </div>
            <button
              type="button"
              onClick={() => setSuccessToast(null)}
              className="font-bold text-emerald-900 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter Dropdown & Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          {/* One Compact Status Filter Dropdown */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <label
              htmlFor="deliverable-filter"
              className="text-xs font-semibold text-slate-700 shrink-0 cursor-pointer"
            >
              Filter by Status:
            </label>
            <div className="relative w-full sm:w-52">
              <select
                id="deliverable-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none bg-white text-slate-800 text-xs font-medium border border-slate-200 rounded-xl px-3.5 py-2 pr-9 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#7C3AED] transition-all cursor-pointer shadow-2xs"
              >
                <option value="all">All Items</option>
                <option value="pending">Pending Review</option>
                <option value="approved">Approved</option>
                <option value="revision_requested">In Revision</option>
                <option value="published">Live</option>
              </select>
              <ChevronDown className="h-4 w-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Compact Search Field */}
          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by deliverable or creator..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50/80 hover:bg-white focus:bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20 transition-all shadow-2xs"
            />
          </div>
        </div>

        {/* Deliverables List */}
        <div className="space-y-3.5">
          {filteredDeliverables.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <CheckSquare className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-900">No deliverables found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Draft media assets submitted by creators for review will appear here.
              </p>
            </div>
          ) : (
            filteredDeliverables.map((item) => {
              const latestSub = item.submissions[item.submissions.length - 1];
              const isPending = item.status === 'draft_submitted' || item.status === 'client_review';
              const isRevision = item.status === 'revision_requested';
              const isApproved = item.status === 'approved' || item.status === 'published';
              const Icon = item.format === 'reel_short' ? Play : Video;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:border-purple-200 hover:shadow-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  {/* Left: Icon & Deliverable Details */}
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                    <div className="h-11 w-11 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0 border border-purple-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug truncate">
                        {item.title}
                      </h3>
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mt-0.5">
                        <span>Campaign: <strong className="text-slate-700 font-medium">{item.campaignTitle}</strong></span>
                        <span className="text-slate-300">•</span>
                        <span>Creator: <strong className="text-slate-700 font-medium">{item.creatorName}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Middle & Right: Status, Preview Link, Primary Action Button */}
                  <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 sm:gap-4 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                    {/* Status Badge */}
                    <div>{renderStatusBadge(item.status)}</div>

                    {/* Preview Thumbnail / Link */}
                    {latestSub && (latestSub.fileUrl || latestSub.previewUrl) && (
                      <a
                        href={latestSub.fileUrl || latestSub.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50 text-slate-600 hover:text-[#7C3AED] text-xs font-semibold transition"
                      >
                        <span>Preview Media</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}

                    {/* Primary Action Button */}
                    <div>
                      {isPending ? (
                        <button
                          type="button"
                          onClick={() => {
                            setReviewItem(item);
                            setIsRequestingRevision(false);
                            setRevisionFeedback('');
                            setFeedbackError('');
                          }}
                          className="px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                        >
                          <span>Review</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      ) : isRevision ? (
                        <button
                          type="button"
                          onClick={() => {
                            setReviewItem(item);
                            setIsRequestingRevision(false);
                            setRevisionFeedback('');
                            setFeedbackError('');
                          }}
                          className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
                        >
                          <span>View Revision</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setReviewItem(item);
                            setIsRequestingRevision(false);
                            setRevisionFeedback('');
                            setFeedbackError('');
                          }}
                          className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
                        >
                          <span>View Details</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Detailed Review Modal (Preserves all capabilities) */}
        <Modal
          isOpen={!!reviewItem}
          onClose={() => {
            setReviewItem(null);
            setIsRequestingRevision(false);
          }}
          title={reviewItem ? `Review Deliverable: ${reviewItem.title}` : 'Review Deliverable'}
          description={`Campaign: ${reviewItem?.campaignTitle} • Creator: ${reviewItem?.creatorName}`}
          maxWidth="lg"
        >
          {reviewItem && (
            <div className="space-y-5 text-xs">
              {/* Top Status & Revisions Cap Info */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 font-medium">Current Status:</span>
                  {renderStatusBadge(reviewItem.status)}
                </div>
                <div className="text-slate-600 font-medium">
                  Agreed Revisions Used:{' '}
                  <strong className={reviewItem.revisionCount >= reviewItem.revisionLimit ? 'text-rose-600' : 'text-[#7C3AED]'}>
                    {reviewItem.revisionCount} / {reviewItem.revisionLimit}
                  </strong>
                </div>
              </div>

              {/* Latest Submission Details */}
              {reviewItem.submissions.length > 0 && (
                <div className="space-y-3">
                  <div className="font-bold text-slate-900 text-sm flex items-center justify-between">
                    <span>Submitted Asset (Draft #{reviewItem.submissions.length})</span>
                    <span className="text-xs text-slate-400 font-normal">
                      Submitted: {new Date(reviewItem.submissions[reviewItem.submissions.length - 1].submittedAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Media Link */}
                  {(reviewItem.submissions[reviewItem.submissions.length - 1].fileUrl ||
                    reviewItem.submissions[reviewItem.submissions.length - 1].previewUrl) && (
                    <div className="p-3 bg-purple-50/60 border border-purple-200 rounded-xl flex items-center justify-between gap-3">
                      <div className="truncate font-mono text-purple-950 text-xs">
                        {reviewItem.submissions[reviewItem.submissions.length - 1].fileUrl ||
                          reviewItem.submissions[reviewItem.submissions.length - 1].previewUrl}
                      </div>
                      <a
                        href={
                          reviewItem.submissions[reviewItem.submissions.length - 1].fileUrl ||
                          reviewItem.submissions[reviewItem.submissions.length - 1].previewUrl
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white font-semibold text-xs shrink-0 hover:bg-[#6D28D9] transition"
                      >
                        <span>Open Asset</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}

                  {/* Caption Text */}
                  {reviewItem.submissions[reviewItem.submissions.length - 1].captionText && (
                    <div className="space-y-1">
                      <span className="text-slate-500 font-semibold block text-[11px]">Submitted Caption &amp; Tags:</span>
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 leading-relaxed font-mono text-xs">
                        {reviewItem.submissions[reviewItem.submissions.length - 1].captionText}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Request Revision Sub-Form */}
              {isRequestingRevision && (
                <form onSubmit={handleSendRevision} className="space-y-3.5 pt-2 border-t border-slate-100">
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-amber-950">
                      <AlertCircle className="h-4 w-4 text-amber-600" />
                      <span>Contractual Revision Notice:</span>
                    </div>
                    <p className="text-xs">
                      This will use revision #{reviewItem.revisionCount + 1} of {reviewItem.revisionLimit}. State clear, actionable feedback for the creator.
                    </p>
                  </div>

                  {feedbackError && (
                    <div className="p-2.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl">
                      {feedbackError}
                    </div>
                  )}

                  <div>
                    <label className="font-semibold text-slate-800 block mb-1">
                      Actionable Revision Instructions *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={revisionFeedback}
                      onChange={(e) => setRevisionFeedback(e.target.value)}
                      placeholder="e.g. Please explicitly clarify that GST e-invoices are generated directly without needing to log in to the government portal."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <Button type="button" variant="ghost" size="sm" onClick={() => setIsRequestingRevision(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="sm">
                      Submit Revision Request
                    </Button>
                  </div>
                </form>
              )}

              {/* Submission / Revision History */}
              {reviewItem.submissions.length > 1 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="font-semibold text-slate-700 block text-xs">Previous Drafts History:</span>
                  <div className="space-y-2">
                    {reviewItem.submissions.slice(0, -1).map((sub, idx) => (
                      <div key={idx} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs flex items-center justify-between">
                        <span className="font-medium text-slate-700">Draft #{sub.version ?? idx + 1}</span>
                        <span className="text-slate-400">{new Date(sub.submittedAt).toLocaleDateString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Actions Bar */}
              {!isRequestingRevision && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <Link
                    href={`/client/collaborations/${reviewItem.bookingId}`}
                    prefetch={true}
                    className="text-xs font-semibold text-[#7C3AED] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Open Full Collaboration Workspace</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>

                  <div className="flex items-center gap-2.5">
                    {reviewItem.status !== 'approved' && reviewItem.status !== 'published' && (
                      <>
                        {reviewItem.revisionCount < reviewItem.revisionLimit && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setIsRequestingRevision(true)}
                            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                          >
                            Request Revision
                          </Button>
                        )}
                        <Button
                          type="button"
                          variant="primary"
                          size="sm"
                          onClick={() => handleApprove(reviewItem)}
                          leftIcon={<CheckCircle2 className="h-4 w-4" />}
                        >
                          Approve Deliverable
                        </Button>
                      </>
                    )}

                    {(reviewItem.status === 'approved' || reviewItem.status === 'published') && (
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => setReviewItem(null)}
                      >
                        Close
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </ClientLayout>
  );
}
