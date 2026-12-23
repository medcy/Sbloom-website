'use client';

import React from 'react';
import Link from '@inf/next-shims/link';
import {
  TrendingUp,
  Eye,
  MousePointer,
  CheckCircle2,
  DollarSign,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Badge } from '@inf/components/ui/Badge';
import { Button } from '@inf/components/ui/Button';

export default function ClientPerformancePage() {
  const metrics = [
    {
      label: 'Total Attributed Reach',
      value: '0',
      change: 'No campaigns tracked yet',
      icon: Eye,
      color: 'text-purple-600 bg-purple-50',
    },
    {
      label: 'Direct Link Clicks',
      value: '0',
      change: '0.00% Click-Through',
      icon: MousePointer,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Trial Enquiries Tracked',
      value: '0',
      change: 'Awaiting tracked activity',
      icon: CheckCircle2,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: 'Fixed Creator Investment',
      value: '₹0',
      change: 'No locked agreements',
      icon: DollarSign,
      color: 'text-amber-600 bg-amber-50',
    },
  ];

  const campaignRollup: {
    campaignTitle: string;
    creatorName: string;
    platform: string;
    status: string;
    impressions: number;
    clicks: number;
    conversions: number;
    spend: number;
    liveUrl: string | null;
  }[] = [];

  return (
    <ClientLayout
      title="Campaign ROI &amp; Performance"
      description="Track verified impressions, trackable attribution link clicks, and trial registrations across all participating creators with complete contractual transparency."
    >
      {/* 4 Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{m.label}</span>
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${m.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-slate-900 tracking-tight">{m.value}</div>
              <p className="text-[11px] text-slate-400 font-medium">{m.change}</p>
            </div>
          );
        })}
      </div>

      {/* Attribution Table */}
      <Card className="border-slate-100 shadow-xs">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Campaign Attribution Breakdown</h2>
              <p className="text-xs text-slate-500">Performance aggregated across live creator deliverables.</p>
            </div>
            <Badge variant="purple" size="sm">
              UTM Tagged
            </Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-bold border-y border-slate-100">
                <tr>
                  <th className="py-3 px-4">Campaign &amp; Creator</th>
                  <th className="py-3 px-4">Channels</th>
                  <th className="py-3 px-4 text-right">Reach</th>
                  <th className="py-3 px-4 text-right">Clicks</th>
                  <th className="py-3 px-4 text-right">Trial Leads</th>
                  <th className="py-3 px-4 text-right">Fixed Fee</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {campaignRollup.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-slate-400 text-xs">
                      No campaign performance records available yet. Metrics will appear once confirmed collaborations go live.
                    </td>
                  </tr>
                ) : (
                  campaignRollup.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{row.campaignTitle}</div>
                      <div className="text-[11px] text-slate-400">Creator: {row.creatorName}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium">{row.platform}</td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                      {row.impressions.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-purple-700">
                      {row.clicks.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-700">
                      {row.conversions.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                      ₹{row.spend.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <Badge variant="emerald" size="sm">
                        {row.status}
                      </Badge>
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Notice Banner */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-start gap-4">
        <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div className="space-y-1 text-xs">
          <h4 className="font-bold text-slate-900">Architectural Principle: Privacy &amp; Contract Certainty</h4>
          <p className="text-slate-600 leading-relaxed">
            Performance analytics offer full transparency into campaign reach and link interactions without exposing individual end-customer identities. Furthermore, creator compensation remains tied strictly to agreed deliverable milestones, never penalized by algorithmic shifts.
          </p>
        </div>
      </div>
    </ClientLayout>
  );
}

