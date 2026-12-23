'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import {
  Compass,
  Search,
  Filter,
  Bookmark,
  Calendar,
  DollarSign,
  ArrowRight,
  Clock,
  Building2,
  Video,
  ChevronDown,
} from 'lucide-react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { demoStore } from '@inf/data/demoStore';
import { formatCurrency } from '@inf/lib/utils';

function CampaignBookmarkButton({ campaignId }: { campaignId: string }) {
  const [mounted, setMounted] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  React.useEffect(() => {
    setMounted(true);
    const sync = () => {
      setIsSaved(demoStore.getSavedCampaignIds().includes(campaignId));
    };
    sync();
    window.addEventListener('influencer-store-update', sync);
    return () => window.removeEventListener('influencer-store-update', sync);
  }, [campaignId]);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    demoStore.toggleSaveCampaign(campaignId);
    setIsSaved(demoStore.getSavedCampaignIds().includes(campaignId));
  };

  const active = mounted && isSaved;

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={active ? 'Remove from saved' : 'Save campaign'}
      className={`p-1.5 rounded-lg border transition-colors ${
        active
          ? 'bg-purple-50 border-purple-200 text-purple-700'
          : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
      }`}
    >
      <Bookmark className="h-3.5 w-3.5 fill-current" />
    </button>
  );
}

export default function CampaignDiscoveryPage() {
  const [search, setSearch] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('ALL');

  const campaigns = demoStore.getCampaigns();

  const industryOptions = [
    { id: 'ALL', label: 'All Industries' },
    { id: 'Fintech', label: 'Fintech' },
    { id: 'Sustainable Living', label: 'Sustainable Living' },
    { id: 'Health, Wellness', label: 'Health, Wellness' },
    { id: 'Food', label: 'Food' },
    { id: 'Developer Tools', label: 'Developer Tools' },
  ];

  const filteredCampaigns = campaigns.filter((camp) => {
    const matchesSearch =
      camp.title.toLowerCase().includes(search.toLowerCase()) ||
      camp.clientName.toLowerCase().includes(search.toLowerCase()) ||
      camp.description.toLowerCase().includes(search.toLowerCase()) ||
      camp.industry.toLowerCase().includes(search.toLowerCase());

    const matchesIndustry =
      selectedIndustry === 'ALL' ||
      camp.industry.toLowerCase().includes(selectedIndustry.toLowerCase().split(',')[0].trim());

    return matchesSearch && matchesIndustry;
  });

  return (
    <InfluencerLayout
      title="Campaign Discovery"
      description="Explore verified client campaigns open for fixed-fee creator proposals."
    >
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Compact Search and Filter Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-3.5">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative flex-1 w-full">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by campaign title, client, or format..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-[#7C3AED] focus:ring-2 focus:ring-purple-500/20 outline-none transition"
              />
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium shrink-0">
              Showing <strong className="text-slate-900">{filteredCampaigns.length}</strong> campaigns
            </div>
          </div>

          {/* Industry Filter Dropdown */}
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <label
              htmlFor="industry-select"
              className="text-xs sm:text-sm font-semibold text-slate-700 flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Filter className="h-4 w-4 text-[#7C3AED]" />
              <span>Industry</span>
            </label>
            <div className="relative w-full sm:w-72">
              <select
                id="industry-select"
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="w-full appearance-none bg-white text-slate-800 text-xs sm:text-sm font-medium border border-slate-200 rounded-xl px-3.5 py-2.5 pr-9 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-[#7C3AED] transition-all cursor-pointer shadow-2xs"
              >
                {industryOptions.map((opt) => (
                  <option key={opt.id} value={opt.id} className="text-slate-800 py-1.5 font-medium">
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Campaign Cards Grid */}
        {filteredCampaigns.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center space-y-3">
            <Compass className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-800">No campaigns match your filters</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Try adjusting your search query or reset your industry filter.
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearch('');
                setSelectedIndustry('ALL');
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCampaigns.map((camp) => {
              const deliverableSummary = camp.deliverableRequirements
                .map((d) => `${d.quantity}x ${d.format.replace('_', ' ')}`)
                .join(', ');

              return (
                <div
                  key={camp.id}
                  className="bg-white rounded-2xl border border-slate-100 p-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:border-purple-200 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Industry & Bookmark */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                        {camp.industry.split('&')[0].trim()}
                      </span>
                      <CampaignBookmarkButton campaignId={camp.id} />
                    </div>

                    {/* Campaign Title & Client */}
                    <h3 className="text-base font-bold text-slate-900 line-clamp-1 mb-0.5">
                      {camp.title}
                    </h3>
                    <div className="text-xs text-slate-500 mb-3">
                      Client: <strong className="text-slate-700">{camp.clientName}</strong>
                    </div>

                    {/* Deliverables summary tag */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100 mb-4">
                      <Video className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                      <span className="truncate">{deliverableSummary}</span>
                    </div>
                  </div>

                  {/* Footer Meta & Action Button */}
                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Fixed Budget</span>
                      <span className="text-base font-bold text-slate-900">
                        {formatCurrency(camp.fixedBudget, camp.currency)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>Deadline</span>
                      <span className="font-semibold text-slate-700">{camp.applicationDeadline}</span>
                    </div>

                    <Link
                      href={`/campaigns/${camp.id}`}
                      prefetch={true}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs mt-1"
                    >
                      <span>View Details &amp; Apply</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </InfluencerLayout>
  );
}
