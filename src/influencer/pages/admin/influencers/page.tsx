'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Users,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  MapPin,
  Sparkles,
  Home,
  Check,
  Mail,
  DollarSign,
  Clock,
  X,
  ShieldCheck,
  Award,
} from 'lucide-react';
import { AdminLayout } from '@inf/components/layout/AdminLayout';
import { adminDataStore, type AdminInfluencerItem } from '@inf/lib/adminDataStore';

export default function AdminInfluencersPage() {
  const [influencers, setInfluencers] = useState<AdminInfluencerItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/influencers')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (!cancelled && res?.success && Array.isArray(res.data)) {
          setInfluencers(res.data);
        }
      })
      .catch(() => {
        if (!cancelled) setInfluencers(adminDataStore.getInfluencers());
      });
    return () => {
      cancelled = true;
    };
  }, []);
  const [search, setSearch] = useState('');
  const [verificationFilter, setVerificationFilter] = useState<'ALL' | 'VERIFIED' | 'UNVERIFIED'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'SUSPENDED'>('ALL');
  const [toast, setToast] = useState<string | null>(null);
  const [selectedInfluencer, setSelectedInfluencer] = useState<AdminInfluencerItem | null>(null);

  const handleToggleVerification = (influencerId: string) => {
    const updated = adminDataStore.toggleInfluencerVerification(influencerId);
    if (updated) {
      setInfluencers([...adminDataStore.getInfluencers()]);
      if (selectedInfluencer && selectedInfluencer.id === influencerId) {
        setSelectedInfluencer({ ...updated });
      }
      setToast(
        `Verification updated for ${updated.displayName}: ${
          updated.isVerified ? 'VERIFIED' : 'UNVERIFIED'
        }.`
      );
      setTimeout(() => setToast(null), 3500);
    }
  };

  const handleToggleStatus = (influencerId: string) => {
    const updated = adminDataStore.toggleInfluencerStatus(influencerId);
    if (updated) {
      setInfluencers([...adminDataStore.getInfluencers()]);
      if (selectedInfluencer && selectedInfluencer.id === influencerId) {
        setSelectedInfluencer({ ...updated });
      }
      setToast(`Creator ${updated.displayName} status updated to ${updated.status}.`);
      setTimeout(() => setToast(null), 3500);
    }
  };

  const filtered = influencers.filter((i) => {
    const matchesSearch =
      !search.trim() ||
      i.displayName.toLowerCase().includes(search.toLowerCase()) ||
      i.primaryHandle.toLowerCase().includes(search.toLowerCase()) ||
      i.email.toLowerCase().includes(search.toLowerCase()) ||
      i.city.toLowerCase().includes(search.toLowerCase()) ||
      i.niches.some((n) => n.toLowerCase().includes(search.toLowerCase()));

    const matchesVerification =
      verificationFilter === 'ALL' ||
      (verificationFilter === 'VERIFIED' && i.isVerified) ||
      (verificationFilter === 'UNVERIFIED' && !i.isVerified);

    const matchesStatus = statusFilter === 'ALL' || i.status === statusFilter;

    return matchesSearch && matchesVerification && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Influencers Management
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-200">
                <Users className="h-3.5 w-3.5" /> Platform Talent
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Platform-wide moderation of registered creator profiles, audience metrics, and verification badges.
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

        {/* Creator Isolation Policy Alert */}
        <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs text-blue-950 flex items-start gap-3 shadow-2xs">
          <ShieldCheck className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-bold">Strict Creator Data Isolation Policy</p>
            <p className="text-blue-800">
              Creators cannot access another influencer's private proposals, fee agreements, payment records, or dashboard. Public discovery is restricted strictly to permitted fields.
            </p>
          </div>
        </div>

        {/* Feedback Alert */}
        {toast && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 flex items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{toast}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="font-bold text-emerald-900 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Search & Filters */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative w-full md:max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, handle, email, niche, or city..."
              className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Verification Filter */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(['ALL', 'VERIFIED', 'UNVERIFIED'] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setVerificationFilter(filter)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    verificationFilter === filter
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter === 'ALL' ? 'All Badges' : filter.charAt(0) + filter.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(['ALL', 'ACTIVE', 'SUSPENDED'] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setStatusFilter(filter)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    statusFilter === filter
                      ? 'bg-purple-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter === 'ALL' ? 'All Statuses' : filter.charAt(0) + filter.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Influencers Table */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-3.5">Creator &amp; Handle</th>
                  <th className="px-6 py-3.5">Email Contact</th>
                  <th className="px-6 py-3.5">Niches</th>
                  <th className="px-6 py-3.5">Followers</th>
                  <th className="px-6 py-3.5">Profile Completion</th>
                  <th className="px-6 py-3.5">Verification</th>
                  <th className="px-6 py-3.5">Last Login</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-6 py-8 text-center text-slate-400">
                      No influencers matching filter criteria.
                    </td>
                  </tr>
                ) : (
                  filtered.map((creator) => (
                    <tr key={creator.id} className="hover:bg-slate-50/60 transition">
                      {/* Name & Handle */}
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          {creator.displayName}
                          {creator.isDemo && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200">
                              Demo
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#7C3AED] font-mono">
                          {creator.primaryHandle}
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4 font-mono text-slate-600">
                        {creator.email}
                      </td>

                      {/* Niches */}
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1 max-w-[180px]">
                          {creator.niches.slice(0, 2).map((n) => (
                            <span
                              key={n}
                              className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-medium"
                            >
                              {n}
                            </span>
                          ))}
                          {creator.niches.length > 2 && (
                            <span className="text-[10px] text-slate-400">
                              +{creator.niches.length - 2}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Followers */}
                      <td className="px-6 py-4 font-mono font-bold text-slate-900">
                        {creator.followersCountTotal.toLocaleString()}
                      </td>

                      {/* Profile Completion */}
                      <td className="px-6 py-4">
                        <div className="space-y-1 w-24">
                          <div className="flex justify-between text-[10px] font-bold">
                            <span className="text-slate-600">{creator.profileCompletionPercentage}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-purple-600 rounded-full"
                              style={{ width: `${creator.profileCompletionPercentage}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Verification */}
                      <td className="px-6 py-4">
                        <button
                          type="button"
                          onClick={() => handleToggleVerification(creator.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition ${
                            creator.isVerified
                              ? 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          {creator.isVerified ? (
                            <>
                              <CheckCircle2 className="h-3 w-3 text-blue-600" />
                              <span>Verified</span>
                            </>
                          ) : (
                            <span>Unverified</span>
                          )}
                        </button>
                      </td>

                      {/* Last Login */}
                      <td className="px-6 py-4 text-slate-500">
                        {creator.lastLogin ? (
                          <div className="flex items-center gap-1 text-emerald-700 font-mono text-[11px]">
                            <Clock className="h-3 w-3" />
                            <span>{new Date(creator.lastLogin).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic text-[11px]">None recorded</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                            creator.status === 'ACTIVE'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {creator.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => setSelectedInfluencer(creator)}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-purple-50 text-slate-700 hover:text-[#7C3AED] font-semibold transition"
                        >
                          View Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(creator.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                            creator.status === 'ACTIVE'
                              ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                              : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200'
                          }`}
                        >
                          {creator.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Influencer Profile Modal */}
        {selectedInfluencer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-6 relative animate-in fade-in zoom-in-95 duration-200">
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    <h2 className="text-xl font-extrabold text-slate-900">
                      {selectedInfluencer.displayName}
                    </h2>
                    {selectedInfluencer.isVerified && (
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                        Verified Creator
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-[#7C3AED]">
                    {selectedInfluencer.primaryHandle} • {selectedInfluencer.city}, India
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedInfluencer(null)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="space-y-4 text-xs">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-slate-400 font-medium">Audience Reach</span>
                    <div className="font-bold text-slate-900 font-mono text-sm">
                      {selectedInfluencer.followersCountTotal.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-slate-400 font-medium">Indicative Fixed Fee</span>
                    <div className="font-bold text-slate-900 font-mono text-sm">
                      ₹{selectedInfluencer.indicativeFeeMin.toLocaleString('en-IN')} - ₹{selectedInfluencer.indicativeFeeMax.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1 col-span-2 sm:col-span-1">
                    <span className="text-slate-400 font-medium">Profile Completion</span>
                    <div className="font-bold text-emerald-600 text-sm">
                      {selectedInfluencer.profileCompletionPercentage}% Complete
                    </div>
                  </div>
                </div>

                {/* Niches & Specializations */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                  <span className="font-semibold text-slate-700">Specialization Niches</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedInfluencer.niches.map((n) => (
                      <span key={n} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Account Details */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                  <span className="font-bold text-slate-900">Account Credentials &amp; Contact</span>
                  <div className="space-y-1 text-slate-700">
                    <p><span className="text-slate-400">Email:</span> <span className="font-mono">{selectedInfluencer.email}</span></p>
                    <p><span className="text-slate-400">Profile ID:</span> <span className="font-mono">{selectedInfluencer.id}</span></p>
                    <p><span className="text-slate-400">Registration Date:</span> {new Date(selectedInfluencer.registrationDate).toLocaleDateString()}</p>
                    <p><span className="text-slate-400">Collaborations Completed:</span> {selectedInfluencer.collaborationsCount}</p>
                  </div>
                </div>

                {/* Creator Isolation Policy */}
                <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200 text-slate-700 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-blue-900">
                    <ShieldCheck className="h-4 w-4 text-blue-600" />
                    <span>Creator-to-Creator Data Isolation</span>
                  </div>
                  <p className="text-[11px] text-blue-800 leading-relaxed">
                    This creator account cannot view any other influencer's private proposals, payouts, or contract negotiations.
                  </p>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleVerification(selectedInfluencer.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                      selectedInfluencer.isVerified
                        ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                    }`}
                  >
                    {selectedInfluencer.isVerified ? 'Remove Verification' : 'Grant Verified Badge'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(selectedInfluencer.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                      selectedInfluencer.status === 'ACTIVE'
                        ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                    }`}
                  >
                    {selectedInfluencer.status === 'ACTIVE' ? 'Suspend Account' : 'Reactivate Account'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedInfluencer(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                >
                  Close Profile
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
