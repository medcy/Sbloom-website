'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { useRouter } from '@inf/next-shims/navigation';
import {
  Search,
  Bell,
  ChevronDown,
  Building2,
  Settings,
  HelpCircle,
  LogOut,
  ExternalLink,
  Menu,
  Home,
} from 'lucide-react';
import { demoStore } from '@inf/data/demoStore';

export interface ClientHeaderProps {
  onToggleSidebar?: () => void;
}

export const ClientHeader: React.FC<ClientHeaderProps> = ({ onToggleSidebar }) => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const client = demoStore.getClientProfile();
  const unreadCount = demoStore.getClientNotifications().filter((n) => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/client/creators?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="h-16 bg-white/95 backdrop-blur-xs border-b border-slate-100 px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-30">
      {/* Left: Mobile Drawer Button & Search Field */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 max-w-md">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80 transition"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <form onSubmit={handleSearchSubmit} className="flex-1 relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search creators, proposals, campaigns..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50/70 hover:bg-slate-50 focus:bg-white text-xs text-slate-800 placeholder-slate-400 border border-slate-200/80 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all"
          />
        </form>
      </div>

      {/* Right User Actions */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* Notification Bell */}
        <Link
          href="/client/notifications"
          suppressHydrationWarning
          className="relative p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100/70 transition"
          title="Client Notifications"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-purple-600 ring-2 ring-white" />
          )}
        </Link>

        {/* Divider */}
        <div className="h-5 w-px bg-slate-200" />

        {/* Client Account Avatar & Dropdown */}
        <div className="relative" ref={dropdownRef} suppressHydrationWarning>
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-50 transition text-left"
          >
            <div className="h-8 w-8 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-xs shadow-2xs">
              {(client.brandName || client.companyName || 'BZ').slice(0, 2).toUpperCase()}
            </div>
            <div className="hidden sm:block leading-tight pr-1">
              <div className="text-xs font-bold text-slate-900">{client.brandName || 'Business Profile'}</div>
              <div className="text-[10px] text-purple-600 font-medium">Business</div>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden sm:block" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-100 text-xs">
              <div className="px-4 py-2 border-b border-slate-100">
                <div className="font-bold text-slate-900">{client.companyName || 'Business Not Set'}</div>
                <div className="text-[11px] text-slate-400 truncate">{client.contactEmail || 'No email configured'}</div>
              </div>

              <div className="py-1">
                <Link
                  href="/client/profile"
                  prefetch={true}
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition"
                >
                  <Building2 className="h-4 w-4 text-slate-400" />
                  <span>Business Profile &amp; Guidelines</span>
                </Link>
                <Link
                  href="/client/settings"
                  prefetch={true}
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition"
                >
                  <Settings className="h-4 w-4 text-slate-400" />
                  <span>Organization &amp; Billing</span>
                </Link>
                <Link
                  href="/client/support"
                  prefetch={true}
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition"
                >
                  <HelpCircle className="h-4 w-4 text-slate-400" />
                  <span>Support &amp; Dispute Desk</span>
                </Link>
              </div>

              <div className="border-t border-slate-100 py-1">
                <Link
                  href="/"
                  prefetch={true}
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-2 text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition"
                >
                  <div className="flex items-center gap-2">
                    <Home className="h-4 w-4 text-purple-600" />
                    <span>Visit Public Home</span>
                  </div>
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    setDropdownOpen(false);
                    try {
                      await fetch('/api/auth/session', { method: 'DELETE' });
                    } catch {}
                    window.location.assign('/auth/login?role=client');
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 transition text-left"
                >
                  <LogOut className="h-4 w-4 text-red-400" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

