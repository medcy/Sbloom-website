'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Search,
  CheckCircle2,
  Send,
  ChevronDown,
  Sparkles,
  MapPin,
  Users as UsersIcon,
  ArrowUpRight,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Button } from '@inf/components/ui/Button';
import {
  InviteToCampaignModal,
  type InviteCreatorTarget,
} from '@inf/components/client/InviteToCampaignModal';
import { demoStore } from '@inf/data/demoStore';
import type { CreatorDiscoveryItem } from '@inf/types';

export default function ClientDiscoveryPage() {
  const [creators, setCreators] = useState<CreatorDiscoveryItem[]>(() =>
    demoStore.getDiscoveryCreators()
  );
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  // Invite Modal
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<InviteCreatorTarget | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get('search');
    if (initialSearch) {
      setSearch(initialSearch);
    }

    fetch('/api/client/creators', { credentials: 'same-origin' })
      .then(async (res) => {
        if (res.ok) {
          const json = await res.json().catch(() => ({}));
          if (json.success && Array.isArray(json.data)) {
            setCreators(json.data as CreatorDiscoveryItem[]);
            return;
          }
        }
        setCreators(demoStore.getDiscoveryCreators());
      })
      .catch(() => {
        setCreators(demoStore.getDiscoveryCreators());
      });
  }, []);

  // Filter Categories
  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'Fintech', label: 'Fintech' },
    { id: 'Technology', label: 'Technology' },
    { id: 'Productivity', label: 'Productivity' },
    { id: 'Marketing', label: 'Marketing' },
    { id: 'Lifestyle', label: 'Lifestyle' },
  ];

  // Filter Locations
  const locations = [
    { id: 'all', label: 'All Locations' },
    { id: 'Bengaluru', label: 'Bengaluru' },
    { id: 'Mumbai', label: 'Mumbai' },
    { id: 'Delhi', label: 'Delhi NCR' },
    { id: 'Remote', label: 'Remote / Global' },
  ];

  const filteredCreators = creators.filter((c) => {
    // Category filter
    if (categoryFilter !== 'all') {
      const matchCategory =
        c.category.toLowerCase().includes(categoryFilter.toLowerCase()) ||
        c.niches.some((n) => n.toLowerCase() === categoryFilter.toLowerCase());
      if (!matchCategory) return false;
    }

    // Location filter
    if (locationFilter !== 'all') {
      const matchLoc =
        c.city.toLowerCase().includes(locationFilter.toLowerCase()) ||
        c.country.toLowerCase().includes(locationFilter.toLowerCase());
      if (!matchLoc) return false;
    }

    // Search query
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        c.displayName.toLowerCase().includes(q) ||
        c.primaryHandle.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.niches.some((n) => n.toLowerCase().includes(q))
      );
    }

    return true;
  });

  const handleOpenInvite = (
    creator: CreatorDiscoveryItem
  ) => {
    setSelectedCreator({
      id: creator.id,
      displayName: creator.displayName,
      primaryHandle: creator.primaryHandle,
      indicativeFeeMin: creator.indicativeFeeMin,
      indicativeFeeMax: creator.indicativeFeeMax,
      currency: creator.currency,
    });
    setInviteModalOpen(true);
  };

  return (
    <ClientLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Discover Influencers
          </h1>
          <p className="text-sm text-slate-500">
            Find suitable influencers for your campaigns.
          </p>
        </div>

        {/* Compact Filters & Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3.5">
          {/* Dropdown Filters */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full md:w-auto">
            {/* Category Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <label htmlFor="cat-filter" className="text-xs font-semibold text-slate-600 shrink-0">
                Category:
              </label>
              <div className="relative w-full sm:w-44">
                <select
                  id="cat-filter"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full appearance-none bg-white text-slate-800 text-xs font-medium border border-slate-200 rounded-xl px-3.5 py-2 pr-9 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#7C3AED] transition-all cursor-pointer shadow-2xs"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="h-4 w-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Location Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
              <label htmlFor="loc-filter" className="text-xs font-semibold text-slate-600 shrink-0">
                Location:
              </label>
              <div className="relative w-full sm:w-40">
                <select
                  id="loc-filter"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full appearance-none bg-white text-slate-800 text-xs font-medium border border-slate-200 rounded-xl px-3.5 py-2 pr-9 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#7C3AED] transition-all cursor-pointer shadow-2xs"
                >
                  {locations.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="h-4 w-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by creator name or topic..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50/80 hover:bg-white focus:bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20 transition-all shadow-2xs"
            />
          </div>
        </div>

        {/* Creators Grid – Compact Clean Cards */}
        {filteredCreators.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <UsersIcon className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-900">No creators match your filters</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try resetting your category or location filters, or broaden your search keywords.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCreators.map((creator) => {
              const primaryNiche = creator.niches[0] || 'Creator';
              const initials = creator.displayName
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('');

              return (
                <div
                  key={creator.id}
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:border-purple-300 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                >
                  <Link
                    href={`/client/creators/${encodeURIComponent(creator.id)}`}
                    prefetch={true}
                    className="p-5 pb-3 space-y-3.5 block flex-1 focus:outline-none"
                  >
                    {/* Header: Avatar, Name, Handle, Niche Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-12 w-12 rounded-xl bg-purple-50 text-[#7C3AED] font-bold flex items-center justify-center text-sm shrink-0 border border-purple-100 group-hover:bg-purple-100 transition-colors">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-bold text-slate-900 truncate group-hover:text-[#7C3AED] transition-colors">
                              {creator.displayName}
                            </h3>
                            {creator.isVerified && (
                              <span title="Platform-Verified Creator" className="shrink-0">
                                <CheckCircle2 className="h-4 w-4 text-[#7C3AED]" />
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 font-medium truncate">
                            {creator.primaryHandle}
                          </div>
                        </div>
                      </div>

                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-700 shrink-0">
                        {primaryNiche}
                      </span>
                    </div>

                    {/* Compact Location & Followers Line */}
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        <span>{creator.city}, {creator.country}</span>
                      </div>
                      <div className="font-semibold text-slate-700">
                        {(creator.followersCountTotal / 1000).toFixed(0)}k followers
                      </div>
                    </div>

                    {/* Indicative Fixed Fee Range */}
                    <div className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium text-[11px]">Indicative Fee:</span>
                      <strong className="text-slate-800 font-mono text-xs">
                        ₹{(creator.indicativeFeeMin / 1000).toFixed(0)}k - ₹{(creator.indicativeFeeMax / 1000).toFixed(0)}k
                      </strong>
                    </div>

                    <div className="flex items-center justify-end text-[11px] font-semibold text-[#7C3AED] opacity-80 group-hover:opacity-100 transition-opacity">
                      <span>View Full Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5 ml-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>

                  {/* Primary Action Button */}
                  <div className="px-5 pb-5 pt-1">
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full justify-center"
                      onClick={() => handleOpenInvite(creator)}
                      leftIcon={<Send className="h-3.5 w-3.5" />}
                    >
                      Invite to Campaign
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Shared API-backed Campaign Invitation Modal */}
        <InviteToCampaignModal
          isOpen={inviteModalOpen}
          onClose={() => setInviteModalOpen(false)}
          creator={selectedCreator}
        />
      </div>
    </ClientLayout>
  );
}
