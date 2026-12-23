'use client';

import React, { useState, useEffect } from 'react';
import {
  Building2,
  Globe,
  Mail,
  Phone,
  FileText,
  Lock,
  Save,
  CheckCircle2,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { demoStore } from '@inf/data/demoStore';
import type { ClientProfile } from '@inf/types';

export default function ClientProfilePage() {
  const [profile, setProfile] = useState<ClientProfile>(demoStore.getClientProfile());
  const [isSaved, setIsSaved] = useState(false);

  // Form Fields
  const [companyName, setCompanyName] = useState(profile.companyName);
  const [brandName, setBrandName] = useState(profile.brandName);
  const [website, setWebsite] = useState(profile.website);
  const [industry, setIndustry] = useState(profile.industry);
  const [description, setDescription] = useState(profile.description);
  const [brandGuidelinesSummary, setBrandGuidelinesSummary] = useState(profile.brandGuidelinesSummary);
  const [contactEmail, setContactEmail] = useState(profile.contactEmail);
  const [contactPhone, setContactPhone] = useState(profile.contactPhone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: ClientProfile = {
      ...profile,
      companyName,
      brandName,
      website,
      industry,
      description,
      brandGuidelinesSummary,
      contactEmail,
      contactPhone,
      updatedAt: new Date().toISOString(),
    };
    demoStore.updateClientProfile(updated);
    setProfile(updated);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <ClientLayout
      title="Business Profile &amp; Guidelines"
      description="Manage your business identity, corporate details, and content guidelines shown to pitching influencers."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Verification Status Banner */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-purple-600 text-white font-extrabold flex items-center justify-center text-sm shadow-xs">
              {(brandName || companyName || 'BZ').slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">{companyName || 'Business Profile'}</h2>
                <Badge variant="purple" size="sm">
                  Business
                </Badge>
              </div>
              <p className="text-xs text-slate-500">
                {[website, industry].filter(Boolean).join(' • ') || 'Complete your website and industry details below'}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            {isSaved && (
              <span className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Changes saved!</span>
              </span>
            )}
            <Button type="submit" variant="primary" size="sm" leftIcon={<Save className="h-4 w-4" />}>
              Save Profile
            </Button>
          </div>
        </div>

        {/* Brand Information Card */}
        <Card className="border-slate-100 shadow-xs">
          <CardContent className="p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Corporate &amp; Public Identity
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Company Registered Name</label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Example: Your Business Pvt Ltd"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-purple-500 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Business Display Name</label>
                <input
                  type="text"
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Example: Your Business Name"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-purple-500 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Official Website</label>
                <input
                  type="url"
                  required
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="Example: https://yourbusiness.com"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-purple-500 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Primary Industry</label>
                <input
                  type="text"
                  required
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="Example: Technology &amp; Software"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-purple-500 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-slate-700 block mb-1">Company Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Example: Describe what your business offers and your target audience."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-purple-500 text-xs"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Guidelines Card */}
        <Card className="border-slate-100 shadow-xs">
          <CardContent className="p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Brand Visual Guidelines &amp; Creator Do&apos;s and Don&apos;ts
            </h3>
            <p className="text-xs text-slate-500">
              This summary is automatically visible to creators when reviewing your campaigns and preparing their draft submissions.
            </p>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Brand Style &amp; Messaging Tone</label>
              <textarea
                rows={4}
                value={brandGuidelinesSummary}
                onChange={(e) => setBrandGuidelinesSummary(e.target.value)}
                placeholder="Include preferred color codes, tone of voice, banned words, or core value propositions..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-900 outline-none focus:border-purple-500 text-xs"
              />
            </div>
          </CardContent>
        </Card>

        {/* Team Members */}
        <Card className="border-slate-100 shadow-xs">
          <CardContent className="p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-sm font-bold text-slate-900">Brand Team Members</h3>
              <Badge variant="purple" size="sm">
                {profile.teamMembers.length} Members
              </Badge>
            </div>

            <div className="divide-y divide-slate-100">
              {profile.teamMembers.map((member) => (
                <div key={member.id} className="py-3 flex items-center justify-between">
                  <div>
                    <strong className="text-slate-900 block">{member.name}</strong>
                    <span className="text-[11px] text-slate-400">{member.email}</span>
                  </div>
                  <Badge variant="slate" size="sm">
                    {member.role.replace('_', ' ').toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </form>
    </ClientLayout>
  );
}

