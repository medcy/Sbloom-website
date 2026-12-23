'use client';

import React, { useState, useMemo } from 'react';
import Link from '@inf/next-shims/link';
import {
  Eye,
  Users,
  Heart,
  MousePointerClick,
  Copy,
  Check,
  ShieldCheck,
  Calendar,
  ChevronDown,
  Filter,
  Sparkles,
  ExternalLink,
  QrCode,
  ArrowUpRight,
  BarChart3,
  TrendingUp,
} from 'lucide-react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { demoStore } from '@inf/data/demoStore';

export default function PerformancePage() {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<string>('ALL');
  const [selectedDateRange, setSelectedDateRange] = useState<string>('all');
  const [activeTrendMetric, setActiveTrendMetric] = useState<'views' | 'reach' | 'engagement'>('views');

  const bookings = demoStore.getBookings();
  const trackingAssets = demoStore.getTrackingAssets();
  const demoPerf = demoStore.getPerformance();

  // Campaign dropdown options
  const campaignOptions = useMemo(() => {
    return [
      { id: 'ALL', title: 'All Campaigns' },
      ...bookings.map((b) => ({ id: b.id, title: b.campaignTitle })),
    ];
  }, [bookings]);

  // Date range options
  const dateRangeOptions = [
    { id: 'all', label: 'All Time' },
    { id: '30d', label: 'Last 30 Days' },
    { id: '90d', label: 'Last 90 Days' },
  ];

  // Active tracking asset based on campaign filter
  const currentTrackingAsset = useMemo(() => {
    if (selectedCampaign === 'ALL') {
      return trackingAssets[0];
    }
    return trackingAssets.find((t) => t.bookingId === selectedCampaign) || trackingAssets[0];
  }, [selectedCampaign, trackingAssets]);

  // Metric values derived according to selected filters
  const metrics = useMemo(() => {
    const hasData = (demoPerf?.views ?? 0) > 0 || bookings.length > 0;
    if (!hasData) {
      return { views: 0, reach: 0, engagement: 0, clicks: 0, enquiries: 0 };
    }
    const multiplier = selectedDateRange === '30d' ? 0.65 : selectedDateRange === '90d' ? 0.85 : 1.0;

    const views = Math.round((demoPerf?.views ?? 0) * multiplier);
    const reach = Math.round((demoPerf?.reach ?? 0) * multiplier);
    const engagement = Math.round((demoPerf?.engagement ?? 0) * multiplier);
    const clicks = Math.round((demoPerf?.clicks ?? 0) * multiplier);
    const enquiries = Math.round((demoPerf?.enquiriesCount ?? 0) * multiplier);

    return { views, reach, engagement, clicks, enquiries };
  }, [selectedDateRange, demoPerf, bookings.length]);

  // Trend data points for the SVG line chart
  const trendData = useMemo(() => {
    if (metrics.views === 0 && metrics.reach === 0 && metrics.engagement === 0) {
      return [
        { label: 'Week 1', value: 0 },
        { label: 'Week 2', value: 0 },
        { label: 'Week 3', value: 0 },
        { label: 'Week 4', value: 0 },
        { label: 'Week 5', value: 0 },
        { label: 'Week 6', value: 0 },
      ];
    }
    const val =
      activeTrendMetric === 'views'
        ? metrics.views
        : activeTrendMetric === 'reach'
        ? metrics.reach
        : metrics.engagement;
    return [
      { label: 'Week 1', value: Math.round(val * 0.12) },
      { label: 'Week 2', value: Math.round(val * 0.25) },
      { label: 'Week 3', value: Math.round(val * 0.45) },
      { label: 'Week 4', value: Math.round(val * 0.7) },
      { label: 'Week 5', value: Math.round(val * 0.88) },
      { label: 'Week 6', value: val },
    ];
  }, [activeTrendMetric, metrics]);

  // Campaign table rows
  const campaignTableData = useMemo(() => {
    const allRows = bookings.map((b) => ({
      id: b.id,
      campaignName: b.campaignTitle,
      clientName: b.clientName,
      views: 0,
      engagements: 0,
      engagementRate: '0.0%',
      linkClicks: 0,
      metricSource: 'Platform Tracked',
      status: b.status,
    }));

    if (selectedCampaign === 'ALL') {
      return allRows;
    }
    return allRows.filter((r) => r.id === selectedCampaign);
  }, [selectedCampaign, bookings]);

  const handleCopy = (text: string, type: 'url' | 'code') => {
    navigator.clipboard.writeText(text);
    if (type === 'url') {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } else {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  // Helper for SVG Chart Coordinates
  const maxVal = Math.max(...trendData.map((d) => d.value), 1);
  const chartHeight = 160;
  const chartWidth = 600;
  const paddingX = 40;
  const paddingY = 20;

  const points = trendData.map((d, index) => {
    const x = paddingX + (index * (chartWidth - paddingX * 2)) / (trendData.length - 1);
    const y = chartHeight - paddingY - (d.value / maxVal) * (chartHeight - paddingY * 2);
    return { x, y, label: d.label, value: d.value };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `${points[0].x},${chartHeight - paddingY} ${polylinePoints} ${
    points[points.length - 1].x
  },${chartHeight - paddingY}`;

  return (
    <InfluencerLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* 1. Page Header with Compact Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                Performance Dashboard
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Performance Overview
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Track your campaign reach, engagement and attributed results.
            </p>
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            {/* Campaign Dropdown */}
            <div className="relative w-full sm:w-56">
              <select
                id="campaign-filter"
                value={selectedCampaign}
                onChange={(e) => setSelectedCampaign(e.target.value)}
                className="w-full appearance-none bg-white text-slate-800 text-xs sm:text-sm font-medium border border-slate-200 rounded-xl px-3.5 py-2.5 pr-9 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#7C3AED] transition-all cursor-pointer shadow-2xs"
              >
                {campaignOptions.map((opt) => (
                  <option key={opt.id} value={opt.id} className="py-1">
                    {opt.title}
                  </option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Date-Range Dropdown */}
            <div className="relative w-full sm:w-40">
              <select
                id="date-filter"
                value={selectedDateRange}
                onChange={(e) => setSelectedDateRange(e.target.value)}
                className="w-full appearance-none bg-white text-slate-800 text-xs sm:text-sm font-medium border border-slate-200 rounded-xl px-3.5 py-2.5 pr-9 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#7C3AED] transition-all cursor-pointer shadow-2xs"
              >
                {dateRangeOptions.map((opt) => (
                  <option key={opt.id} value={opt.id} className="py-1">
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Contractual Fixed-Fee Independence Note (Clean & Minimal) */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#7C3AED] shrink-0" />
            <span className="text-slate-700 leading-relaxed">
              <strong>Fixed-Fee Principle:</strong> Creator compensation is contractually guaranteed upon approved deliverable sign-off and is strictly independent of view, click, or conversion numbers.
            </span>
          </div>
          <span className="text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-lg shrink-0">
            No Quota Penalties
          </span>
        </div>

        {/* 2. Four Main Performance Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {/* Card 1: Total Views */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-3">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs sm:text-sm font-medium text-slate-500">Total Views</span>
              <div className="h-8 w-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center">
                <Eye className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {metrics.views.toLocaleString()}
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Content Impressions</span>
              <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                Creator-Reported
              </span>
            </div>
          </div>

          {/* Card 2: Total Reach */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-3">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs sm:text-sm font-medium text-slate-500">Total Reach</span>
              <div className="h-8 w-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center">
                <Users className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {metrics.reach.toLocaleString()}
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Unique Accounts</span>
              <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                Creator-Reported
              </span>
            </div>
          </div>

          {/* Card 3: Engagements */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-3">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs sm:text-sm font-medium text-slate-500">Engagements</span>
              <div className="h-8 w-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center">
                <Heart className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {metrics.engagement.toLocaleString()}
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Likes, Shares &amp; Saves</span>
              <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                Creator-Reported
              </span>
            </div>
          </div>

          {/* Card 4: Link Clicks */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-3">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs sm:text-sm font-medium text-slate-500">Link Clicks</span>
              <div className="h-8 w-8 rounded-lg bg-purple-100 text-[#7C3AED] flex items-center justify-center">
                <MousePointerClick className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#7C3AED] tracking-tight">
              {metrics.clicks.toLocaleString()}
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">UTM Redirect Engine</span>
              <span className="font-bold text-[#7C3AED] bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                Platform-Verified
              </span>
            </div>
          </div>
        </div>

        {/* 3. Performance Trends Chart */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">Performance Trends</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Aggregate trajectory over the active campaign delivery lifecycle.
              </p>
            </div>

            {/* Metric Toggle Tabs */}
            <div className="inline-flex p-1 bg-slate-100 rounded-xl gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTrendMetric('views')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTrendMetric === 'views'
                    ? 'bg-white text-[#7C3AED] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Views
              </button>
              <button
                type="button"
                onClick={() => setActiveTrendMetric('reach')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTrendMetric === 'reach'
                    ? 'bg-white text-[#7C3AED] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Reach
              </button>
              <button
                type="button"
                onClick={() => setActiveTrendMetric('engagement')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTrendMetric === 'engagement'
                    ? 'bg-white text-[#7C3AED] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Engagement
              </button>
            </div>
          </div>

          {/* SVG Clean Line Chart */}
          <div className="w-full overflow-x-auto pt-2">
            <div className="min-w-[500px]">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-44 overflow-visible">
                <defs>
                  <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Subtle horizontal grid lines */}
                <line x1={paddingX} y1={paddingY} x2={chartWidth - paddingX} y2={paddingY} stroke="#f1f5f9" strokeWidth="1" />
                <line x1={paddingX} y1={chartHeight / 2} x2={chartWidth - paddingX} y2={chartHeight / 2} stroke="#f1f5f9" strokeWidth="1" />
                <line x1={paddingX} y1={chartHeight - paddingY} x2={chartWidth - paddingX} y2={chartHeight - paddingY} stroke="#e2e8f0" strokeWidth="1" />

                {/* Area fill */}
                <polygon points={areaPoints} fill="url(#purpleGradient)" />

                {/* Main trend line */}
                <polyline
                  fill="none"
                  stroke="#7C3AED"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylinePoints}
                />

                {/* Data points & labels */}
                {points.map((p, i) => (
                  <g key={i}>
                    <circle cx={p.x} cy={p.y} r="4.5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
                    <text
                      x={p.x}
                      y={p.y - 10}
                      textAnchor="middle"
                      className="text-[10px] font-bold fill-slate-700"
                    >
                      {p.value.toLocaleString()}
                    </text>
                    <text
                      x={p.x}
                      y={chartHeight - 4}
                      textAnchor="middle"
                      className="text-[10px] font-medium fill-slate-400"
                    >
                      {p.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>

        {/* 4. Campaign-Wise Performance Section */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-5">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">Campaign-Wise Performance</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Breakdown of organic delivery metrics and platform tracking per campaign contract.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider text-[11px] font-bold">
                  <th className="pb-3 pr-4 font-semibold">Campaign &amp; Client</th>
                  <th className="pb-3 px-4 font-semibold">Views</th>
                  <th className="pb-3 px-4 font-semibold">Engagements</th>
                  <th className="pb-3 px-4 font-semibold">Link Clicks</th>
                  <th className="pb-3 pl-4 font-semibold">Metric Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {campaignTableData.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-xs text-slate-400">
                      No campaign performance metrics recorded yet.
                    </td>
                  </tr>
                ) : (
                  campaignTableData.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-slate-900 text-xs sm:text-sm">
                        {row.campaignName}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Client: <strong>{row.clientName}</strong>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">
                      {row.views.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-800">{row.engagements.toLocaleString()}</span>
                      <span className="text-[10px] text-slate-400 ml-1.5">({row.engagementRate})</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-[#7C3AED] bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                        {row.linkClicks.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-3.5 pl-4">
                      <span className="text-[11px] font-semibold text-slate-600">
                        {row.metricSource}
                      </span>
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5. Attribution Results (Platform-Verified) */}
        {currentTrackingAsset && (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-6">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                    Attribution Results
                  </span>
                  <span className="text-[10px] font-bold text-[#7C3AED] bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                    Platform-Verified
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Tracked Assets &amp; Conversion Signals
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Platform-generated unique attribution links and promo codes assigned to your booking.
                </p>
              </div>

              <div className="text-xs text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                Campaign: <strong>{currentTrackingAsset.campaignTitle}</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Tracking Link & Promo Code */}
              <div className="lg:col-span-2 space-y-5">
                {/* Unique URL */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                    <span>Unique Tracking Link (UTM Parameterized):</span>
                    <span className="text-[10px] text-purple-700 font-semibold bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                      Platform Redirect
                    </span>
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl font-mono text-xs text-slate-800 truncate">
                      {currentTrackingAsset.trackingUrl}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentTrackingAsset.trackingUrl, 'url')}
                      className="px-4 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition shrink-0 cursor-pointer shadow-xs"
                    >
                      {copiedUrl ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedUrl ? 'Copied' : 'Copy Link'}</span>
                    </button>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                    <span>Exclusive Promo Voucher Code:</span>
                    <span className="text-[10px] text-slate-500 font-medium">Audience Discount</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl font-mono text-sm font-bold text-[#7C3AED] tracking-wider">
                      {currentTrackingAsset.promoCode || 'N/A'}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentTrackingAsset.promoCode || '', 'code')}
                      className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition shrink-0 cursor-pointer shadow-2xs"
                    >
                      {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                    </button>
                  </div>
                </div>

                {/* Conversion Signals Summary Box (Strict PII Confidentiality) */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-[#7C3AED]" />
                      <span>Attributed Enquiries &amp; Sign-ups</span>
                    </span>
                    <span className="text-sm font-extrabold text-[#7C3AED]">
                      {metrics.enquiries} Verified Activations
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Measured via platform redirect gateway and promo checkout validations. 
                    <strong className="text-slate-700"> Individual customer personal details (names, phone numbers, and email addresses) are strictly protected under platform privacy architecture.</strong>
                  </p>
                </div>
              </div>

              {/* QR Code Card */}
              <div className="bg-slate-50/60 rounded-xl border border-slate-200/80 p-5 flex flex-col items-center text-center justify-between space-y-4">
                <div>
                  <div className="inline-flex p-2.5 rounded-xl bg-purple-50 text-[#7C3AED] mb-1.5">
                    <QrCode className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Visual QR Attribution</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    For video overlays, slide decks, or printed inserts.
                  </p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(
                      currentTrackingAsset.trackingUrl
                    )}`}
                    alt="Attribution QR Code"
                    className="w-32 h-32 mx-auto rounded"
                  />
                  <span className="text-[10px] font-mono text-slate-400 mt-1.5 block">
                    Redirects to tracking URL
                  </span>
                </div>

                <a
                  href={`https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(
                    currentTrackingAsset.trackingUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold text-center transition inline-flex items-center justify-center gap-1.5"
                >
                  <span>Download High-Res QR</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </InfluencerLayout>
  );
}
