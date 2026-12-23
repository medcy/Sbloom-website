'use client';

import React from 'react';
import Link from '@inf/next-shims/link';
import { useRouter } from '@inf/next-shims/navigation';
import {
  ShieldCheck,
  Home,
  LogOut,
  Menu,
  Sparkles,
} from 'lucide-react';

export interface AdminHeaderProps {
  onToggleSidebar?: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ onToggleSidebar }) => {
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
    } catch {}
    router.push('/auth/login?role=admin');
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200/80 px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-30">
      {/* Left: Mobile Toggle & Context */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80 transition shrink-0"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-purple-50 text-[#7C3AED] border border-purple-200 truncate">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">Admin Panel</span>
            <span className="hidden sm:inline">Platform Control Center</span>
          </span>
          <span className="hidden md:inline text-xs text-slate-400 truncate">
            Full Visibility Across All Businesses &amp; Influencers
          </span>
        </div>
      </div>

      {/* Right User Actions & Direct Home Navigation */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {/* Explicit Public Home Button */}
        <Link
          href="/"
          prefetch={true}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50 text-slate-700 hover:text-[#7C3AED] text-xs font-semibold transition"
          title="Return to Main Public Landing Page"
        >
          <Home className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Public Home</span>
        </Link>

        {/* Admin Badge & Avatar */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
          <div className="h-8 w-8 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-xs shadow-2xs">
            AD
          </div>
          <div className="hidden sm:block leading-tight pr-1">
            <div className="text-xs font-bold text-slate-900">Platform Admin</div>
            <div className="text-[10px] text-purple-600 font-medium">Owner Access</div>
          </div>
        </div>

        {/* Sign Out Button */}
        <button
          type="button"
          onClick={handleSignOut}
          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
          title="Sign Out of Admin"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
};

