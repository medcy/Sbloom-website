'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { useParams, useRouter } from '@inf/next-shims/navigation';
import {
  ArrowLeft,
  Handshake,
  CheckCircle2,
  AlertCircle,
  FileText,
  Video,
  DollarSign,
  MessageSquare,
  Lock,
  ExternalLink,
  Clock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Badge } from '@inf/components/ui/Badge';
import { Modal } from '@inf/components/ui/Modal';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { demoStore } from '@inf/data/demoStore';
import type { Booking, Deliverable } from '@inf/types';

export default function ClientCollaborationWorkspacePage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = (params?.id as string) || 'book-finledger-01';

  const [booking, setBooking] = useState<Booking | undefined>(undefined);
  const [activeTab, setActiveTab] = useState<'agreement' | 'deliverables' | 'revisions' | 'payouts'>('deliverables');

  // Revision Modal State
  const [revisionModalOpen, setRevisionModalOpen] = useState(false);
  const [targetDeliverable, setTargetDeliverable] = useState<Deliverable | null>(null);
  const [revisionFeedback, setRevisionFeedback] = useState('');
  const [feedbackError, setFeedbackError] = useState('');

  // Approval Success Modal
  const [approveSuccessModal, setApproveSuccessModal] = useState(false);
  const [approvedDelTitle, setApprovedDelTitle] = useState('');

  useEffect(() => {
    const b = demoStore.getBookingById(bookingId) || demoStore.getClientBookings()[0];
    setBooking(b);

    const handleUpdate = () => {
      const updated = demoStore.getBookingById(bookingId) || demoStore.getClientBookings()[0];
      setBooking(updated);
    };

    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, [bookingId]);

  if (!booking) {
    return (
      <ClientLayout>
        <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">Collaboration Not Found</h2>
          <p className="text-xs text-slate-500">No collaboration booking found for this identifier.</p>
          <Link href="/client/collaborations">
            <Button variant="outline" size="sm">Back to Collaborations</Button>
          </Link>
        </div>
      </ClientLayout>
    );
  }

  const creatorName = booking.influencerProfileId || 'Creator';
  const revisionLimit = booking.agreement?.revisionLimit || 2;

  const handleApprove = (deliverable: Deliverable) => {
    demoStore.approveDeliverable(booking.id, deliverable.id);
    setApprovedDelTitle(deliverable.title);
    setApproveSuccessModal(true);
  };

  const handleOpenRevision = (deliverable: Deliverable) => {
    setTargetDeliverable(deliverable);
    setRevisionFeedback('');
    setFeedbackError('');
    setRevisionModalOpen(true);
  };

  const handleSendRevision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetDeliverable || !revisionFeedback.trim()) return;

    const res = demoStore.requestDeliverableRevision(
      booking.id,
      targetDeliverable.id,
      revisionFeedback.trim()
    );

    if (!res.success) {
      setFeedbackError(res.error || 'Failed to submit revision');
      return;
    }

    setRevisionModalOpen(false);
    setRevisionFeedback('');
  };

  const auditSubmissions = booking.deliverables.flatMap((d) =>
    d.submissions
      .filter((s) => s.clientFeedback)
      .map((s) => ({
        id: s.id,
        deliverableTitle: d.title,
        feedback: s.clientFeedback as string,
        date: s.submittedAt,
        version: s.version,
      }))
  );

  const milestones = [
    {
      id: 'm-01',
      title: '50% on First Deliverable Sign-Off',
      amount: Math.round(booking.confirmedFee * 0.5),
      status: booking.deliverables[0]?.status === 'approved' || booking.deliverables[0]?.status === 'published' ? 'paid' : 'pending',
    },
    {
      id: 'm-02',
      title: '50% on Final Deliverable Live Verification',
      amount: Math.round(booking.confirmedFee * 0.5),
      status: booking.deliverables.every((d) => d.status === 'published' || d.status === 'completed') ? 'paid' : 'pending',
    },
  ];

  return (
    <ClientLayout
      title={booking.campaignTitle}
      description={`Locked Agreement: #${booking.id} • Creator: ${creatorName}`}
      actions={
        <Link href="/client/collaborations">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            All Collaborations
          </Button>
        </Link>
      }
    >
      {/* 4-Tab Workspace Navigation */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-bold overflow-x-auto pb-px">
        <button
          onClick={() => setActiveTab('deliverables')}
          className={`pb-3 transition relative shrink-0 ${
            activeTab === 'deliverables'
              ? 'text-purple-700 border-b-2 border-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Deliverables &amp; Creative Review ({booking.deliverables.length})
        </button>
        <button
          onClick={() => setActiveTab('agreement')}
          className={`pb-3 transition relative shrink-0 ${
            activeTab === 'agreement'
              ? 'text-purple-700 border-b-2 border-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Locked Agreement Terms
        </button>
        <button
          onClick={() => setActiveTab('revisions')}
          className={`pb-3 transition relative shrink-0 ${
            activeTab === 'revisions'
              ? 'text-purple-700 border-b-2 border-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Revision Audit Trail ({auditSubmissions.length})
        </button>
        <button
          onClick={() => setActiveTab('payouts')}
          className={`pb-3 transition relative shrink-0 ${
            activeTab === 'payouts'
              ? 'text-purple-700 border-b-2 border-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Milestones &amp; Disbursements
        </button>
      </div>

      {/* Tab 1: Deliverables Review */}
      {activeTab === 'deliverables' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {booking.deliverables.map((del, idx) => {
              const latestSubmission = del.submissions[del.submissions.length - 1];

              return (
                <div
                  key={del.id}
                  className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs hover:border-purple-200 transition-all space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="h-6 w-6 rounded-lg bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <h3 className="text-base font-bold text-slate-900">{del.title}</h3>
                      <StatusBadge status={del.status} />
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-400">
                        Agreed Revisions Used:{' '}
                        <strong
                          className={
                            del.revisionCount >= revisionLimit
                              ? 'text-red-600'
                              : 'text-purple-700'
                          }
                        >
                          {del.revisionCount} / {revisionLimit}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600">{del.description}</p>

                  {/* Submission Preview Card */}
                  {latestSubmission ? (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">
                          {latestSubmission.submissionType === 'draft' ? 'Draft 1 Video Asset' : 'Published Live Evidence'}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Submitted: {new Date(latestSubmission.submittedAt).toLocaleDateString()}
                        </span>
                      </div>

                      {latestSubmission.fileUrl && (
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500">Asset File:</span>
                          <a
                            href={latestSubmission.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-purple-600 hover:underline flex items-center gap-1 font-mono text-xs"
                          >
                            <span>Inspect Media Draft File</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      )}

                      {latestSubmission.publishedUrl && (
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500">Live Post URL:</span>
                          <a
                            href={latestSubmission.publishedUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-purple-600 hover:underline flex items-center gap-1 font-mono text-xs"
                          >
                            <span>{latestSubmission.publishedUrl}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      )}

                      {latestSubmission.captionText && (
                        <div>
                          <span className="text-slate-400 block text-[10px] uppercase font-bold">Included Caption / Copy:</span>
                          <p className="text-slate-700 mt-0.5 bg-white p-2.5 rounded-lg border border-slate-200 leading-relaxed font-mono text-[11px]">
                            {latestSubmission.captionText}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-400 text-center">
                      Creator has not submitted Draft 1 yet. Work in progress.
                    </div>
                  )}

                  {/* Action Controls for Client */}
                  {del.status !== 'approved' && del.status !== 'published' && (
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                      <div className="text-xs text-slate-500">
                        {del.revisionCount >= revisionLimit ? (
                          <span className="text-red-600 font-semibold">
                            Agreed revision limit reached. Approve deliverable or proceed to final publication.
                          </span>
                        ) : (
                          <span>
                            {revisionLimit - del.revisionCount} revisions remaining before final lock.
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {del.revisionCount < revisionLimit && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenRevision(del)}
                            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                          >
                            Request Revision
                          </Button>
                        )}
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleApprove(del)}
                          leftIcon={<CheckCircle2 className="h-4 w-4" />}
                        >
                          Approve Deliverable
                        </Button>
                      </div>
                    </div>
                  )}

                  {del.status === 'approved' && (
                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between text-xs text-emerald-800">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>Deliverable approved! Creator has been authorized to publish live.</span>
                      </div>
                      <Badge variant="emerald" size="sm">
                        Approved
                      </Badge>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Locked Agreement Terms */}
      {activeTab === 'agreement' && (
        <Card className="border-slate-100">
          <CardContent className="p-6 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="font-mono text-purple-700 font-bold uppercase tracking-wider text-[11px] block">
                  Legally Binding Collaboration Agreement
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">{booking.campaignTitle}</h3>
              </div>
              <Badge variant="emerald" size="sm">
                Locked &amp; Confirmed
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50/70 rounded-xl border border-slate-100 space-y-1">
                <span className="text-slate-400 block text-[11px]">Hired Content Creator</span>
                <strong className="text-sm font-bold text-slate-900">{creatorName}</strong>
                <p className="text-[11px] text-slate-500">Profile ID: {booking.influencerProfileId}</p>
              </div>

              <div className="p-4 bg-slate-50/70 rounded-xl border border-slate-100 space-y-1">
                <span className="text-slate-400 block text-[11px]">Corporate Client Entity</span>
                <strong className="text-sm font-bold text-slate-900">{booking.clientName}</strong>
                <p className="text-[11px] text-slate-500">Outer Ring Road, Bengaluru</p>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4">
              <h4 className="font-bold text-slate-900">Contract Parameters</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white border border-slate-200 rounded-xl">
                  <span className="text-slate-400 block text-[10px]">Agreed Fixed Fee:</span>
                  <strong className="text-slate-900 font-bold text-sm">
                    ₹{(booking.confirmedFee || 60000).toLocaleString('en-IN')} INR
                  </strong>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-xl">
                  <span className="text-slate-400 block text-[10px]">Contract Revision Limit:</span>
                  <strong className="text-slate-900 font-bold text-sm">Max {revisionLimit} Revisions Guaranteed</strong>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-xl">
                  <span className="text-slate-400 block text-[10px]">Disbursement Model:</span>
                  <strong className="text-slate-900 font-bold text-sm">Direct Milestone Settlement</strong>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 3: Revision Audit Trail */}
      {activeTab === 'revisions' && (
        <Card className="border-slate-100">
          <CardContent className="p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900">Structured Revision &amp; Feedback Audit Log</h3>
            <div className="space-y-3">
              {auditSubmissions.length === 0 ? (
                <div className="p-4 bg-slate-50 rounded-xl text-slate-400 text-center">
                  No revision requests logged yet.
                </div>
              ) : (
                auditSubmissions.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border bg-purple-50/50 border-purple-200 text-purple-950 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">
                        Revision Request #{item.version} • {item.deliverableTitle}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(item.date).toLocaleString()}
                      </span>
                    </div>
                    <p className="leading-relaxed whitespace-pre-line text-xs">{item.feedback}</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 4: Milestones & Disbursements */}
      {activeTab === 'payouts' && (
        <Card className="border-slate-100">
          <CardContent className="p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900">Milestone Disbursement Records</h3>
            <div className="space-y-3">
              {milestones.map((m, idx) => (
                <div
                  key={m.id}
                  className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">
                        Milestone {idx + 1}: {m.title}
                      </span>
                      <Badge variant={m.status === 'paid' ? 'emerald' : 'amber'} size="sm">
                        {m.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Agreed Amount: <strong>₹{m.amount.toLocaleString('en-IN')} INR</strong>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {m.status === 'paid' ? (
                      <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        Disbursed &amp; Verified
                      </span>
                    ) : (
                      <span className="text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                        Pending Deliverable Approval
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Revision Request Modal */}
      <Modal
        isOpen={revisionModalOpen}
        onClose={() => setRevisionModalOpen(false)}
        title={targetDeliverable ? `Request Revision: ${targetDeliverable.title}` : 'Request Revision'}
      >
        <form onSubmit={handleSendRevision} className="space-y-4 text-xs">
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-800 space-y-1">
            <div className="font-bold">Agreed Revision Guarantee:</div>
            <div>
              Current Revision Count:{' '}
              <strong>
                {targetDeliverable?.revisionCount || 0} of {revisionLimit}
              </strong>
              . Submitting this form will log formal revision #{((targetDeliverable?.revisionCount || 0) + 1)}.
            </div>
          </div>

          {feedbackError && (
            <div className="p-2.5 bg-red-50 text-red-700 border border-red-200 rounded-xl">
              {feedbackError}
            </div>
          )}

          <div>
            <label className="font-semibold text-slate-700 block mb-1">
              Structured Revision Notes &amp; Specific Changes Required *
            </label>
            <textarea
              rows={4}
              required
              value={revisionFeedback}
              onChange={(e) => setRevisionFeedback(e.target.value)}
              placeholder="e.g. Please increase voice volume between 0:45-1:15 and adjust product title text overlay to bold."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-purple-500"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={() => setRevisionModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" leftIcon={<RotateCcw className="h-3.5 w-3.5" />}>
              Submit Formal Revision
            </Button>
          </div>
        </form>
      </Modal>

      {/* Deliverable Approved Modal */}
      <Modal
        isOpen={approveSuccessModal}
        onClose={() => setApproveSuccessModal(false)}
        title="Deliverable Approved!"
      >
        <div className="text-center space-y-3 py-2 text-xs">
          <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Sign-Off Confirmed</h3>
            <p className="text-slate-600 mt-1">
              You approved &ldquo;{approvedDelTitle}&rdquo;. Creator {creatorName} has been authorized to publish and submit the live URL for milestone disbursement.
            </p>
          </div>
          <div className="pt-2">
            <Button variant="primary" size="sm" className="w-full" onClick={() => setApproveSuccessModal(false)}>
              Back to Deliverables
            </Button>
          </div>
        </div>
      </Modal>
    </ClientLayout>
  );
}
