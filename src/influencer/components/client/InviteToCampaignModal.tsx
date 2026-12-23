'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Calendar,
  DollarSign,
  FileText,
  Sparkles,
} from 'lucide-react';
import { Modal } from '@inf/components/ui/Modal';
import { Button } from '@inf/components/ui/Button';
import type { Campaign, CampaignInvitation } from '@inf/types';

export interface InviteCreatorTarget {
  id: string;
  displayName: string;
  primaryHandle: string;
  indicativeFeeMin?: number;
  indicativeFeeMax?: number;
  currency?: string;
}

export interface InviteToCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  creator: InviteCreatorTarget | null;
  onInviteSuccess?: (invitation: CampaignInvitation) => void;
}

export const InviteToCampaignModal: React.FC<InviteToCampaignModalProps> = ({
  isOpen,
  onClose,
  creator,
  onInviteSuccess,
}) => {
  const [eligibleCampaigns, setEligibleCampaigns] = useState<Campaign[]>([]);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [loadingCampaigns, setLoadingCampaigns] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiSuccessMessage, setApiSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setApiError(null);
    setApiSuccessMessage(null);
    setNote('');
    setLoadingCampaigns(true);

    fetch('/api/client/campaigns', { credentials: 'same-origin' })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (cancelled) return;

        if (!res.ok || !json.success) {
          setEligibleCampaigns([]);
          setSelectedCampaignId('');
          setApiError(
            json.error || 'Please sign in as a Client to load your eligible campaigns.'
          );
          return;
        }

        const active: Campaign[] = (json.data || []).filter(
          (c: Campaign) => c.status === 'active'
        );
        setEligibleCampaigns(active);
        setSelectedCampaignId(active.length > 0 ? active[0].id : '');
      })
      .catch(() => {
        if (!cancelled) {
          setApiError('Unable to load eligible campaigns. Please try again.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingCampaigns(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const selectedCampaign =
    eligibleCampaigns.find((c) => c.id === selectedCampaignId) || null;

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!creator || !selectedCampaignId) return;

    setIsSubmitting(true);
    setApiError(null);
    setApiSuccessMessage(null);

    try {
      const res = await fetch('/api/client/invitations', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          campaignId: selectedCampaignId,
          creatorId: creator.id,
          note: note.trim() || undefined,
        }),
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        setApiError(json.error || `Failed to send invitation (HTTP ${res.status}).`);
        return;
      }

      setApiSuccessMessage(
        json.message ||
          `Invitation dispatched to ${creator.displayName} to submit a proposal.`
      );
      if (json.data && onInviteSuccess) {
        onInviteSuccess(json.data as CampaignInvitation);
      }
    } catch {
      setApiError('Network error while sending invitation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={creator ? `Invite ${creator.displayName} to Campaign` : 'Invite Creator'}
      description="Select one of your active campaigns to invite this creator to submit a fixed-fee proposal."
    >
      {apiSuccessMessage ? (
        <div className="p-4 text-center space-y-4">
          <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-slate-900">Invitation Dispatched</h3>
            <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
              {apiSuccessMessage}
            </p>
            <p className="text-[11px] text-slate-400">
              No booking has been created yet. A booking is only formed after you review their fixed-fee proposal and both parties accept the agreement.
            </p>
          </div>
          <div className="pt-2 flex items-center justify-center gap-2">
            <Button type="button" variant="primary" size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSendInvite} className="space-y-4 text-xs">
          {/* Selected Creator Summary */}
          {creator && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Selected Influencer
                </div>
                <div className="font-bold text-slate-900 text-sm truncate">
                  {creator.displayName}
                </div>
                <div className="text-slate-500 font-mono text-[11px] truncate">
                  {creator.primaryHandle}
                </div>
              </div>
              {typeof creator.indicativeFeeMin === 'number' &&
                typeof creator.indicativeFeeMax === 'number' && (
                  <div className="text-right shrink-0">
                    <div className="text-[10px] font-semibold text-slate-400 uppercase">
                      Indicative Fee
                    </div>
                    <div className="font-bold text-slate-800 font-mono">
                      ₹{(creator.indicativeFeeMin / 1000).toFixed(0)}k - ₹
                      {(creator.indicativeFeeMax / 1000).toFixed(0)}k
                    </div>
                  </div>
                )}
            </div>
          )}

          {/* Error Banner */}
          {apiError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">{apiError}</p>
                {apiError.toLowerCase().includes('sign in') ||
                apiError.toLowerCase().includes('unauthorized') ? (
                  <Link
                    href="/auth/login?role=client"
                    className="inline-block font-bold underline text-rose-800"
                  >
                    Go to Client Sign In
                  </Link>
                ) : null}
              </div>
            </div>
          )}

          {/* Eligible Campaign Selector */}
          <div>
            <label
              htmlFor="invite-campaign-select"
              className="font-semibold text-slate-700 block mb-1.5"
            >
              Select Eligible Campaign
            </label>
            {loadingCampaigns ? (
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-500">
                Loading your eligible active campaigns...
              </div>
            ) : eligibleCampaigns.length === 0 ? (
              <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-800 space-y-2">
                <p className="font-medium">
                  No eligible active campaigns were found for your organization.
                </p>
                <Link
                  href="/client/campaigns/new"
                  className="inline-flex items-center gap-1 font-bold text-purple-700 hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" /> Post a New Campaign
                </Link>
              </div>
            ) : (
              <select
                id="invite-campaign-select"
                value={selectedCampaignId}
                onChange={(e) => {
                  setSelectedCampaignId(e.target.value);
                  setApiError(null);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 bg-white text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
              >
                {eligibleCampaigns.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} (Budget: ₹{c.fixedBudget.toLocaleString('en-IN')} {c.currency})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Selected Campaign Preview */}
          {selectedCampaign && (
            <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200/80 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-purple-700">
                    Selected Campaign Details
                  </div>
                  <div className="font-bold text-slate-900 text-xs mt-0.5">
                    {selectedCampaign.title}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase">
                  {selectedCampaign.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-600">
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                  <span>₹{selectedCampaign.fixedBudget.toLocaleString('en-IN')} Fixed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                  <span>Due: {selectedCampaign.applicationDeadline}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                  <span>
                    {selectedCampaign.deliverableRequirements.length} Deliverable
                    {selectedCampaign.deliverableRequirements.length === 1 ? '' : 's'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Optional Note */}
          <div>
            <label
              htmlFor="invite-custom-note"
              className="font-semibold text-slate-700 block mb-1.5"
            >
              Invitation Note to Creator (Optional)
            </label>
            <textarea
              id="invite-custom-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Share why this creator is a great fit for your campaign and invite them to submit a fixed-fee proposal..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-600">
            Sending an invitation notifies the creator to review your campaign details and submit a proposal. No booking is created automatically.
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <Button type="button" variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isSubmitting}
              disabled={loadingCampaigns || !selectedCampaignId || isSubmitting}
              rightIcon={<Send className="h-3.5 w-3.5" />}
            >
              Send Campaign Invitation
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
