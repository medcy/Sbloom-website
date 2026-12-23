'use client';

import React, { useState } from 'react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import {
  Settings,
  Shield,
  Bell,
  Lock,
  Eye,
  Smartphone,
  Mail,
  Check,
  AlertTriangle,
} from 'lucide-react';

export default function SettingsPage() {
  const [notifyMilestones, setNotifyMilestones] = useState(true);
  const [notifyRevisions, setNotifyRevisions] = useState(true);
  const [notifyCampaignMatches, setNotifyCampaignMatches] = useState(false);
  const [publicPortfolio, setPublicPortfolio] = useState(true);
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);

  const handleSavePreferences = () => {
    setShowSavedFeedback(true);
    setTimeout(() => setShowSavedFeedback(false), 2000);
  };

  return (
    <InfluencerLayout>
      <div className="space-y-8 max-w-4xl">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
              <Settings className="h-3.5 w-3.5" /> Preferences
            </span>
            <span className="text-xs text-slate-400 font-medium">Security &amp; Notifications</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Account Settings</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage your credentials, notification channels, and marketplace privacy.
          </p>
        </div>

        {/* Security & Credentials */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-purple-600" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Login Credentials & Verification
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                <Mail className="h-3.5 w-3.5" /> Registered Email
              </span>
              <div className="font-mono font-bold text-slate-900 text-sm">influencer@influencerhub.platform</div>
              <span className="text-[10px] text-purple-600 font-bold block pt-1">
                Account Login Credential
              </span>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                <Smartphone className="h-3.5 w-3.5" /> Registered Mobile (OTP)
              </span>
              <div className="font-medium text-slate-500 text-sm">Not configured</div>
              <span className="text-[10px] text-slate-400 block pt-1">
                Add mobile verification once enabled
              </span>
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-purple-600" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Collaboration & Payment Notification Preferences
            </h3>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyMilestones}
                onChange={(e) => setNotifyMilestones(e.target.checked)}
                className="mt-0.5 h-4 w-4 text-purple-600 rounded border-slate-300 focus:ring-purple-500"
              />
              <div>
                <strong className="text-slate-900 block">Milestone Payment Releases</strong>
                <span className="text-slate-500">
                  Receive instant SMS and email notifications when a client approves a milestone and funds are disbursed to your bank.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyRevisions}
                onChange={(e) => setNotifyRevisions(e.target.checked)}
                className="mt-0.5 h-4 w-4 text-purple-600 rounded border-slate-300 focus:ring-purple-500"
              />
              <div>
                <strong className="text-slate-900 block">Client Revision Requests & Deliverable Approvals</strong>
                <span className="text-slate-500">
                  Immediate alerts when a brand provides feedback or requests changes on uploaded drafts.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyCampaignMatches}
                onChange={(e) => setNotifyCampaignMatches(e.target.checked)}
                className="mt-0.5 h-4 w-4 text-purple-600 rounded border-slate-300 focus:ring-purple-500"
              />
              <div>
                <strong className="text-slate-900 block">New Relevant Campaigns</strong>
                <span className="text-slate-500">
                  Weekly digests for campaigns matching your niches and minimum indicative rate.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Privacy & Showcase Visibility */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-purple-600" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Marketplace Discoverability & Privacy
            </h3>
          </div>

          <div className="space-y-3 pt-1 text-xs">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={publicPortfolio}
                onChange={(e) => setPublicPortfolio(e.target.checked)}
                className="mt-0.5 h-4 w-4 text-purple-600 rounded border-slate-300 focus:ring-purple-500"
              />
              <div>
                <strong className="text-slate-900 block">Show Profile in Marketplace Directory</strong>
                <span className="text-slate-500">
                  Allow verified businesses to discover your portfolio and invite you directly to submit proposals.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-between pt-2">
          {showSavedFeedback ? (
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5" /> Preferences Saved Successfully
            </span>
          ) : (
            <div />
          )}
          <button
            onClick={handleSavePreferences}
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-sm transition"
          >
            Save Account Settings
          </button>
        </div>

        {/* Danger Zone */}
        <div className="p-6 rounded-xl border border-rose-200 bg-rose-50/40 space-y-3">
          <div className="flex items-center gap-2 text-rose-700">
            <AlertTriangle className="h-4 w-4" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Account Deactivation</h4>
          </div>
          <p className="text-xs text-rose-800 leading-relaxed">
            Deactivating your influencer account will withdraw pending proposals and archive historical collaboration receipts. Ongoing signed agreements must be fulfilled or resolved prior to deactivation.
          </p>
          <button
            type="button"
            className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg transition"
          >
            Request Deactivation
          </button>
        </div>
      </div>
    </InfluencerLayout>
  );
}

