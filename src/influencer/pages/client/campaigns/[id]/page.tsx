'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { useParams, useRouter } from '@inf/next-shims/navigation';
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  FileText,
  Users,
  Video,
  CheckCircle2,
  Clock,
  Lock,
  PauseCircle,
  PlayCircle,
  Share2,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Badge } from '@inf/components/ui/Badge';
import { demoStore } from '@inf/data/demoStore';
import type { Campaign, CampaignApplication } from '@inf/types';

export default function ClientCampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const campaignId = (params?.id as string) || 'camp-finledger-01';

  const [campaign, setCampaign] = useState<Campaign | undefined>(undefined);
  const [proposals, setProposals] = useState<CampaignApplication[]>([]);
  const [activeTab, setActiveTab] = useState<'details' | 'proposals'>('details');

  useEffect(() => {
    const camp = demoStore.getCampaignById(campaignId) || demoStore.getCampaigns()[0];
    setCampaign(camp);
    setProposals(camp ? demoStore.getProposalsForCampaign(camp.id) : []);

    const handleUpdate = () => {
      const updatedCamp = demoStore.getCampaignById(campaignId) || demoStore.getCampaigns()[0];
      setCampaign(updatedCamp);
      setProposals(updatedCamp ? demoStore.getProposalsForCampaign(updatedCamp.id) : []);
    };

    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, [campaignId]);

  if (!campaign) {
    return (
      <ClientLayout>
        <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">Campaign Not Found</h2>
          <p className="text-xs text-slate-500">No campaign was found for this identifier.</p>
          <Link href="/client/campaigns">
            <Button variant="outline" size="sm">Back to Campaigns</Button>
          </Link>
        </div>
      </ClientLayout>
    );
  }

  const toggleCampaignStatus = () => {
    const updatedStatus = campaign.status === 'active' ? 'paused' : 'active';
    const updatedCampaign: Campaign = { ...campaign, status: updatedStatus };
    demoStore.updateCampaign(updatedCampaign);
    setCampaign(updatedCampaign);
  };

  return (
    <ClientLayout
      title={campaign.title}
      description={`Campaign ID: ${campaign.id} • Industry: ${campaign.industry}`}
      actions={
        <div className="flex items-center gap-2">
          <Link href="/client/campaigns">
            <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              All Campaigns
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleCampaignStatus}
            leftIcon={campaign.status === 'active' ? <PauseCircle className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
          >
            {campaign.status === 'active' ? 'Pause Applications' : 'Resume Campaign'}
          </Button>
        </div>
      }
    >
      {/* Top Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-bold">
        <button
          onClick={() => setActiveTab('details')}
          className={`pb-3 transition relative ${
            activeTab === 'details'
              ? 'text-purple-700 border-b-2 border-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Campaign Details
        </button>
        <button
          onClick={() => setActiveTab('proposals')}
          className={`pb-3 transition relative flex items-center gap-2 ${
            activeTab === 'proposals'
              ? 'text-purple-700 border-b-2 border-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Creator Proposals Received</span>
          <span className="bg-purple-100 text-purple-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
            {proposals.length}
          </span>
        </button>
      </div>

      {activeTab === 'details' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Campaign Overview */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-slate-100">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant={campaign.status === 'active' ? 'emerald' : 'slate'} size="sm">
                    {campaign.status.toUpperCase()}
                  </Badge>
                  <span className="text-xs text-slate-400">
                    Application Deadline: <strong>{campaign.applicationDeadline}</strong>
                  </span>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Objective</h3>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{campaign.objective}</p>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Campaign Scope &amp; Instructions</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed whitespace-pre-line">
                    {campaign.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 block">Target Audience:</span>
                    <strong className="text-slate-800">{campaign.targetAudience}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Location / Geo:</span>
                    <strong className="text-slate-800">{campaign.location}</strong>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Deliverable Specifications Card */}
            <Card className="border-slate-100">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-sm font-bold text-slate-900">Required Deliverable Breakdown</h3>
                <div className="space-y-3">
                  {campaign.deliverableRequirements?.map((del, idx) => (
                    <div key={del.id} className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-purple-700">
                          #{idx + 1} {del.title}
                        </span>
                        <span className="text-[11px] font-semibold bg-white px-2 py-0.5 rounded border border-slate-200">
                          Format: {del.format.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{del.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right 1 Col: Contract Guarantees & Summary */}
          <div className="space-y-6">
            <Card className="border-slate-100">
              <CardContent className="p-6 space-y-4 text-xs">
                <h3 className="text-sm font-bold text-slate-900">Contractual Parameters</h3>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Agreed Fixed Budget:</span>
                  <strong className="text-base font-extrabold text-slate-900">
                    ₹{campaign.fixedBudget.toLocaleString('en-IN')} INR
                  </strong>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Agreed Revision Cap:</span>
                  <strong className="font-semibold text-slate-800">
                    Max {campaign.maxRevisionsDefault || 2} Revisions
                  </strong>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Usage Rights:</span>
                  <strong className="font-semibold text-slate-800">{campaign.usageRights || '12 Months Digital'}</strong>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => setActiveTab('proposals')}
                  >
                    View Proposals ({proposals.length})
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        /* Proposals Tab */
        <div className="space-y-4">
          {proposals.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <Users className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-sm font-bold text-slate-900">No proposals received yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Verified creators are reviewing your campaign details. As soon as a creator submits a fixed quote, it will appear here.
              </p>
            </div>
          ) : (
            proposals.map((prop) => (
              <div
                key={prop.id}
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {prop.influencerProfileId || 'Verified Influencer'}
                    </span>
                    <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                      Quoted Fixed Fee: ₹{(prop.proposal?.proposedFixedFee || 45000).toLocaleString('en-IN')} INR
                    </span>
                    <Badge variant="indigo" size="sm">
                      {prop.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 max-w-2xl">
                    {prop.proposal?.contentApproach || 'Creator proposal details and creative angle.'}
                  </p>
                  <div className="text-[11px] text-slate-400">
                    Timeline: <strong className="text-slate-700">{prop.proposal?.proposedTimeline || '12 days'}</strong>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <Link href="/client/proposals">
                    <Button variant="primary" size="sm">
                      Review &amp; Hire
                    </Button>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </ClientLayout>
  );
}

