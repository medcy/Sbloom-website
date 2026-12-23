'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Sparkles,
  ChevronDown,
  Layers,
  CheckCircle2,
  AlertCircle,
  Calendar,
  ExternalLink,
  ArrowRight,
  Play,
  Video,
  UploadCloud,
  Check,
} from 'lucide-react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { Button } from '@inf/components/ui/Button';
import { Modal } from '@inf/components/ui/Modal';
import { demoStore } from '@inf/data/demoStore';
import { apiClient } from '@inf/lib/apiClient';
import type { Booking, Deliverable } from '@inf/types';

export default function DeliverablesCenterPage() {
  const [bookings, setBookings] = useState<Booking[]>(demoStore.getBookings());
  const [filter, setFilter] = useState<string>('ALL');

  // Submission / Revision Modal State
  const [submittingItem, setSubmittingItem] = useState<{
    bookingId: string;
    deliverable: Deliverable;
    isRevision: boolean;
  } | null>(null);

  // View Submission Modal State
  const [viewingItem, setViewingItem] = useState<{
    bookingId: string;
    deliverable: Deliverable;
  } | null>(null);

  const [previewUrl, setPreviewUrl] = useState('');
  const [publishedUrl, setPublishedUrl] = useState('');
  const [captionText, setCaptionText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const reloadData = () => {
    setBookings(demoStore.getBookings());
  };

  useEffect(() => {
    reloadData();
    const handleUpdate = () => reloadData();
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  const primaryBooking = bookings[0];

  // Helper to format due dates nicely (e.g. Nov 12, 2026)
  const formatDueDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  // Helper to get friendly deliverable title and description matching the reference
  const getDeliverableDisplay = (d: Deliverable) => {
    if (d.id === 'del-01' || d.title.toLowerCase().includes('reel')) {
      return {
        title: 'Vertical Reel – Invoicing Workflow',
        description: '60-second reel for product feature',
        icon: Play,
      };
    }
    if (d.id === 'del-02' || d.title.toLowerCase().includes('youtube')) {
      return {
        title: 'YouTube Review – Accounting Walkthrough',
        description: 'Product review and full workflow overview',
        icon: Video,
      };
    }
    return {
      title: d.title,
      description: d.description,
      icon: Video,
    };
  };

  // Deliverables filtering logic
  const allCampaignDeliverables = primaryBooking?.deliverables || [];

  const filteredDeliverables = allCampaignDeliverables.filter((d) => {
    if (filter === 'ALL') return true;
    if (filter === 'ACTION_REQUIRED') {
      return d.status === 'revision_requested' || d.status === 'in_progress';
    }
    if (filter === 'REVIEW') {
      return d.status === 'draft_submitted' || d.status === 'client_review';
    }
    if (filter === 'APPROVED') {
      return d.status === 'approved' || d.status === 'published' || d.status === 'completed';
    }
    return true;
  });

  const handleSubmitWork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submittingItem) return;

    setIsSubmitting(true);
    try {
      await apiClient.submitDeliverableWork(submittingItem.bookingId, submittingItem.deliverable.id, {
        submissionType: publishedUrl ? 'published_evidence' : 'revision',
        previewUrl: previewUrl || undefined,
        publishedUrl: publishedUrl || undefined,
        captionText: captionText || undefined,
      });

      setIsSubmitting(false);
      setSubmittingItem(null);
      setPreviewUrl('');
      setPublishedUrl('');
      setCaptionText('');
      setFeedback('Content successfully submitted for client review.');
      setTimeout(() => setFeedback(null), 4000);
      reloadData();
    } catch (err) {
      setIsSubmitting(false);
      setFeedback('Error submitting deliverable.');
    }
  };

  return (
    <InfluencerLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* 1. Page Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Deliverables
          </h1>
          <p className="text-sm text-slate-500">
            Track and submit your campaign content.
          </p>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 flex items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{feedback}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="font-bold text-emerald-900 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 2. Filter Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
          <label
            htmlFor="deliverables-filter"
            className="text-sm font-semibold text-slate-700 shrink-0 cursor-pointer"
          >
            Filter by status
          </label>
          <div className="relative w-full sm:w-60">
            <select
              id="deliverables-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full appearance-none bg-white text-slate-800 text-sm font-medium border border-slate-200 rounded-xl px-4 py-2.5 pr-10 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#7C3AED] transition-all cursor-pointer shadow-2xs"
            >
              <option value="ALL">All deliverables</option>
              <option value="ACTION_REQUIRED">Action Required / Revisions</option>
              <option value="REVIEW">Under Client Review</option>
              <option value="APPROVED">Approved &amp; Live</option>
            </select>
            <ChevronDown className="h-4 w-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* 3. Simplified Campaign Card */}
        {primaryBooking && (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] p-6 sm:p-7 space-y-6">
            {/* Campaign Card Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Layers className="h-5 w-5" />
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Cloud Accounting Suite Launch
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <CheckCircle2 className="h-3 w-3" /> In Progress
                  </span>
                  <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                    | {primaryBooking.deliverables.length} deliverables
                  </span>
                </div>
              </div>

              <Link
                href={`/collaborations/${primaryBooking.id}`}
                prefetch={true}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50 hover:text-[#7C3AED] text-slate-700 text-xs font-semibold transition cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open workspace</span>
              </Link>
            </div>

            {/* 4. Deliverable Rows */}
            <div className="space-y-4">
              {filteredDeliverables.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 rounded-xl bg-slate-50 border border-dashed border-slate-200">
                  No deliverables match the selected filter.
                </div>
              ) : (
                filteredDeliverables.map((item) => {
                  const display = getDeliverableDisplay(item);
                  const Icon = display.icon;
                  const isApproved = item.status === 'approved' || item.status === 'published' || item.status === 'completed';
                  const isRevision = item.status === 'revision_requested';
                  const latestSubmission = item.submissions[item.submissions.length - 1];

                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50/80 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all"
                    >
                      {/* Left: Icon, Title & Subtitle */}
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                        <div className="h-10 w-10 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                            {display.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {display.description}
                          </p>
                        </div>
                      </div>

                      {/* Middle & Right: Status, Due Date & Action Button */}
                      <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 sm:gap-4 shrink-0">
                        {/* Status Badge */}
                        <div>
                          {isApproved ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                              <span>Approved</span>
                            </span>
                          ) : isRevision ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                              <AlertCircle className="h-3.5 w-3.5 text-rose-600" />
                              <span>Revision requested</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                              <span>In Progress</span>
                            </span>
                          )}
                        </div>

                        {/* Due Date */}
                        <div className="text-xs text-slate-500 flex items-center gap-1.5">
                          <span className="text-slate-300 hidden sm:inline">|</span>
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          <span>Due {formatDueDate(item.dueDate)}</span>
                        </div>

                        {/* Action Button */}
                        <div>
                          {isApproved ? (
                            <button
                              type="button"
                              onClick={() =>
                                setViewingItem({
                                  bookingId: primaryBooking.id,
                                  deliverable: item,
                                })
                              }
                              className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
                            >
                              <span>View submission</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setSubmittingItem({
                                  bookingId: primaryBooking.id,
                                  deliverable: item,
                                  isRevision: isRevision,
                                });
                                setPreviewUrl(latestSubmission?.previewUrl || '');
                              }}
                              className="px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                            >
                              <span>Upload revision</span>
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
          </div>
        )}

        {/* Upload Submission / Revision Modal */}
        <Modal
          isOpen={!!submittingItem}
          onClose={() => setSubmittingItem(null)}
          title={submittingItem?.isRevision ? 'Upload Revised Content Draft' : 'Upload Content Submission'}
          description={`Submit your updated work for ${submittingItem?.deliverable.title}.`}
          maxWidth="md"
        >
          {submittingItem && (
            <form onSubmit={handleSubmitWork} className="space-y-4 text-xs">
              {/* Show Client Revision Notes if revision requested */}
              {submittingItem.isRevision && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-amber-950">
                    <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                    <span>Client Revision Feedback:</span>
                  </div>
                  <p className="leading-relaxed pl-5.5 text-xs text-amber-900">
                    Please explicitly clarify that GST e-invoices are generated directly without needing to log in to the government portal.
                  </p>
                </div>
              )}

              <div>
                <label className="font-semibold text-slate-800 block mb-1">
                  Unlisted Preview Video URL (YouTube / Vimeo / Cloud Drive)
                </label>
                <input
                  type="url"
                  required
                  value={previewUrl}
                  onChange={(e) => setPreviewUrl(e.target.value)}
                  placeholder="https://youtube.com/watch?v=unlisted-v2-preview"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20 text-xs font-mono outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-800 block mb-1">
                  Final Public Social Post URL (Optional for draft review)
                </label>
                <input
                  type="url"
                  value={publishedUrl}
                  onChange={(e) => setPublishedUrl(e.target.value)}
                  placeholder="https://instagram.com/reel/your-published-post"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20 text-xs font-mono outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-800 block mb-1">
                  Revision Notes &amp; Clarification for Client
                </label>
                <textarea
                  rows={3}
                  value={captionText}
                  onChange={(e) => setCaptionText(e.target.value)}
                  placeholder="Describe changes made to address feedback..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-slate-900 text-xs focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20 outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <Button type="button" variant="ghost" size="sm" onClick={() => setSubmittingItem(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" isLoading={isSubmitting}>
                  Submit for Client Review
                </Button>
              </div>
            </form>
          )}
        </Modal>

        {/* View Submission Modal */}
        <Modal
          isOpen={!!viewingItem}
          onClose={() => setViewingItem(null)}
          title={`Submission Details: ${viewingItem?.deliverable.title}`}
          description="View submitted video assets, caption copies, and approval records."
          maxWidth="md"
        >
          {viewingItem && (
            <div className="space-y-4 text-xs">
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">
                  This deliverable has been signed off and approved.
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-slate-500">Asset Submission:</div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs flex items-center justify-between gap-2">
                  <span className="truncate">
                    {viewingItem.deliverable.submissions?.[viewingItem.deliverable.submissions.length - 1]?.previewUrl ||
                      viewingItem.deliverable.submissions?.[viewingItem.deliverable.submissions.length - 1]?.fileUrl ||
                      'No asset URL recorded'}
                  </span>
                </div>
              </div>

              {viewingItem.deliverable.submissions?.[viewingItem.deliverable.submissions.length - 1]?.captionText && (
                <div className="space-y-1">
                  <div className="text-slate-500 font-medium">Caption Copy:</div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 leading-relaxed text-xs">
                    {viewingItem.deliverable.submissions[viewingItem.deliverable.submissions.length - 1].captionText}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <Button type="button" variant="primary" size="sm" onClick={() => setViewingItem(null)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </InfluencerLayout>
  );
}
