'use client';

import React, { useState } from 'react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { demoStore } from '@inf/data/demoStore';
import type { InfluencerProfile, SocialAccount, PortfolioItem } from '@inf/types';
import {
  User,
  Sparkles,
  MapPin,
  Globe,
  Plus,
  Trash2,
  Check,
  Save,
  ExternalLink,
  ShieldCheck,
  Tag,
  DollarSign,
  Video,
  Share2,
} from 'lucide-react';

const ALL_NICHES = [
  'Technology',
  'Productivity',
  'Fintech',
  'Lifestyle',
  'Health & Wellness',
  'E-Commerce & D2C',
  'Education & EdTech',
  'Developer Tools',
];

const ALL_LANGUAGES = ['English', 'Hindi', 'Marathi', 'Tamil', 'Kannada', 'Bengali'];

export default function ProfilePage() {
  const [profile, setProfile] = useState<InfluencerProfile>(demoStore.getProfile());
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Form states matching InfluencerProfile
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [bio, setBio] = useState(profile.bio);
  const [city, setCity] = useState(profile.city);
  const [country, setCountry] = useState(profile.country);
  const [selectedNiches, setSelectedNiches] = useState<string[]>(profile.niches);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(profile.languages);
  const [feeMin, setFeeMin] = useState(profile.indicativeFeeMin || 0);
  const [feeMax, setFeeMax] = useState(profile.indicativeFeeMax || 0);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(profile.portfolioItems || []);
  const [socials] = useState<SocialAccount[]>(profile.socialAccounts || []);
  const [availability, setAvailability] = useState<'available' | 'limited' | 'busy'>('available');

  // New portfolio item
  const [newTitle, setNewTitle] = useState('');
  const [newNiche, setNewNiche] = useState('Technology');
  const [newUrl, setNewUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newFormat, setNewFormat] = useState<'reel_short' | 'long_video'>('long_video');

  const toggleNiche = (niche: string) => {
    setSelectedNiches((prev) =>
      prev.includes(niche) ? prev.filter((n) => n !== niche) : [...prev, niche]
    );
  };

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) return;

    const newItem: PortfolioItem = {
      id: `port-${Date.now()}`,
      title: newTitle.trim(),
      url: newUrl.trim(),
      format: newFormat,
      niche: newNiche,
      description: newDesc.trim() || 'Featured collaboration content delivery',
    };

    setPortfolio([newItem, ...portfolio]);
    setNewTitle('');
    setNewUrl('');
    setNewDesc('');
  };

  const handleRemovePortfolio = (id: string) => {
    setPortfolio(portfolio.filter((item) => item.id !== id));
  };

  const handleSaveProfile = () => {
    const updated: InfluencerProfile = {
      ...profile,
      displayName,
      bio,
      city,
      country,
      niches: selectedNiches,
      languages: selectedLanguages,
      indicativeFeeMin: Number(feeMin),
      indicativeFeeMax: Number(feeMax),
      portfolioItems: portfolio,
      socialAccounts: socials,
      updatedAt: new Date().toISOString(),
    };

    demoStore.updateProfile(updated);
    setProfile(updated);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  return (
    <InfluencerLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                <Sparkles className="h-3.5 w-3.5" /> Creator Profile
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Profile &amp; Availability
            </h1>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl">
              Manage your creator biography, niche categories, verified social handles, indicative rate cards, and booking availability.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {savedFeedback && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl animate-fade-in">
                <Check className="h-4 w-4" /> Changes Saved!
              </span>
            )}
            <button
              onClick={handleSaveProfile}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 shadow-xs transition"
            >
              <Save className="h-4 w-4" /> Save Profile
            </button>
          </div>
        </div>

        {/* Profile Strength & Verification Status Banner */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xl font-black border-2 border-white shadow-xs">
                {(profile.displayName || 'IN').slice(0, 2).toUpperCase()}
              </div>
              <span className="absolute bottom-0 right-0 p-1 bg-emerald-500 rounded-full border-2 border-white text-white">
                <ShieldCheck className="h-3 w-3" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">{profile.displayName || 'Influencer Profile'}</h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Primary Track: <strong className="text-slate-700 capitalize">{profile.category}</strong> • ID: <code className="font-mono text-purple-600">{profile.id}</code>
              </p>
            </div>
          </div>

          {/* Profile Strength Meter */}
          <div className="w-full md:w-72 bg-slate-50/70 p-3.5 rounded-xl border border-slate-200/80">
            <div className="flex justify-between items-center text-xs font-bold mb-1.5">
              <span className="text-slate-700">Marketplace Readiness</span>
              <span className="text-purple-700">85% Complete</span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full"
                style={{ width: '85%' }}
              />
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5">
              Complete your bio, niches, social channels, and rates to improve campaign matching.
            </p>
          </div>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form Fields */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <User className="h-4 w-4 text-purple-600" /> Basic Information
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Display Name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Example: Your Display Name"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Influencer Bio / Pitch</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none resize-none leading-relaxed transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Country</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Niches & Specializations */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Tag className="h-4 w-4 text-purple-600" /> Niches &amp; Content Categories
              </h3>
              <p className="text-xs text-slate-500">
                Select topics you consistently produce content around. Campaigns will match based on these tags.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {ALL_NICHES.map((niche) => {
                  const isSelected = selectedNiches.includes(niche);
                  return (
                    <button
                      key={niche}
                      type="button"
                      onClick={() => toggleNiche(niche)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${isSelected
                          ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {niche}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Languages */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Globe className="h-4 w-4 text-purple-600" /> Delivery Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {ALL_LANGUAGES.map((lang) => {
                  const isSelected = selectedLanguages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${isSelected
                          ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Portfolio Showcase */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                    Portfolio & Past Brand Collaborations
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Showcase previous sponsored content pieces for prospective clients.
                  </p>
                </div>
              </div>

              {/* Existing items */}
              <div className="space-y-3">
                {portfolio.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <strong className="text-slate-900 text-xs">{item.title}</strong>
                        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[10px] font-bold">
                          {item.niche}
                        </span>
                        <span className="px-2 py-0.5 bg-slate-200 text-slate-700 rounded text-[10px] font-mono">
                          {item.format}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-xs text-slate-600">{item.description}</p>
                      )}
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-indigo-600 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" /> {item.url}
                      </a>
                    </div>
                    <button
                      onClick={() => handleRemovePortfolio(item.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add new portfolio item box */}
              <form onSubmit={handleAddPortfolio} className="p-4 rounded-xl border-2 border-dashed border-slate-200 bg-white space-y-3">
                <span className="text-xs font-bold text-slate-800 block">Add New Showcase Collaboration</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Content Title (e.g. 5 FinTech Tools for Freelancers)"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                    required
                  />
                  <select
                    value={newNiche}
                    onChange={(e) => setNewNiche(e.target.value)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  >
                    {ALL_NICHES.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <input
                  type="url"
                  placeholder="Public Link (YouTube URL, Instagram Reel, Drive)"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-mono"
                  required
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Key highlight or campaign deliverable context"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                  <select
                    value={newFormat}
                    onChange={(e) => setNewFormat(e.target.value as any)}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  >
                    <option value="long_video">Long Video (YouTube)</option>
                    <option value="reel_short">Reel / Short (Vertical)</option>
                    <option value="post_carousel">Post / Carousel</option>
                    <option value="story">Story Highlight</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="h-3.5 w-3.5" /> Add to Portfolio
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Availability, Rates & Social Reach */}
          <div className="space-y-6">
            {/* Availability & Booking Status Box (Conceptual Entity: influencer_availability) */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-purple-600" /> Booking Availability
                </h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${availability === 'available'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : availability === 'limited'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                  {availability === 'available' ? 'Open for Campaigns' : availability === 'limited' ? 'Limited Slots' : 'Unavailable'}
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Control your current availability seen by prospective brands when reviewing proposals.
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setAvailability('available')}
                  className={`p-2 rounded-xl text-xs font-bold border text-center transition ${availability === 'available'
                      ? 'bg-purple-50 text-purple-700 border-purple-200 shadow-2xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                >
                  Available
                </button>
                <button
                  type="button"
                  onClick={() => setAvailability('limited')}
                  className={`p-2 rounded-xl text-xs font-bold border text-center transition ${availability === 'limited'
                      ? 'bg-purple-50 text-purple-700 border-purple-200 shadow-2xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                >
                  Limited
                </button>
                <button
                  type="button"
                  onClick={() => setAvailability('busy')}
                  className={`p-2 rounded-xl text-xs font-bold border text-center transition ${availability === 'busy'
                      ? 'bg-purple-50 text-purple-700 border-purple-200 shadow-2xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                >
                  Busy
                </button>
              </div>
            </div>

            {/* Indicative Rates Box */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-emerald-600" /> Indicative Fixed Rates
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Provide client businesses with an estimated budget guidance. Final fees are customized per campaign proposal.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Minimum Project Floor (INR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-xs font-bold text-slate-500">₹</span>
                    <input
                      type="number"
                      value={feeMin}
                      onChange={(e) => setFeeMin(Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-1.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Typical Collaboration Fee (INR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-xs font-bold text-slate-500">₹</span>
                    <input
                      type="number"
                      value={feeMax}
                      onChange={(e) => setFeeMax(Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-1.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition"
                    />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-600">
                <strong>Platform Policy:</strong> Proposals below your floor price require explicit confirmation during application.
              </div>
            </div>

            {/* Connected Social Accounts */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                Verified Social Channels
              </h3>
              <div className="space-y-3">
                {socials.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-200 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-100 text-slate-700">
                        {s.platform === 'youtube' ? (
                          <Video className="h-4 w-4 text-red-600" />
                        ) : (
                          <Share2 className="h-4 w-4 text-purple-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-xs">{s.handle}</div>
                        <div className="text-[11px] text-slate-500">
                          {(s.followersCount || 0).toLocaleString()} Followers
                        </div>
                      </div>
                    </div>
                    {s.isVerified && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Connected
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </InfluencerLayout>
  );
}
