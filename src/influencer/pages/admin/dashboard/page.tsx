'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Building2,
  Users,
  FileText,
  Handshake,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  Home,
  UserCheck,
  UserPlus,
  KeyRound,
  ShieldAlert,
} from 'lucide-react';
import { AdminLayout } from '@inf/components/layout/AdminLayout';
import { adminDataStore } from '@inf/lib/adminDataStore';

export default function AdminDashboardPage() {
  const [metrics, setMetrics] = useState({
    totalClients: 0,
    totalInfluencers: 0,
    newRegistrations: 0,
    activeUsers: 0,
    recentRegistrationsCount: 0,
    totalCampaigns: 0,
    activeCollaborations: 0,
    totalCommittedBudget: 0,
    totalApplications: 0,
    deliverablesStats: { total: 0, approved: 0, pendingReview: 0, inRevision: 0 },
  });
  const [recentRegistrations, setRecentRegistrations] = useState<ReturnType<typeof adminDataStore.getRecentRegistrations>>([]);
  const [verifiedLogins, setVerifiedLogins] = useState<ReturnType<typeof adminDataStore.getVerifiedLogins>>([]);
  const [logs, setLogs] = useState<ReturnType<typeof adminDataStore.getActivityLogs>>([]);

  useEffect(() => {
    setRecentRegistrations(adminDataStore.getRecentRegistrations());

    let cancelled = false;
    Promise.all([
      fetch('/api/admin/overview').then((r) => (r.ok ? r.json() : null)),
      fetch('/api/admin/logins').then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([overviewRes, loginsRes]) => {
        if (cancelled) return;
        if (overviewRes?.success && overviewRes.data) {
          if (overviewRes.data.metrics) setMetrics(overviewRes.data.metrics);
          if (Array.isArray(overviewRes.data.logs)) setLogs(overviewRes.data.logs);
        }
        if (loginsRes?.success && Array.isArray(loginsRes.data)) {
          setVerifiedLogins(loginsRes.data);
        }
      })
      .catch(() => {
        if (cancelled) return;
        setMetrics(adminDataStore.getPlatformMetrics());
        setLogs(adminDataStore.getActivityLogs());
        setVerifiedLogins(adminDataStore.getVerifiedLogins());
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Platform Admin Command Center
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
                <ShieldCheck className="h-3.5 w-3.5" /> Platform Administrator
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Cross-portal multi-tenant oversight across all registered client organizations and creator accounts.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              prefetch={true}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-purple-50 text-slate-700 hover:text-[#7C3AED] text-xs font-semibold transition shadow-2xs"
            >
              <Home className="h-4 w-4" />
              <span>Public Landing Page</span>
            </Link>
          </div>
        </div>

        {/* Strict Multi-Tenant Isolation Banner */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs shadow-2xs">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="h-4 w-4 text-[#7C3AED] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold text-slate-900">
                Strict Multi-Tenant Isolation Active
              </p>
              <p className="text-slate-600">
                Client-to-client and creator-to-creator data isolation is enforced server-side. Only verified records and authenticated sessions appear in platform oversight views.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-[#7C3AED] text-[11px] font-bold self-start md:self-auto shrink-0">
            Multi-Tenant Guard
          </span>
        </div>

        {/* 5 Core Required Overview Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* 1. Total Registered Client Organizations */}
          <Link
            href="/admin/clients"
            prefetch={true}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-purple-300 hover:shadow-xs transition space-y-2 block"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Client Orgs</span>
              <div className="h-8 w-8 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center">
                <Building2 className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.totalClients}
            </div>
            <p className="text-[11px] text-slate-400">Total client organizations</p>
          </Link>

          {/* 2. Total Registered Influencers */}
          <Link
            href="/admin/influencers"
            prefetch={true}
            className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-purple-300 hover:shadow-xs transition space-y-2 block"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Influencers</span>
              <div className="h-8 w-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Users className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.totalInfluencers}
            </div>
            <p className="text-[11px] text-slate-400">Total creators registered</p>
          </Link>

          {/* 3. New Registrations */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">New Registrations</span>
              <div className="h-8 w-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <UserPlus className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-emerald-600 tracking-tight">
              +{metrics.newRegistrations}
            </div>
            <p className="text-[11px] text-slate-400">Past 30 days window</p>
          </div>

          {/* 4. Active Users */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Active Accounts</span>
              <div className="h-8 w-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <UserCheck className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.activeUsers}
            </div>
            <p className="text-[11px] text-slate-400">Status ACTIVE accounts</p>
          </div>

          {/* 5. Total Registrations */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Total Accounts</span>
              <div className="h-8 w-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Layers className="h-4 w-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {metrics.recentRegistrationsCount}
            </div>
            <p className="text-[11px] text-slate-400">Combined client &amp; creator roster</p>
          </div>
        </div>

        {/* Section 4: Recent Registrations (Combined Chronological Stream) */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">Recent Registrations</h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
                  Chronological
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Newly registered businesses and influencers in unified chronological order.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 text-[#7C3AED] font-semibold border border-purple-200">
                <Building2 className="h-3 w-3" /> Client Organization
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 font-semibold border border-blue-200">
                <Users className="h-3 w-3" /> Creator / Influencer
              </span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-3.5">Account / Entity</th>
                  <th className="px-6 py-3.5">Type</th>
                  <th className="px-6 py-3.5">Email Contact</th>
                  <th className="px-6 py-3.5">Registration Date</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {recentRegistrations.map((item) => (
                  <tr key={`${item.accountType}-${item.id}`} className="hover:bg-slate-50/60 transition">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900 flex items-center gap-2">
                        {item.name}
                        {item.isDemo && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200">
                            Demo
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">{item.subtext}</div>
                    </td>
                    <td className="px-6 py-4">
                      {item.accountType === 'client' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
                          <Building2 className="h-3 w-3" /> Client
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-600 border border-blue-200">
                          <Users className="h-3 w-3" /> Influencer
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-600">{item.email}</td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(item.registrationDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          item.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : item.status === 'PENDING_VERIFICATION'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={item.accountType === 'client' ? '/admin/clients' : '/admin/influencers'}
                        prefetch={true}
                        className="inline-flex items-center gap-1 text-[#7C3AED] hover:underline font-semibold text-xs"
                      >
                        <span>Inspect</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 5: Verified Login Activity */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <KeyRound className="h-4.5 w-4.5 text-[#7C3AED]" />
                <h2 className="text-lg font-bold text-slate-900">Verified Login Activity</h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Zero Fabrication Policy
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Displays actual authenticated session creation events. Simulated or fake login activity is strictly prohibited.
              </p>
            </div>
            <span className="text-[11px] text-slate-400">
              {verifiedLogins.length} verified events logged
            </span>
          </div>

          <div className="p-6">
            {verifiedLogins.length === 0 ? (
              <div className="p-8 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 text-center space-y-2">
                <Clock className="h-8 w-8 text-slate-400 mx-auto" />
                <h3 className="text-sm font-bold text-slate-700">
                  No verified login events recorded in current server runtime
                </h3>
                <p className="text-xs text-slate-500 max-w-lg mx-auto">
                  In compliance with platform security rules, login timestamps are displayed only when an actual user establishes a verified authentication session. No fake login records are generated.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {verifiedLogins.map((entry) => (
                  <div key={entry.id} className="py-3.5 flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-purple-50 text-[#7C3AED] flex items-center justify-center font-bold">
                        {entry.role === 'client' ? 'C' : entry.role === 'influencer' ? 'I' : 'A'}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">{entry.userName}</div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          {entry.userEmail} • IP: {entry.ipAddress}
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-0.5">
                      <div className="text-slate-600 font-mono text-[11px]">
                        {new Date(entry.timestamp).toLocaleTimeString()}
                      </div>
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Verified Auth
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Deliverables Health Overview Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Platform Deliverables &amp; Revision Health
              </h2>
              <p className="text-xs text-slate-500">
                Real-time contractual workflow states across all client campaigns.
              </p>
            </div>
            <Link
              href="/admin/deliverables"
              prefetch={true}
              className="text-xs font-semibold text-[#7C3AED] hover:underline inline-flex items-center gap-1 self-start sm:self-center"
            >
              <span>View All Deliverables</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 font-medium">Total Deliverables</span>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">
                {metrics.deliverablesStats.total}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-100">
              <span className="text-[11px] text-amber-700 font-medium">Pending Review</span>
              <div className="text-xl font-extrabold text-amber-800 mt-0.5">
                {metrics.deliverablesStats.pendingReview}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-100">
              <span className="text-[11px] text-[#7C3AED] font-medium">In Revision</span>
              <div className="text-xl font-extrabold text-purple-900 mt-0.5">
                {metrics.deliverablesStats.inRevision}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100">
              <span className="text-[11px] text-emerald-700 font-medium">Approved / Complete</span>
              <div className="text-xl font-extrabold text-emerald-800 mt-0.5">
                {metrics.deliverablesStats.approved}
              </div>
            </div>
          </div>
        </div>

        {/* Administrative Audit Logs Stream */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-4.5 w-4.5 text-[#7C3AED]" />
              <h2 className="text-base font-bold text-slate-900">Administrative Audit Trail</h2>
            </div>
            <span className="text-xs text-slate-400">Chronological platform actions</span>
          </div>

          <div className="divide-y divide-slate-100">
            {logs.slice(0, 5).map((log) => (
              <div key={log.id} className="p-4 hover:bg-slate-50/50 transition flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{log.actor}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 uppercase tracking-wider">
                      {log.actorRole}
                    </span>
                    <span className="text-xs font-medium text-[#7C3AED] font-mono">
                      {log.action}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{log.details}</p>
                </div>
                <span className="text-[11px] text-slate-400 whitespace-nowrap font-mono">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
