'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Activity,
  Search,
  CheckCircle2,
  Calendar,
  Home,
  ShieldCheck,
  User,
  Building2,
} from 'lucide-react';
import { AdminLayout } from '@inf/components/layout/AdminLayout';
import { adminDataStore } from '@inf/lib/adminDataStore';

export default function AdminActivityPage() {
  const [logs, setLogs] = useState<ReturnType<typeof adminDataStore.getActivityLogs>>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/overview')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (!cancelled && res?.success && Array.isArray(res.data?.logs)) {
          setLogs(res.data.logs);
        }
      })
      .catch(() => {
        if (!cancelled) setLogs(adminDataStore.getActivityLogs());
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = logs.filter((l) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        l.actor.toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q) ||
        l.target.toLowerCase().includes(q) ||
        l.details.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Platform Activity &amp; Audit Logs
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
                <Activity className="h-3.5 w-3.5" /> Immutable Audit Trail
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Audit log of critical milestone transitions, proposal submissions, and deliverable sign-offs.
            </p>
          </div>

          <Link
            href="/"
            prefetch={true}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-purple-50 text-slate-700 hover:text-[#7C3AED] text-xs font-semibold transition shadow-2xs self-start sm:self-center"
          >
            <Home className="h-4 w-4" />
            <span>Public Home</span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by actor, action type, or details..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <span className="text-xs text-slate-400 font-medium hidden sm:inline">
            Showing {filtered.length} audit entries
          </span>
        </div>

        {/* Activity Logs List */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-6 space-y-4">
          <div className="divide-y divide-slate-100">
            {filtered.map((log) => (
              <div key={log.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{log.actor}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        log.actorRole === 'client'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : log.actorRole === 'influencer'
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {log.actorRole}
                    </span>
                    <span className="text-slate-300">&bull;</span>
                    <span className="font-mono text-purple-700 font-bold">{log.action}</span>
                    <span className="text-slate-300">&bull;</span>
                    <span className="text-slate-500 font-medium">{log.target}</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{log.details}</p>
                </div>

                <div className="shrink-0 text-slate-400 font-mono text-[11px] flex items-center gap-1.5 self-start md:self-center">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{new Date(log.timestamp).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

