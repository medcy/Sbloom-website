'use client';

import React, { useState } from 'react';
import {
  Building2,
  Users,
  Bell,
  Shield,
  Save,
  CheckCircle2,
  PlusCircle,
  Sparkles,
  Lock,
  Globe,
  Phone,
  Mail,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { demoStore } from '@inf/data/demoStore';

type SettingsTab = 'account' | 'team' | 'notifications' | 'security';

export default function ClientSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('account');
  const [client, setClient] = useState(demoStore.getClientProfile());
  const [isSaved, setIsSaved] = useState(false);

  // Form State - Account
  const [brandName, setBrandName] = useState(client.brandName || '');
  const [contactEmail, setContactEmail] = useState(client.contactEmail || '');
  const [phone, setPhone] = useState(client.contactPhone || '');
  const [website, setWebsite] = useState(client.website || '');
  const [legalName, setLegalName] = useState(client.billingLegalName || '');
  const [taxId, setTaxId] = useState(client.taxId || '');
  const [revisionDefault, setRevisionDefault] = useState(client.defaultRevisionLimit || 2);

  // Security Form State
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passUpdated, setPassUpdated] = useState(false);

  // Notifications State
  const [notifyProposals, setNotifyProposals] = useState(true);
  const [notifyDeliverables, setNotifyDeliverables] = useState(true);
  const [notifyInvoices, setNotifyInvoices] = useState(true);
  const [notificationsSaved, setNotificationsSaved] = useState(false);

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...client,
      brandName,
      contactEmail,
      billingLegalName: legalName,
      taxId,
      defaultRevisionLimit: revisionDefault,
      updatedAt: new Date().toISOString(),
    };
    demoStore.updateClientProfile(updated);
    setClient(updated);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPassUpdated(true);
    setCurrentPass('');
    setNewPass('');
    setTimeout(() => setPassUpdated(false), 3000);
  };

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    setNotificationsSaved(true);
    setTimeout(() => setNotificationsSaved(false), 3000);
  };

  const tabs = [
    { id: 'account', label: 'Account', icon: Building2 },
    { id: 'team', label: 'Team Members', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <ClientLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Settings
          </h1>
          <p className="text-sm text-slate-500">
            Manage your brand profile, team access, notification preferences and security.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Settings Navigation */}
          <div className="md:col-span-4 lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 p-2 shadow-2xs space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as SettingsTab)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer text-left ${
                    isActive
                      ? 'bg-purple-50 text-[#7C3AED] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon
                    className={`h-4.5 w-4.5 shrink-0 ${
                      isActive ? 'text-[#7C3AED]' : 'text-slate-400'
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Selected Settings Content */}
          <div className="md:col-span-8 lg:col-span-9 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-2xs">
            {/* 1. Account Tab */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">
                      Account &amp; Organization Details
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Configure your brand details and legal entity parameters.
                    </p>
                  </div>
                  {isSaved && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Changes Saved
                    </span>
                  )}
                </div>

                <form onSubmit={handleSaveAccount} className="space-y-5 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Brand Name */}
                    <div>
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        Business Name
                      </label>
                      <input
                        type="text"
                        required
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        placeholder="Example: Your Business Name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>

                    {/* Business Email */}
                    <div>
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        Business Email
                      </label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="Example: business@yourcompany.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ex: +91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>

                    {/* Website */}
                    <div>
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        Website URL
                      </label>
                      <input
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="Example: https://yourbusiness.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>

                    {/* Registered Legal Entity */}
                    <div>
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        Registered Legal Entity
                      </label>
                      <input
                        type="text"
                        required
                        value={legalName}
                        onChange={(e) => setLegalName(e.target.value)}
                        placeholder="Example: Your Business Pvt Ltd"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>

                    {/* GSTIN / Tax ID */}
                    <div>
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        GSTIN / Tax ID
                      </label>
                      <input
                        type="text"
                        required
                        value={taxId}
                        onChange={(e) => setTaxId(e.target.value)}
                        placeholder="Ex: 27AAACF0000A1Z5"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 font-mono text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>

                    {/* Default Agreed Revision Cap */}
                    <div className="sm:col-span-2">
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        Default Agreed Revision Limit for New Campaigns
                      </label>
                      <select
                        value={revisionDefault}
                        onChange={(e) => setRevisionDefault(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 bg-white text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      >
                        <option value={1}>1 Revision Allowed</option>
                        <option value={2}>2 Revisions Allowed (Recommended standard)</option>
                        <option value={3}>3 Revisions Allowed</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-3 flex justify-end border-t border-slate-100">
                    <Button
                      type="submit"
                      variant="primary"
                      size="sm"
                      leftIcon={<Save className="h-3.5 w-3.5" />}
                    >
                      Save Changes
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* 2. Team Members Tab */}
            {activeTab === 'team' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">
                      Business Team Members
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Manage teammates authorized to create campaigns, approve deliverables and disburse milestones.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => alert('Teammate invitation flow requires backend team directory configuration.')}
                    leftIcon={<PlusCircle className="h-3.5 w-3.5" />}
                  >
                    Invite Teammate
                  </Button>
                </div>

                <div className="divide-y divide-slate-100">
                  {client.teamMembers.map((m) => (
                    <div key={m.id} className="py-3.5 flex items-center justify-between">
                      <div>
                        <strong className="text-sm text-slate-900 block">{m.name}</strong>
                        <div className="text-xs text-slate-400 font-mono mt-0.5">{m.email}</div>
                      </div>
                      <Badge variant="purple" size="sm">
                        {m.role.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">
                      Notification Preferences
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Select which campaign milestones and creator submissions trigger instant notifications.
                    </p>
                  </div>
                  {notificationsSaved && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Preferences Updated
                    </span>
                  )}
                </div>

                <form onSubmit={handleSaveNotifications} className="space-y-4 text-xs">
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200/80 hover:bg-slate-50/50 cursor-pointer">
                      <div>
                        <div className="font-bold text-slate-900">Proposal Submissions</div>
                        <div className="text-slate-500 text-[11px]">
                          Receive immediate notification when a creator pitches a fixed-fee quote for an active campaign.
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifyProposals}
                        onChange={(e) => setNotifyProposals(e.target.checked)}
                        className="h-4 w-4 rounded text-[#7C3AED] focus:ring-[#7C3AED] accent-[#7C3AED]"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200/80 hover:bg-slate-50/50 cursor-pointer">
                      <div>
                        <div className="font-bold text-slate-900">Deliverable Draft Uploads</div>
                        <div className="text-slate-500 text-[11px]">
                          Receive notification when draft video assets or revised media files are uploaded for review.
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifyDeliverables}
                        onChange={(e) => setNotifyDeliverables(e.target.checked)}
                        className="h-4 w-4 rounded text-[#7C3AED] focus:ring-[#7C3AED] accent-[#7C3AED]"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200/80 hover:bg-slate-50/50 cursor-pointer">
                      <div>
                        <div className="font-bold text-slate-900">Milestone Settlement Invoices</div>
                        <div className="text-slate-500 text-[11px]">
                          Receive GST-compliant disbursement vouchers and settlement receipts once milestones are approved.
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifyInvoices}
                        onChange={(e) => setNotifyInvoices(e.target.checked)}
                        className="h-4 w-4 rounded text-[#7C3AED] focus:ring-[#7C3AED] accent-[#7C3AED]"
                      />
                    </label>
                  </div>

                  <div className="pt-3 flex justify-end border-t border-slate-100">
                    <Button type="submit" variant="primary" size="sm">
                      Save Notification Preferences
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* 4. Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">
                      Security &amp; Password
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Update your account authentication credentials.
                    </p>
                  </div>
                  {passUpdated && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Password Updated
                    </span>
                  )}
                </div>

                <form onSubmit={handleUpdatePassword} className="space-y-4 text-xs">
                  <div className="space-y-3.5 max-w-md">
                    <div>
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        Current Password
                      </label>
                      <input
                        type="password"
                        required
                        value={currentPass}
                        onChange={(e) => setCurrentPass(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-slate-800 block mb-1.5">
                        New Account Password
                      </label>
                      <input
                        type="password"
                        required
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        placeholder="Minimum 8 characters"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-xs outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex justify-start border-t border-slate-100">
                    <Button type="submit" variant="primary" size="sm">
                      Update Password
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
