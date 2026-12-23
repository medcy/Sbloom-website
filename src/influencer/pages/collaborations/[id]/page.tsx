'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { useParams } from '@inf/next-shims/navigation';
import {
  Handshake,
  Building2,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Video,
  CheckCircle2,
  AlertCircle,
  FileText,
  Lock,
  ChevronLeft,
  Share2,
  ExternalLink,
  DollarSign,
  TrendingUp,
} from 'lucide-react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@inf/components/ui/Card';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { Modal } from '@inf/components/ui/Modal';
import { demoStore } from '@inf/data/demoStore';
import { formatCurrency, formatDate } from '@inf/lib/utils';
import type { Booking, Deliverable } from '@inf/types';

export default function CollaborationWorkspaceDetailPage() {
  const params = useParams();
  const bookingId = (params?.id as string) || 'book-finledger-01';

  const [booking, setBooking] = useState<Booking | undefined>(demoStore.getBookingById(bookingId));
  const [activeTab, setActiveTab] = useState<'deliverables' | 'agreement' | 'tracking' | 'payments'>('deliverables');

  // Submit revision modal
  const [activeDeliverableForSubmission, setActiveDeliverableForSubmission] = useState<Deliverable | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [publishedUrl, setPublishedUrl] = useState('');
  const [captionText, setCaptionText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const reloadBooking = () => {
    setBooking(demoStore.getBookingById(bookingId));
  };

  useEffect(() => {
    reloadBooking();
    const handleUpdate = () => reloadBooking();
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, [bookingId]);

  if (!booking) {
    return (
      <InfluencerLayout title="Collaboration Not Found">
        <div className="p-8 text-center bg-white rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500 mb-4">No active booking matching ID {bookingId}.</p>
          <Link href="/collaborations">
            <Button variant="secondary" size="sm">Back to Collaborations</Button>
          </Link>
        </div>
      </InfluencerLayout>
    );
  }

  const trackingAsset = demoStore.getTrackingAssets().find((t) => t.bookingId === booking.id) || demoStore.getTrackingAssets()[0];
  const earnings = demoStore.getEarnings().filter((e) => e.bookingId === booking.id);

  const handleWorkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDeliverableForSubmission) return;

    setIsSubmitting(true);
    setTimeout(() => {
      demoStore.submitDeliverableWork(booking.id, activeDeliverableForSubmission.id, {
        submissionType: publishedUrl ? 'published_evidence' : 'revision',
        previewUrl: previewUrl || undefined,
        publishedUrl: publishedUrl || undefined,
        captionText: captionText || undefined,
      });

      setIsSubmitting(false);
      setActiveDeliverableForSubmission(null);
      setPreviewUrl('');
      setPublishedUrl('');
      setCaptionText('');
      setFeedback('Content successfully submitted for client review.');
      setTimeout(() => setFeedback(null), 4000);
      reloadBooking();
    }, 600);
  };

  return (
    <InfluencerLayout
      title={booking.campaignTitle}
      description={`Collaboration workspace with ${booking.clientName}. Manage deliverable submissions, review agreed terms, and track payment records.`}
      actions={
        <div className="flex items-center gap-2">
          <Link href="/collaborations">
            <Button variant="outline" size="sm" leftIcon={<ChevronLeft className="h-4 w-4" />}>
              All Collaborations
            </Button>
          </Link>
          <Link href="/deliverables">
            <Button variant="primary" size="sm" leftIcon={<Video className="h-4 w-4" />}>
              Deliverables Center
            </Button>
          </Link>
        </div>
      }
    >
      {/* Top Contract Summary Bar */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
              {booking.id}
            </span>
            <StatusBadge status={booking.status} />
            <span className="text-xs text-slate-400">
              Confirmed on {formatDate(booking.confirmedAt)}
            </span>
          </div>
          <div className="text-sm font-bold text-slate-800">
            Client: {booking.clientName}
          </div>
        </div>

        <div className="flex items-center gap-6 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Agreed Fixed Fee
            </span>
            <span className="text-xl font-black text-purple-700 font-mono">
              {formatCurrency(booking.confirmedFee, booking.currency)}
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Agreed Revision Terms
            </span>
            <span className="text-sm font-bold text-slate-800">
              {booking.agreement?.revisionLimit || 1} Round(s) (Agreed)
            </span>
          </div>
        </div>
      </div>

      {feedback && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-semibold">
        {[
          { id: 'deliverables', label: 'Milestone Deliverables' },
          { id: 'agreement', label: 'Locked Agreement Snapshot' },
          { id: 'tracking', label: 'Attribution & Tracking Assets' },
          { id: 'payments', label: 'Payment Schedule' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 relative transition-colors ${
              activeTab === tab.id
                ? 'text-purple-700 border-b-2 border-purple-700 font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: DELIVERABLES CHECKLIST */}
      {activeTab === 'deliverables' && (
        <div className="space-y-4">
          {booking.deliverables.map((del, index) => (
            <Card key={del.id} className="border-slate-200 shadow-xs">
              <div className="p-5 space-y-4">
                {/* Deliverable Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                        Milestone {index + 1}
                      </span>
                      <StatusBadge status={del.status} />
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Due {del.dueDate}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">{del.title}</h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant={del.status === 'revision_requested' ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setActiveDeliverableForSubmission(del)}
                    >
                      {del.status === 'revision_requested' ? 'Submit Revision' : 'Upload Submission'}
                    </Button>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{del.description}</p>

                {/* Submissions & Revision History */}
                {del.submissions.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Submission History ({del.submissions.length} Version{del.submissions.length > 1 ? 's' : ''}):
                    </span>
                    {del.submissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800">
                            Version {sub.version} ({sub.submissionType.toUpperCase().replace(/_/g, ' ')})
                          </span>
                          <span className="text-slate-400 text-[11px]">{formatDate(sub.submittedAt)}</span>
                        </div>

                        {sub.previewUrl && (
                          <div className="flex items-center gap-1 text-indigo-600">
                            <span className="text-slate-500">Preview:</span>
                            <a href={sub.previewUrl} target="_blank" rel="noopener noreferrer" className="hover:underline font-mono">
                              {sub.previewUrl}
                            </a>
                          </div>
                        )}

                        {sub.publishedUrl && (
                          <div className="flex items-center gap-1 text-teal-700 font-bold">
                            <span>Live Published URL:</span>
                            <a href={sub.publishedUrl} target="_blank" rel="noopener noreferrer" className="hover:underline font-mono">
                              {sub.publishedUrl}
                            </a>
                          </div>
                        )}

                        {sub.captionText && (
                          <p className="text-slate-600 italic bg-white p-2 rounded border border-slate-200 text-[11px]">
                            "{sub.captionText}"
                          </p>
                        )}

                        {sub.clientFeedback && (
                          <div className="p-2.5 rounded bg-amber-50 border border-amber-200 text-amber-900 text-[11px] space-y-0.5">
                            <strong className="block">Client Review Feedback:</strong>
                            <p>{sub.clientFeedback}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* TAB 2: AGREEMENT SNAPSHOT */}
      {activeTab === 'agreement' && booking.agreement && (
        <Card className="border-indigo-100 shadow-xs">
          <CardHeader className="bg-gradient-to-r from-indigo-50/60 to-white border-b border-indigo-100 pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-indigo-600" />
                <CardTitle className="text-base text-indigo-950">
                  Confirmed Collaboration Agreement Snapshot
                </CardTitle>
              </div>
              <Badge variant="emerald" size="sm">
                Locked & Accepted by Both Parties
              </Badge>
            </div>
            <CardDescription className="text-xs">
              Agreement ID: <span className="font-mono">{booking.agreement.id}</span> • Locked at{' '}
              {formatDate(booking.agreement.lockedAt || booking.confirmedAt)}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 pt-5 text-xs text-slate-700 leading-relaxed">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                  Agreed Fixed Fee
                </span>
                <span className="text-lg font-black text-slate-900 font-mono">
                  {formatCurrency(booking.agreement.confirmedFixedFee, booking.agreement.currency)}
                </span>
                <span className="text-[11px] text-slate-500 block">
                  Payment Schedule: {booking.agreement.paymentSchedule.toUpperCase()}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                  Agreed Client Revisions
                </span>
                <span className="text-lg font-black text-slate-900">
                  {booking.agreement.revisionLimit} Round(s) Included in Agreement
                </span>
                <span className="text-[11px] text-slate-500 block">
                  Negotiated terms per agreement; revisions must adhere strictly to the approved campaign terms.
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-1">Content Usage License Terms</h4>
              <p className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                {booking.agreement.usageRightsTerms} (Duration: {booking.agreement.usageRightsPeriod || '12 Months'})
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-1">Mandatory Sponsorship Disclosure</h4>
              <p className="bg-slate-50 p-3 rounded-lg border border-slate-200 font-mono text-[11px] text-indigo-900">
                {booking.agreement.sponsorshipDisclosure}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-1">Cancellation & Dispute Policy</h4>
              <p className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                {booking.agreement.cancellationTerms}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* TAB 3: TRACKING & ATTRIBUTION */}
      {activeTab === 'tracking' && (
        trackingAsset ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <Card>
                <CardHeader className="border-b border-slate-100 pb-3">
                  <CardTitle className="text-sm">Assigned Attribution Assets</CardTitle>
                  <CardDescription className="text-xs">
                    Include your unique tracking link and code in your published captions and video description.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-4 text-xs">
                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Dedicated Tracking URL</span>
                    <div className="flex items-center gap-2">
                      <code className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-indigo-700 font-mono flex-1 break-all text-[11px]">
                        {trackingAsset.trackingUrl}
                      </code>
                      <Button variant="secondary" size="sm" onClick={() => alert('Tracking URL copied to clipboard.')}>
                        Copy URL
                      </Button>
                    </div>
                  </div>

                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Exclusive Referral Promo Code</span>
                    <div className="flex items-center gap-2">
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-mono font-bold text-sm tracking-wider">
                        {trackingAsset.promoCode || 'N/A'}
                      </div>
                      <Button variant="secondary" size="sm" onClick={() => alert('Promo code copied.')}>
                        Copy Code
                      </Button>
                    </div>
                  </div>

                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Placement Instructions</span>
                    <p className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-600">
                      {trackingAsset.placementInstructions || 'None specified.'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="text-center">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Dynamic Campaign QR Code</CardTitle>
                  <CardDescription className="text-xs">For stories or offline media</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {trackingAsset.qrCodeUrl ? (
                    <div className="p-4 bg-white border border-slate-200 rounded-xl inline-block shadow-2xs">
                      <img
                        src={trackingAsset.qrCodeUrl}
                        alt="Tracking QR Code"
                        className="h-36 w-36 mx-auto"
                      />
                    </div>
                  ) : (
                    <div className="p-4 text-xs text-slate-400">QR asset not generated.</div>
                  )}
                  <p className="text-[11px] text-slate-400">
                    Scans route directly through the platform attribution tracker.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center text-xs text-slate-500">
              No tracking links or attribution assets have been assigned to this collaboration yet.
            </CardContent>
          </Card>
        )
      )}

      {/* TAB 4: PAYMENTS SCHEDULE */}
      {activeTab === 'payments' && (
        <Card>
          <CardHeader className="border-b border-slate-100 pb-3">
            <CardTitle className="text-sm">Milestone Payment Breakdown</CardTitle>
            <CardDescription className="text-xs">
              Fixed fees released per deliverable approval under the confirmed agreement.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-4">
            {earnings.map((pay) => (
              <div
                key={pay.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] text-slate-400 font-bold">{pay.id}</span>
                    <StatusBadge status={pay.status} />
                  </div>
                  <div className="font-bold text-slate-900">{pay.milestoneDescription}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {pay.paidAt ? `Paid on ${formatDate(pay.paidAt)}` : `Scheduled due ${pay.dueDate}`}
                    {pay.transactionReference && ` • Ref: ${pay.transactionReference}`}
                  </div>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <div className="text-sm font-black text-slate-900 font-mono">
                    {formatCurrency(pay.amount, pay.currency)}
                  </div>
                  {pay.receiptUrl && (
                    <button
                      type="button"
                      onClick={() => alert('Simulating PDF invoice receipt download.')}
                      className="text-[11px] text-indigo-600 font-semibold hover:underline"
                    >
                      Download Invoice Receipt
                    </button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Work Submission Modal */}
      <Modal
        isOpen={!!activeDeliverableForSubmission}
        onClose={() => setActiveDeliverableForSubmission(null)}
        title={`Submit Work: ${activeDeliverableForSubmission?.title}`}
        description="Upload draft video preview links or final published content URLs."
        maxWidth="md"
      >
        <form onSubmit={handleWorkSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-800 block mb-1">
              Unlisted Preview Video URL (YouTube / Vimeo / Drive)
            </label>
            <input
              type="url"
              value={previewUrl}
              onChange={(e) => setPreviewUrl(e.target.value)}
              placeholder="https://youtube.com/watch?v=unlisted-preview"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 focus:border-indigo-500 text-xs font-mono"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-800 block mb-1">
              Final Published Social URL (If publishing live post)
            </label>
            <input
              type="url"
              value={publishedUrl}
              onChange={(e) => setPublishedUrl(e.target.value)}
              placeholder="https://instagram.com/reel/live-post-id"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 focus:border-indigo-500 text-xs font-mono"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Provide this once the draft has been approved and published live.
            </p>
          </div>

          <div>
            <label className="font-semibold text-slate-800 block mb-1">
              Post Caption & Sponsorship Disclosure Tags
            </label>
            <textarea
              rows={3}
              value={captionText}
              onChange={(e) => setCaptionText(e.target.value)}
              placeholder="Include required #ad and brand sponsorship disclosure tags..."
              className="w-full p-2.5 rounded-lg border border-slate-200 text-slate-900 text-xs"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <Button type="button" variant="ghost" size="sm" onClick={() => setActiveDeliverableForSubmission(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" isLoading={isSubmitting}>
              Submit for Review
            </Button>
          </div>
        </form>
      </Modal>
    </InfluencerLayout>
  );
}

