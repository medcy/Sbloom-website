'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Handshake,
  Send,
  Video,
  ArrowRight,
  Calendar,
  AlertCircle,
  UserCheck,
  Compass,
  Building2,
  DollarSign,
} from 'lucide-react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { Button } from '@inf/components/ui/Button';
import { demoStore } from '@inf/data/demoStore';
import type { Booking, CampaignApplication } from '@inf/types';

export default function DashboardOverviewPage() {
  const [profile, setProfile] = useState(demoStore.getProfile());
  const [applications, setApplications] = useState<CampaignApplication[]>(demoStore.getApplications());
  const [bookings, setBookings] = useState<Booking[]>(demoStore.getBookings());
  const [greeting, setGreeting] = useState('Good afternoon');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');

    const handleUpdate = () => {
      setProfile(demoStore.getProfile());
      setApplications(demoStore.getApplications());
      setBookings(demoStore.getBookings());
    };
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  // Summary Metrics calculations
  const activeBookings = bookings.filter(
    (b) => b.status === 'in_progress' || b.status === 'confirmed'
  );
  const activeBooking = activeBookings[0];

  const pendingDeliverables = bookings.flatMap((b) =>
    b.deliverables.filter((d) => d.status !== 'completed' && d.status !== 'approved')
  );

  // Dynamic profile completion calculation
  const calculateProfileCompletion = () => {
    let score = 0;
    if (profile.displayName) score += 20;
    if (profile.bio) score += 15;
    if (profile.city) score += 10;
    if (profile.niches && profile.niches.length > 0) score += 15;
    if (profile.languages && profile.languages.length > 0) score += 10;
    if (profile.socialAccounts && profile.socialAccounts.length > 0) score += 15;
    return Math.min(100, score);
  };
  const profileCompletion = calculateProfileCompletion();

  // Primary active deliverable
  const nextDeliverable = activeBooking?.deliverables.find(
    (d) => d.status !== 'completed' && d.status !== 'approved'
  ) || activeBooking?.deliverables[0];

  return (
    <InfluencerLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* 1. Dashboard Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
          <div>
            <h1 suppressHydrationWarning className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {greeting}{profile.displayName ? `, ${profile.displayName.split(' ')[0]}` : ''}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Your influencer workspace at a glance.
            </p>
          </div>

          {/* Compact Profile Completion Indicator */}
          <Link
            href="/profile"
            className="inline-flex items-center justify-between sm:justify-start gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-2xs hover:border-purple-300 transition text-xs sm:text-sm group shrink-0 self-start sm:self-auto"
          >
            <span className="h-2 w-2 rounded-full bg-[#7C3AED] shrink-0" />
            <span className="font-semibold text-slate-800">
              Profile {profileCompletion}%
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-[#7C3AED] font-semibold group-hover:underline inline-flex items-center gap-1">
              Edit Profile <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        {/* 2. Summary Metrics — Only Three Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {/* Card 1: Active Collaborations */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center justify-between">
            <div className="space-y-1.5">
              <span className="text-sm font-medium text-slate-500">
                Active Collaborations
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {activeBookings.length}
              </div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0">
              <Handshake className="h-6 w-6" />
            </div>
          </div>

          {/* Card 2: Applications */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center justify-between">
            <div className="space-y-1.5">
              <span className="text-sm font-medium text-slate-500">
                Applications
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {applications.length}
              </div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0">
              <Send className="h-5 w-5" />
            </div>
          </div>

          {/* Card 3: Pending Deliverables */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center justify-between">
            <div className="space-y-1.5">
              <span className="text-sm font-medium text-slate-500">
                Pending Deliverables
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {pendingDeliverables.length}
              </div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0">
              <Video className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* 3. Main Dashboard Focus: Current Collaboration & Next Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Section 6: Current Collaboration — Main Focus (2 Cols) */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] p-6 sm:p-7 space-y-6">
            {activeBooking ? (
              <>
                {/* Header & Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                        Current Collaboration
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                      {activeBooking.campaignTitle}
                    </h2>
                    <div className="text-xs sm:text-sm text-slate-500 mt-1 flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-slate-400" />
                        <strong>{activeBooking.clientName}</strong>
                      </span>
                      <span>•</span>
                      <span>
                        Agreed Fee:{' '}
                        <strong className="text-slate-900 font-bold">
                          ₹{activeBooking.confirmedFee.toLocaleString('en-IN')} {activeBooking.currency}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge status={activeBooking.status} />
                    <Link href={`/collaborations/${activeBooking.id}`}>
                      <Button
                        size="sm"
                        className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold rounded-xl"
                        rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      >
                        Open Workspace
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Next Action Box */}
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Next Step
                    </span>
                    <div className="text-sm sm:text-base font-bold text-slate-900">
                      {nextDeliverable?.title || 'Review deliverable schedule'}
                    </div>
                    <p className="text-xs text-slate-500">
                      {nextDeliverable?.format || 'Deliverable'} • Status: {nextDeliverable?.status.replace('_', ' ') || 'Active'}
                    </p>
                  </div>

                  {nextDeliverable?.dueDate && (
                    <div className="shrink-0 flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>Due: {nextDeliverable.dueDate}</span>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="py-10 text-center space-y-3">
                <div className="h-12 w-12 rounded-2xl bg-purple-50 text-[#7C3AED] flex items-center justify-center mx-auto">
                  <Handshake className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-base font-bold text-slate-900">No Active Collaborations Yet</h2>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Discover open brand campaigns and submit a fixed-fee proposal to begin your first collaboration.
                  </p>
                </div>
                <div className="pt-1">
                  <Link href="/campaigns">
                    <Button size="sm" variant="primary" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                      Discover Campaigns
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Section 7: Next Steps Card (1 Col) */}
          <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] p-6 sm:p-7 space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Next Steps
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Pending tasks requiring attention.
              </p>
            </div>

            <div className="space-y-3">
              {/* Task 1: Review Client Feedback */}
              <Link
                href="/deliverables"
                className="group flex items-start gap-3 p-3.5 rounded-xl border border-slate-100 hover:border-purple-200 hover:bg-purple-50/30 transition-all block"
              >
                <div className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                  <AlertCircle className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-900 group-hover:text-[#7C3AED] transition-colors flex items-center justify-between">
                    <span>Review client feedback</span>
                    <ArrowRight className="h-3 w-3 text-slate-400 group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                    Feedback on vertical reel revision
                  </p>
                </div>
              </Link>

              {/* Task 2: Complete Profile */}
              <Link
                href="/profile"
                className="group flex items-start gap-3 p-3.5 rounded-xl border border-slate-100 hover:border-purple-200 hover:bg-purple-50/30 transition-all block"
              >
                <div className="h-8 w-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0 mt-0.5">
                  <UserCheck className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-900 group-hover:text-[#7C3AED] transition-colors flex items-center justify-between">
                    <span>Complete profile</span>
                    <ArrowRight className="h-3 w-3 text-slate-400 group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                    Add bank details &amp; sample links ({profileCompletion}% done)
                  </p>
                </div>
              </Link>

              {/* Task 3: Discover Campaigns */}
              <Link
                href="/campaigns"
                className="group flex items-start gap-3 p-3.5 rounded-xl border border-slate-100 hover:border-purple-200 hover:bg-purple-50/30 transition-all block"
              >
                <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Compass className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-900 group-hover:text-[#7C3AED] transition-colors flex items-center justify-between">
                    <span>Discover new campaigns</span>
                    <ArrowRight className="h-3 w-3 text-slate-400 group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                    Explore verified fixed-budget campaigns
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </InfluencerLayout>
  );
}
