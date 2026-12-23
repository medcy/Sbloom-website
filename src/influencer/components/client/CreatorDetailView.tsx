'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import { useRouter } from '@inf/next-shims/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Users,
  Send,
  Share2,
  Video,
  ExternalLink,
  DollarSign,
  BarChart3,
  ShieldCheck,
  Tag,
  Globe,
  Layers,
  Clock,
  AlertCircle,
  Lock,
  Sparkles,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import {
  InviteToCampaignModal,
  type InviteCreatorTarget,
} from '@inf/components/client/InviteToCampaignModal';
import type { CreatorPublicProfile, CampaignInvitation } from '@inf/types';

const PLATFORM_LABELS: Record<string, string> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  tiktok: 'TikTok',
  facebook: 'Facebook',
  x_twitter: 'X (Twitter)',
};

const FORMAT_LABELS: Record<string, string> = {
  long_video: 'Long-form Video',
  reel_short: 'Short / Reel',
  post_carousel: 'Post / Carousel',
  story: 'Story Series',
  live: 'Livestream',
  custom: 'Custom Format',
  sample: 'Content Sample',
};

const CATEGORY_LABELS: Record<string, string> = {
  influencer: 'Influencer',
  content_creator: 'Content Creator',
  ugc_specialist: 'UGC Specialist',
  digital_promoter: 'Digital Promoter',
};

export interface CreatorDetailViewProps {
  initialProfile: CreatorPublicProfile | null;
  initialInvitations: CampaignInvitation[];
  initialError: { status: number; message: string } | null;
}

export const CreatorDetailView: React.FC<CreatorDetailViewProps> = ({
  initialProfile,
  initialInvitations,
  initialError,
}) => {
  const router = useRouter();
  const [invitations, setInvitations] =
    useState<CampaignInvitation[]>(initialInvitations);
  const [inviteModalOpen, setInviteModalOpen] = useState<boolean>(false);

  const profile = initialProfile;
  const errorState = initialError;

  const inviteTarget: InviteCreatorTarget | null = profile
    ? {
        id: profile.id,
        displayName: profile.displayName,
        primaryHandle: profile.primaryHandle,
        indicativeFeeMin: profile.pricing.indicativeFeeMin,
        indicativeFeeMax: profile.pricing.indicativeFeeMax,
        currency: profile.pricing.currency,
      }
    : null;

  const initials = profile
    ? profile.displayName
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '';

  return (
    <ClientLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/client/creators"
              prefetch={true}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
            >
              <ArrowLeft className="h-4 w-4 text-slate-500" />
              <span>Back to Discover Creators</span>
            </Link>
            <button
              type="button"
              onClick={() => router.back()}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 transition hidden sm:inline"
            >
              Previous Page
            </button>
          </div>
        </div>

        {/* Error / Auth / Not Found State */}
        {errorState && (
          <Card className="border-slate-200/80">
            <CardContent className="p-10 text-center space-y-4 max-w-lg mx-auto">
              <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
                {errorState.status === 401 || errorState.status === 403 ? (
                  <Lock className="h-6 w-6 text-[#7C3AED]" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-rose-500" />
                )}
              </div>
              <div className="space-y-1.5">
                <h2 className="text-base font-bold text-slate-900">
                  {errorState.status === 401
                    ? 'Client Sign-In Required'
                    : errorState.status === 403
                    ? 'Access Restricted'
                    : 'Creator Profile Unavailable'}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {errorState.message}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {errorState.status === 401 && (
                  <Link href="/auth/login?role=client" prefetch={true}>
                    <Button variant="primary" size="sm">
                      Sign In as Client
                    </Button>
                  </Link>
                )}
                <Link href="/client/creators" prefetch={true}>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
                  >
                    Return to Discover Creators
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Detailed Creator Profile */}
        {!errorState && profile && (
          <div className="space-y-6">
            {/* A. PROFILE HEADER */}
            <Card className="border-slate-200/80 shadow-2xs overflow-hidden">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    {profile.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt={profile.displayName}
                        className="h-20 w-20 rounded-2xl object-cover border border-purple-100 shrink-0"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-[#7C3AED] to-indigo-600 text-white font-black text-2xl flex items-center justify-center shadow-xs shrink-0">
                        {initials}
                      </div>
                    )}

                    <div className="space-y-2.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                          {profile.displayName}
                        </h1>
                        {profile.isVerified && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Verified Creator
                          </span>
                        )}
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200/80">
                          {profile.primaryNiche}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-700">
                          {profile.primaryHandle}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          {profile.city}, {profile.country}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {profile.availabilityStatus
                            ? `Availability: ${profile.availabilityStatus}`
                            : 'Availability: Not specified'}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed max-w-2xl pt-1">
                        {profile.shortIntro}
                      </p>
                    </div>
                  </div>

                  {/* Prominent Invite CTA */}
                  <div className="flex flex-col items-stretch sm:items-end gap-2.5 shrink-0">
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => setInviteModalOpen(true)}
                      leftIcon={<Send className="h-4 w-4" />}
                      className="w-full sm:w-auto px-6"
                    >
                      Invite to Campaign
                    </Button>
                    {invitations.length > 0 && (
                      <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>
                          Invited to {invitations.length} campaign
                          {invitations.length > 1 ? 's' : ''}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Main 2-Column Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left 2 Columns */}
              <div className="lg:col-span-2 space-y-6">
                {/* B. SOCIAL MEDIA PROFILES */}
                <Card className="border-slate-200/80 shadow-2xs">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                        <Share2 className="h-4 w-4 text-[#7C3AED]" /> Social Media Profiles
                      </h2>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Connected &amp; verified channels only
                      </span>
                    </div>

                    {profile.socialAccounts.length === 0 ? (
                      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-500 text-center">
                        No verified social media channels are publicly available for this creator yet.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {profile.socialAccounts.map((acc) => (
                          <div
                            key={acc.id}
                            className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/60 space-y-2.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                                <Video className="h-3.5 w-3.5 text-[#7C3AED]" />
                                {PLATFORM_LABELS[acc.platform] || acc.platform}
                              </span>
                              {acc.isVerified && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                                  <CheckCircle2 className="h-3 w-3" /> Verified
                                </span>
                              )}
                            </div>

                            <div className="space-y-1 text-xs">
                              <div className="font-mono font-semibold text-slate-800 truncate">
                                {acc.handle}
                              </div>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
                                <span>
                                  <strong>
                                    {typeof acc.followersCount === 'number'
                                      ? acc.followersCount.toLocaleString('en-IN')
                                      : 'N/A'}
                                  </strong>{' '}
                                  {acc.platform === 'youtube' ? 'subscribers' : 'followers'}
                                </span>
                                {acc.engagementRate && (
                                  <span>
                                    Engagement: <strong>{acc.engagementRate}</strong>
                                  </span>
                                )}
                              </div>
                            </div>

                            {acc.url ? (
                              <a
                                href={acc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7C3AED] hover:underline pt-0.5"
                              >
                                <ExternalLink className="h-3 w-3" /> Visit Profile
                              </a>
                            ) : (
                              <span className="inline-block text-[11px] text-slate-400 pt-0.5">
                                Public profile link not provided
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* D. ABOUT THE CREATOR */}
                <Card className="border-slate-200/80 shadow-2xs">
                  <CardContent className="p-6 space-y-5">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                      <Tag className="h-4 w-4 text-[#7C3AED]" /> About the Creator
                    </h2>

                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-slate-500">Creator Biography</div>
                      <p className="text-sm text-slate-700 leading-relaxed">{profile.bio}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-slate-500">
                          Content Categories &amp; Specializations
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-[#7C3AED] text-xs font-semibold border border-purple-200/70">
                            {CATEGORY_LABELS[profile.category] || profile.category}
                          </span>
                          {profile.niches.map((niche) => (
                            <span
                              key={niche}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                            >
                              {niche}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                          <Globe className="h-3.5 w-3.5 text-slate-400" /> Languages &amp;
                          Collaboration Types
                        </div>
                        <div className="space-y-1.5 text-xs text-slate-700">
                          <div>
                            <span className="text-slate-500">Languages: </span>
                            {profile.languages.length > 0
                              ? profile.languages.join(', ')
                              : 'Not specified'}
                          </div>
                          <div>
                            <span className="text-slate-500">Preferred Collaborations: </span>
                            {profile.preferredCollaborationTypes.length > 0
                              ? profile.preferredCollaborationTypes.join(', ')
                              : 'Not specified'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* E. PORTFOLIO & PREVIOUS WORK */}
                <Card className="border-slate-200/80 shadow-2xs">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                        <Layers className="h-4 w-4 text-[#7C3AED]" /> Portfolio &amp; Previous Work
                      </h2>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Publicly shared content samples
                      </span>
                    </div>

                    {profile.portfolioItems.length === 0 ? (
                      <div className="p-6 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center space-y-1.5">
                        <p className="text-xs font-semibold text-slate-700">
                          No public portfolio items available
                        </p>
                        <p className="text-xs text-slate-500">
                          This creator has not published public content samples yet. You can request relevant work links when sending a campaign invitation.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {profile.portfolioItems.map((item) => (
                          <div
                            key={item.id}
                            className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-sm font-bold text-slate-900">
                                  {item.title}
                                </h3>
                                <span className="px-2 py-0.5 rounded-md bg-purple-50 text-[#7C3AED] text-[10px] font-bold">
                                  {item.niche}
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 text-[10px] font-mono">
                                  {FORMAT_LABELS[item.format] || item.format}
                                </span>
                              </div>
                              {item.description && (
                                <p className="text-xs text-slate-600 leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                            </div>

                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#7C3AED] shrink-0 transition"
                            >
                              <ExternalLink className="h-3.5 w-3.5" /> View Sample
                            </a>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                      Previous private brand collaborations are not displayed to protect creator and brand confidentiality.
                    </div>
                  </CardContent>
                </Card>

                {/* G. PERFORMANCE OVERVIEW */}
                <Card className="border-slate-200/80 shadow-2xs">
                  <CardContent className="p-6 space-y-4">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-[#7C3AED]" /> Performance Overview
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Creator-Reported Benchmark */}
                      <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800">
                            Creator-Reported Metrics
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700">
                            Self-Reported
                          </span>
                        </div>
                        <div className="text-xl font-extrabold text-slate-900">
                          {profile.performanceOverview.creatorReported.engagementRate ||
                            'Not Provided'}
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          {profile.performanceOverview.creatorReported.note}
                        </p>
                      </div>

                      {/* Platform-Verified Metrics */}
                      <div className="p-4 rounded-xl border border-purple-200/80 bg-purple-50/40 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800">
                            Platform-Verified Metrics
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <ShieldCheck className="h-3 w-3" /> Tracked
                          </span>
                        </div>

                        {profile.performanceOverview.platformVerified.available ? (
                          <div className="space-y-2">
                            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                              <div>
                                <div className="text-[11px] text-slate-500">Views</div>
                                <div className="font-bold text-slate-900 font-mono">
                                  {(
                                    profile.performanceOverview.platformVerified.views || 0
                                  ).toLocaleString('en-IN')}
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500">Reach</div>
                                <div className="font-bold text-slate-900 font-mono">
                                  {(
                                    profile.performanceOverview.platformVerified.reach || 0
                                  ).toLocaleString('en-IN')}
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500">Engagement</div>
                                <div className="font-bold text-slate-900 font-mono">
                                  {(
                                    profile.performanceOverview.platformVerified.engagement || 0
                                  ).toLocaleString('en-IN')}
                                </div>
                              </div>
                              <div>
                                <div className="text-[11px] text-slate-500">Attributed Clicks</div>
                                <div className="font-bold text-slate-900 font-mono">
                                  {(
                                    profile.performanceOverview.platformVerified.clicks || 0
                                  ).toLocaleString('en-IN')}
                                </div>
                              </div>
                            </div>
                            <p className="text-[11px] text-slate-500">
                              {profile.performanceOverview.platformVerified.verificationLabel}
                            </p>
                          </div>
                        ) : (
                          <p className="text-xs text-slate-500 leading-relaxed pt-1">
                            {profile.performanceOverview.platformVerified.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Audience & Pricing */}
              <div className="space-y-6">
                {/* C. AUDIENCE INFORMATION */}
                <Card className="border-slate-200/80 shadow-2xs">
                  <CardContent className="p-6 space-y-4">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                      <Users className="h-4 w-4 text-[#7C3AED]" /> Audience Information
                    </h2>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[11px] text-slate-500 font-medium">
                          Total Followers
                        </div>
                        <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                          {profile.audience.totalFollowers.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[11px] text-slate-500 font-medium">
                          Engagement Rate
                        </div>
                        <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                          {profile.audience.engagementRate || 'N/A'}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Audience Demographics</span>
                        <span className="font-medium text-slate-700 text-right">
                          {profile.audience.demographics || 'Not provided'}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Audience Location</span>
                        <span className="font-medium text-slate-700 text-right">
                          {profile.audience.locationBreakdown || 'Not provided'}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500">Age Distribution</span>
                        <span className="font-medium text-slate-700 text-right">
                          {profile.audience.ageDistribution || 'Not provided'}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* F. PRICING & COLLABORATION INFORMATION */}
                <Card className="border-slate-200/80 shadow-2xs">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-emerald-600" /> Pricing &amp;
                        Collaboration
                      </h2>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                        Indicative
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                      <div className="text-[11px] font-semibold text-slate-500">
                        Indicative Fee Range ({profile.pricing.currency})
                      </div>
                      <div className="text-xl font-black text-slate-900 font-mono">
                        ₹{profile.pricing.indicativeFeeMin.toLocaleString('en-IN')} – ₹
                        {profile.pricing.indicativeFeeMax.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-slate-700">
                        Available Collaboration Formats
                      </div>
                      {profile.pricing.collaborationFormats.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {profile.pricing.collaborationFormats.map((fmt) => (
                            <span
                              key={fmt}
                              className="px-2.5 py-1 rounded-lg bg-purple-50 text-[#7C3AED] text-xs font-semibold border border-purple-200/70"
                            >
                              {FORMAT_LABELS[fmt] || fmt}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500">
                          Custom fixed-fee deliverables agreed per campaign.
                        </p>
                      )}
                    </div>

                    <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200/80 text-[11px] text-purple-900 leading-relaxed">
                      <strong>Fixed-Fee Proposal Policy:</strong> {profile.pricing.pricingNote}
                    </div>

                    <Button
                      variant="primary"
                      size="md"
                      className="w-full justify-center"
                      onClick={() => setInviteModalOpen(true)}
                      leftIcon={<Send className="h-4 w-4" />}
                    >
                      Invite to Campaign
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* Shared Invitation Workflow Modal */}
        <InviteToCampaignModal
          isOpen={inviteModalOpen}
          onClose={() => setInviteModalOpen(false)}
          creator={inviteTarget}
          onInviteSuccess={(inv) => setInvitations((prev) => [inv, ...prev])}
        />
      </div>
    </ClientLayout>
  );
};
