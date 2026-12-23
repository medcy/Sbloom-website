'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import { useRouter } from '@inf/next-shims/navigation';
import {
  ArrowLeft,
  ArrowRight,
  PlusCircle,
  Trash2,
  DollarSign,
  Calendar,
  Lock,
  Sparkles,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Badge } from '@inf/components/ui/Badge';
import { demoStore } from '@inf/data/demoStore';
import type { Campaign, CampaignDeliverableRequirement } from '@inf/types';

export default function CreateCampaignPage() {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [objective, setObjective] = useState('');
  const [description, setDescription] = useState('');
  const [industry, setIndustry] = useState('Fintech & B2B Software');
  const [targetAudience, setTargetAudience] = useState('');
  const [location, setLocation] = useState('India / Remote');
  const [language, setLanguage] = useState('English or Hindi');

  const [fixedBudget, setFixedBudget] = useState<number>(35000);
  const [applicationDeadline, setApplicationDeadline] = useState('2026-11-20');
  const [maxRevisions, setMaxRevisions] = useState<number>(2);

  const [deliverables, setDeliverables] = useState<CampaignDeliverableRequirement[]>([
    {
      id: 'req-1',
      title: 'Dedicated Product Walkthrough Video',
      format: 'long_video',
      quantity: 1,
      description: 'Honest 4 to 6 minute deep dive video covering feature setup and real-world workflow.',
    },
  ]);

  const addDeliverable = () => {
    setDeliverables([
      ...deliverables,
      {
        id: `req-${Date.now()}`,
        title: 'Vertical Reel / Short',
        format: 'reel_short',
        quantity: 1,
        description: 'High-energy 60-second vertical video focusing on top 3 benefits.',
      },
    ]);
  };

  const removeDeliverable = (id: string) => {
    if (deliverables.length === 1) {
      alert('Campaign must include at least one required deliverable.');
      return;
    }
    setDeliverables(deliverables.filter((d) => d.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please fill in campaign title and description.');
      return;
    }

    setIsSubmitting(true);
    const client = demoStore.getClientProfile();

    const newCampaign: Campaign = {
      id: `camp-${Date.now()}`,
      clientId: client.id,
      clientName: client.companyName,
      title,
      objective,
      description,
      industry,
      targetAudience,
      location,
      language,
      fixedBudget: Number(fixedBudget) || 25000,
      currency: 'INR',
      deliverableRequirements: deliverables,
      applicationDeadline,
      status: 'active',
      usageRights: '12 Months Digital Organic & Paid Whitelisting',
      maxRevisionsDefault: maxRevisions,
    };

    demoStore.createCampaign(newCampaign);
    setIsSubmitting(false);
    router.replace('/client/campaigns');
  };

  return (
    <ClientLayout
      title="Post New Campaign"
      description="Define your marketing goals, specify required content deliverables, and set a guaranteed fixed fee. Zero pay-per-lead only models."
      actions={
        <Link
          href="/client/campaigns"
          prefetch={true}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
        >
          <ArrowLeft className="h-4 w-4 text-slate-500" />
          <span>Back to Campaigns</span>
        </Link>
      }
    >
      {/* Architectural Guarantee Pill */}
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 flex items-center gap-3 text-xs text-purple-900">
        <Sparkles className="h-5 w-5 text-purple-600 shrink-0" />
        <div>
          <strong className="font-bold">Fixed-Fee Marketplace Guarantee:</strong> Every campaign posted here requires a contractually committed fixed budget. Work commences only after mutually accepted terms, protecting both brand deliverables and creator compensation.
        </div>
      </div>

      <Card className="border-slate-100 shadow-sm">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Basic Campaign Information */}
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-2">
                <h2 className="text-base font-bold text-slate-900">1. Campaign Objectives &amp; Overview</h2>
                <p className="text-xs text-slate-500">Provide clear instructions and context for pitching creators.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-700 block mb-1">Campaign Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Q4 Growth Sprint: B2B Accounting App Creator Drive"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none text-xs transition"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-700 block mb-1">Campaign Primary Objective *</label>
                  <input
                    type="text"
                    required
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    placeholder="e.g. Drive awareness & free-trial registrations among small business owners."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none text-xs transition"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-700 block mb-1">Campaign Details &amp; Expectations *</label>
                  <textarea
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe product highlights, key messaging points, things to avoid, and ideal creator persona..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none text-xs transition"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Industry Vertical</label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 bg-white text-xs outline-none focus:border-purple-500 transition"
                  >
                    <option value="Fintech & B2B Software">Fintech &amp; B2B Software</option>
                    <option value="Health & Wellness">Health &amp; Wellness</option>
                    <option value="Consumer Electronics">Consumer Electronics</option>
                    <option value="EdTech & Learning">EdTech &amp; Learning</option>
                    <option value="Fashion & Lifestyle">Fashion &amp; Lifestyle</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Target Audience Demographics</label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="e.g. Freelancers, SMB founders aged 24-45"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none text-xs transition"
                  />
                </div>
              </div>
            </div>

            {/* 2. Deliverables Specifications */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900">2. Required Content Deliverables</h2>
                  <p className="text-xs text-slate-500">Specify exactly what content assets the creator must submit for sign-off.</p>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={addDeliverable} leftIcon={<PlusCircle className="h-3.5 w-3.5" />}>
                  Add Asset
                </Button>
              </div>

              <div className="space-y-3">
                {deliverables.map((del, idx) => (
                  <div key={del.id} className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-purple-700 uppercase tracking-wider text-[11px]">
                        Deliverable Item #{idx + 1}
                      </span>
                      {deliverables.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDeliverable(del.id)}
                          className="text-red-500 hover:text-red-700 flex items-center gap-1 text-[11px]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="font-semibold text-slate-700 block mb-1">Deliverable Title</label>
                        <input
                          type="text"
                          required
                          value={del.title}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDeliverables(deliverables.map((d) => (d.id === del.id ? { ...d, title: val } : d)));
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 bg-white"
                        />
                      </div>

                      <div>
                        <label className="font-semibold text-slate-700 block mb-1">Format</label>
                        <select
                          value={del.format}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDeliverables(deliverables.map((d) => (d.id === del.id ? { ...d, format: val } : d)));
                          }}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 bg-white"
                        >
                          <option value="long_video">YouTube / Long Video</option>
                          <option value="reel_short">Reel / YouTube Short</option>
                          <option value="carousel_post">Instagram Carousel</option>
                          <option value="static_post">Social Post / Graphic</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">Deliverable Guidelines &amp; Scope</label>
                      <input
                        type="text"
                        value={del.description}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDeliverables(deliverables.map((d) => (d.id === del.id ? { ...d, description: val } : d)));
                        }}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-900 bg-white"
                        placeholder="e.g. Include software screen demo, highlight fast GST reconciliation."
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Fixed Budget & Terms */}
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-2">
                <h2 className="text-base font-bold text-slate-900">3. Fixed Fee Budget &amp; Contract Terms</h2>
                <p className="text-xs text-slate-500">Lock the milestone compensation and turnaround terms.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Fixed Fee Budget (INR) *</label>
                  <div className="relative">
                    <DollarSign className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="number"
                      required
                      min={5000}
                      step={1000}
                      value={fixedBudget}
                      onChange={(e) => setFixedBudget(Number(e.target.value))}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 font-bold focus:border-purple-500 outline-none text-xs transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Application Deadline *</label>
                  <div className="relative">
                    <Calendar className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="date"
                      required
                      value={applicationDeadline}
                      onChange={(e) => setApplicationDeadline(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:border-purple-500 outline-none text-xs transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Agreed Revisions Limit</label>
                  <div className="relative">
                    <Lock className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                    <select
                      value={maxRevisions}
                      onChange={(e) => setMaxRevisions(Number(e.target.value))}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 bg-white focus:border-purple-500 outline-none text-xs transition"
                    >
                      <option value={1}>1 Revision Allowed</option>
                      <option value={2}>2 Revisions Allowed (Standard)</option>
                      <option value={3}>3 Revisions Allowed</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                href="/client/campaigns"
                prefetch={true}
                className="px-4 py-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-50 text-xs font-semibold transition"
              >
                Cancel
              </Link>
              <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting} rightIcon={<CheckCircle2 className="h-4 w-4" />}>
                Publish Campaign Post
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </ClientLayout>
  );
}

