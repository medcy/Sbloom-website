'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { useParams, useRouter } from '@inf/next-shims/navigation';
import {
  Compass,
  Building2,
  Calendar,
  Clock,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Video,
  FileText,
  Lock,
  ArrowRight,
  ChevronLeft,
  Share2,
} from 'lucide-react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@inf/components/ui/Card';
import { Modal } from '@inf/components/ui/Modal';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { demoStore } from '@inf/data/demoStore';
import { apiClient } from '@inf/lib/apiClient';
import { formatCurrency } from '@inf/lib/utils';
import type { CampaignApplication } from '@inf/types';

export default function CampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const campaignId = (params?.id as string) || 'camp-finledger-01';

  const campaign = demoStore.getCampaignById(campaignId) || demoStore.getCampaigns()[0];
  const profile = demoStore.getProfile();

  // Application check
  const [existingApp, setExistingApp] = useState<CampaignApplication | undefined>(
    campaign ? demoStore.getApplicationByCampaignId(campaign.id) : undefined
  );

  // Proposal Form Modal State
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [proposedFixedFee, setProposedFixedFee] = useState<string>('');
  const [contentApproach, setContentApproach] = useState('');
  const [proposedTimeline, setProposedTimeline] = useState('');
  const [sampleLinks, setSampleLinks] = useState('');
  const [termsConfirmed, setTermsConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!campaign) return;
    setExistingApp(demoStore.getApplicationByCampaignId(campaign.id));
    const handleUpdate = () => {
      setExistingApp(demoStore.getApplicationByCampaignId(campaign.id));
    };
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, [campaign]);

  if (!campaign) {
    return (
      <InfluencerLayout>
        <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">Campaign Not Found</h2>
          <p className="text-xs text-slate-500">This campaign post is unavailable or has not been published yet.</p>
          <Link href="/campaigns">
            <Button variant="outline" size="sm">Back to Discover Campaigns</Button>
          </Link>
        </div>
      </InfluencerLayout>
    );
  }

  const handleProposalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const feeNum = parseFloat(proposedFixedFee);
    if (!feeNum || feeNum <= 0) {
      setFeedback({ type: 'error', text: 'Please enter a valid proposed fixed fee.' });
      return;
    }
    if (!contentApproach.trim()) {
      setFeedback({ type: 'error', text: 'Please outline your creative content approach.' });
      return;
    }
    if (!termsConfirmed) {
      setFeedback({ type: 'error', text: 'Please confirm that you have read and agree to the campaign requirements.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiClient.submitProposal(campaign.id, {
        proposedFixedFee: feeNum,
        contentApproach: contentApproach.trim(),
        proposedTimeline: proposedTimeline.trim(),
        sampleLinks: sampleLinks.split('\n').filter(Boolean),
      });
      setIsSubmitting(false);

      if (res.success && res.data) {
        setIsApplyModalOpen(false);
        setExistingApp(res.data);
        setFeedback(null);
      } else {
        setFeedback({ type: 'error', text: res.error || 'Failed to submit application.' });
      }
    } catch (err) {
      setIsSubmitting(false);
      setFeedback({ type: 'error', text: 'Error submitting proposal.' });
    }
  };

  return (
    <InfluencerLayout
      title={campaign.title}
      description={`Campaign posted directly by ${campaign.clientName}. Strictly fixed-fee collaboration.`}
      actions={
        <Link href="/campaigns">
          <Button variant="outline" size="sm" leftIcon={<ChevronLeft className="h-4 w-4" />}>
            Back to Campaigns
          </Button>
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Full Campaign Specifications */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Campaign Details & Objectives */}
          <Card className="rounded-2xl border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <CardHeader className="border-b border-slate-100 pb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">
                  {campaign.industry}
                </span>
                <Badge variant="emerald" size="sm">
                  Active Open Campaign
                </Badge>
              </div>
              <CardTitle className="text-lg pt-2">{campaign.title}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5 text-slate-400" />
                <span>Client: <strong className="text-slate-800">{campaign.clientName}</strong></span>
                {campaign.location && <span>• {campaign.location}</span>}
                {campaign.language && <span>• Language: {campaign.language}</span>}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 pt-4 text-xs leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Campaign Objective</h4>
                <p className="text-slate-600">{campaign.objective}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">Detailed Requirements &amp; Guidelines</h4>
                <p className="text-slate-600 whitespace-pre-line">{campaign.description}</p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                <h4 className="font-bold text-slate-800 mb-1">Target Customer Audience</h4>
                <p className="text-slate-600">{campaign.targetAudience}</p>
              </div>
            </CardContent>
          </Card>

          {/* 2. Required Content Deliverables */}
          <Card className="rounded-2xl border-purple-100/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <CardHeader className="bg-purple-50/40 border-b border-purple-100/60 pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-purple-950 font-bold text-sm">
                  <Video className="h-4 w-4 text-purple-600" />
                  <span>Required Deliverable Specifications</span>
                </div>
                <Badge variant="purple" size="sm">
                  {campaign.deliverableRequirements.length} Milestones
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              {campaign.deliverableRequirements.map((req, i) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      {i + 1}. {req.title}
                    </span>
                    <Badge variant="slate" size="sm">
                      Qty: {req.quantity} • {req.format}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{req.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* 3. Collaboration Terms & Rights */}
          <Card className="rounded-2xl border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <CardHeader className="border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-purple-600" />
                <CardTitle className="text-sm">Collaboration Terms &amp; Usage Rights</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-4 text-xs text-slate-600 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Fixed Milestone Payouts:</strong> Creator payment is 100% fixed-fee for approved deliverables. Not contingent on lead conversion quotas.
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Agreed Revision Terms:</strong> {campaign.maxRevisionsDefault} revision round(s) as defined in this campaign post. Revision count and turnaround windows are negotiated collaboration terms (the platform does not enforce a default revision limit).
                </div>
              </div>
              {campaign.usageRights && (
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">Content License Scope:</strong> {campaign.usageRights}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Application Action Box */}
        <div className="space-y-6">
          <Card className="rounded-2xl border-2 border-purple-200 shadow-sm sticky top-24">
            <CardHeader className="bg-gradient-to-br from-purple-50/60 to-white border-b border-purple-100 pb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Campaign Budget
                </span>
                <Badge variant="purple" size="sm">
                  Funded in Full
                </Badge>
              </div>
              <div className="text-2xl font-black text-slate-900 pt-1">
                {formatCurrency(campaign.fixedBudget, campaign.currency)}
              </div>
              <CardDescription className="text-xs">
                Application deadline: <strong className="text-slate-700">{campaign.applicationDeadline}</strong>
              </CardDescription>
            </CardHeader>

            <CardContent className="p-5 space-y-4">
              {/* State A: Already Applied */}
              {existingApp ? (
                <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-purple-950">
                      <CheckCircle2 className="h-4 w-4 text-purple-600" />
                      Proposal Submitted
                    </span>
                    <StatusBadge status={existingApp.status} />
                  </div>

                  <div className="text-xs text-slate-600 space-y-1 border-t border-purple-100 pt-2">
                    <div className="flex justify-between">
                      <span>Your Proposed Fee:</span>
                      <strong className="text-slate-900 font-mono">
                        {formatCurrency(existingApp.proposal?.proposedFixedFee || 0, campaign.currency)}
                      </strong>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Application Ref:</span>
                      <span className="font-mono">{existingApp.id}</span>
                    </div>
                  </div>

                  <Link href="/applications" className="block pt-1">
                    <Button variant="primary" size="sm" className="w-full">
                      View in Application Tracker
                    </Button>
                  </Link>
                </div>
              ) : (
                /* State B: Not Yet Applied */
                <div className="space-y-3">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full py-3 text-sm font-bold shadow-md shadow-purple-100"
                    onClick={() => setIsApplyModalOpen(true)}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Apply Now with Fixed-Fee Proposal
                  </Button>
                  <p className="text-[11px] text-slate-500 text-center leading-normal">
                    Submit your customized fee quote, creative pitch, and delivery timeline directly to {campaign.clientName}.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Proposal Submission Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={`Apply to ${campaign.title}`}
        description={`Submit a fixed-fee proposal directly to ${campaign.clientName}. Step 4-5 of the collaboration journey.`}
        maxWidth="lg"
      >
        <form onSubmit={handleProposalSubmit} className="space-y-4 text-xs">
          {feedback && (
            <div
              className={`p-3 rounded-lg text-xs flex items-center gap-2 border ${
                feedback.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-800'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Influencer Profile Snapshot */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-400 font-semibold uppercase block">Applicant Profile</span>
              <div className="font-bold text-slate-900 text-sm">
                {profile.displayName || 'Influencer Profile'}
                {profile.socialAccounts[0]?.handle ? ` (${profile.socialAccounts[0].handle})` : ''}
              </div>
              <span className="text-slate-500 text-[11px]">
                {[profile.city, profile.country].filter(Boolean).join(', ') || 'Location not set'} • {profile.category}
              </span>
            </div>
            <Badge variant="emerald" size="sm">
              Verified Influencer
            </Badge>
          </div>

          {/* Proposed Fixed Fee */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-semibold text-slate-800">
                Proposed Fixed Collaboration Fee ({campaign.currency}) *
              </label>
              <span className="text-slate-400 text-[11px]">
                Client Budget: {formatCurrency(campaign.fixedBudget, campaign.currency)}
              </span>
            </div>
            <div className="relative">
              <DollarSign className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="number"
                required
                min={1000}
                value={proposedFixedFee}
                onChange={(e) => setProposedFixedFee(e.target.value)}
                placeholder="e.g. 55000"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-slate-900 focus:border-indigo-500 text-xs font-mono font-bold"
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Fixed fee for completing all required deliverables upon client approval. Not tied to commission or leads.
            </p>
          </div>

          {/* Creative Content Concept / Approach */}
          <div>
            <label className="font-semibold text-slate-800 block mb-1">
              Content Concept & Approach *
            </label>
            <textarea
              required
              rows={3}
              value={contentApproach}
              onChange={(e) => setContentApproach(e.target.value)}
              placeholder="Describe your creative concept, video structure, hooks, and how you will highlight the product to your audience..."
              className="w-full p-3 rounded-lg border border-slate-200 text-slate-900 focus:border-indigo-500 text-xs leading-relaxed"
            />
          </div>

          {/* Delivery Timeline */}
          <div>
            <label className="font-semibold text-slate-800 block mb-1">
              Proposed Delivery Timeline *
            </label>
            <input
              type="text"
              required
              value={proposedTimeline}
              onChange={(e) => setProposedTimeline(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 text-xs"
            />
          </div>

          {/* Sample Links */}
          <div>
            <label className="font-semibold text-slate-800 block mb-1">
              Relevant Work / Portfolio Samples (One per line)
            </label>
            <textarea
              rows={2}
              value={sampleLinks}
              onChange={(e) => setSampleLinks(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-200 text-slate-900 text-xs font-mono"
            />
          </div>

          {/* Confirmation Checkbox */}
          <div className="pt-2">
            <label className="flex items-start gap-2 cursor-pointer text-slate-600">
              <input
                type="checkbox"
                checked={termsConfirmed}
                onChange={(e) => setTermsConfirmed(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 mt-0.5"
              />
              <span className="leading-normal">
                I have reviewed the campaign details, deliverables, agreed {campaign.maxRevisionsDefault} revision round terms, and usage rights, and confirm this proposal is an accurate fixed-fee quote.
              </span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
            <Button type="button" variant="ghost" size="sm" onClick={() => setIsApplyModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" isLoading={isSubmitting}>
              Submit Proposal to Client
            </Button>
          </div>
        </form>
      </Modal>
    </InfluencerLayout>
  );
}

