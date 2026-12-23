'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { usePathname } from '@inf/next-shims/navigation';
import {
  LayoutDashboard,
  Compass,
  FileText,
  Handshake,
  DollarSign,
  TrendingUp,
  Building2,
  Bell,
  Settings,
  HelpCircle,
  Menu,
  X,
  Sparkles,
  PlusCircle,
  Users,
  CheckSquare,
  Home,
  ExternalLink,
  LogOut,
} from 'lucide-react';
import { cn } from '@inf/lib/utils';
import { demoStore } from '@inf/data/demoStore';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  matchHrefs?: string[];
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export interface ClientSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const ClientSidebar: React.FC<ClientSidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const [internalOpen, setInternalOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  const isMobileOpen = isOpen !== undefined ? isOpen : internalOpen;
  const handleClose = onClose || (() => setInternalOpen(false));

  const client = demoStore.getClientProfile();

  useEffect(() => {
    setIsMounted(true);
    const updateUnread = () => {
      const count = demoStore.getClientNotifications().filter((n) => !n.isRead).length;
      setUnreadCount(count);
    };
    updateUnread();
    window.addEventListener('influencer-store-update', updateUnread);
    return () => window.removeEventListener('influencer-store-update', updateUnread);
  }, []);

  const sections: NavSection[] = [
    {
      title: 'MAIN',
      items: [
        { label: 'Dashboard', href: '/client/dashboard', icon: LayoutDashboard },
        {
          label: 'Discover Influencers',
          href: '/client/creators',
          matchHrefs: ['/client/creators', '/client/discovery'],
          icon: Compass,
        },
        { label: 'Campaigns', href: '/client/campaigns', icon: FileText },
        { label: 'Post New Campaign', href: '/client/campaigns/new', icon: PlusCircle },
      ],
    },
    {
      title: 'COLLABORATION',
      items: [
        { label: 'Proposals Received', href: '/client/proposals', icon: Users },
        { label: 'Collaborations', href: '/client/collaborations', icon: Handshake },
        { label: 'Deliverable Reviews', href: '/client/deliverables', icon: CheckSquare },
        { label: 'Performance & ROI', href: '/client/performance', icon: TrendingUp },
        { label: 'Payments & Invoices', href: '/client/payments', icon: DollarSign },
      ],
    },
    {
      title: 'BUSINESS ACCOUNT',
      items: [
        { label: 'Business Profile', href: '/client/profile', icon: Building2 },
        {
          label: 'Notifications',
          href: '/client/notifications',
          icon: Bell,
          badge: isMounted && unreadCount > 0 ? `${unreadCount}` : undefined,
        },
        { label: 'Settings', href: '/client/settings', icon: Settings },
        { label: 'Support & Disputes', href: '/client/support', icon: HelpCircle },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80 select-none">
      {/* Brand Header (Consistent h-20 with Influencer Portal) */}
      <div className="h-20 px-6 flex items-center border-b border-slate-100">
        <Link href="/" prefetch={true} title="Go to Platform Home" className="flex items-center gap-3.5 group">
          <div className="h-10 w-10 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shadow-xs transition-transform group-hover:scale-105">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="font-extrabold text-base text-slate-900 tracking-tight leading-tight group-hover:text-[#7C3AED] transition-colors">
              Influencer Hub
            </div>
            <div className="text-xs font-medium text-[#7C3AED]">
              Business Portal
            </div>
          </div>
        </Link>
      </div>

      {/* Nav List with increased spacing */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {sections.map((sec, sIdx) => (
          <div key={sIdx} className="space-y-1">
            <div className="px-3.5 pb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              {sec.title}
            </div>
            {sec.items.map((item) => {
              const Icon = item.icon;
              const matches = item.matchHrefs || [item.href];
              const isActive =
                item.href === '/client/dashboard'
                  ? pathname === '/client/dashboard'
                  : matches.some(
                      (m) =>
                        pathname === m ||
                        (pathname.startsWith(`${m}/`) && m !== '/client/campaigns/new')
                    );

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  onClick={handleClose}
                  className={cn(
                    'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all group',
                    isActive
                      ? 'bg-purple-50 text-[#7C3AED] font-semibold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        'h-4.5 w-4.5 shrink-0 transition-colors',
                        isActive
                          ? 'text-[#7C3AED]'
                          : 'text-slate-400 group-hover:text-slate-600'
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={cn(
                        'text-xs font-bold px-2 py-0.5 rounded-full',
                        isActive
                          ? 'bg-purple-200/70 text-purple-900'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer & Direct Home Navigation */}
      <div className="p-4 border-t border-slate-100 space-y-2">
        {/* Visit Public Home */}
        <Link
          href="/"
          prefetch={true}
          onClick={handleClose}
          className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#7C3AED] hover:bg-purple-50 transition-all group border border-slate-200/80 hover:border-purple-200"
          title="Visit Public Homepage"
        >
          <div className="flex items-center gap-2.5">
            <Home className="h-4 w-4 text-slate-500 group-hover:text-[#7C3AED] transition-colors" />
            <span>Visit Public Home</span>
          </div>
          <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#7C3AED] transition-colors opacity-70 group-hover:opacity-100" />
        </Link>

        {/* Logout */}
        <button
          type="button"
          onClick={async () => {
            handleClose();
            try {
              await fetch('/api/auth/session', { method: 'DELETE' });
            } catch {}
            window.location.assign('/auth/login?role=client');
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all group text-left"
          title="Sign Out of Client Portal"
        >
          <LogOut className="h-4 w-4 text-slate-400 group-hover:text-red-500 transition-colors" />
          <span>Sign Out</span>
        </button>

        {/* Client Profile Info */}
        <div className="text-xs text-slate-400 flex items-center justify-between px-2 pt-1.5 border-t border-slate-100">
          <span className="truncate max-w-[130px] font-medium text-slate-600">
            {client.brandName || 'Business Account'}
          </span>
          <span className="text-[10px] bg-purple-50 text-[#7C3AED] px-2 py-0.5 rounded-md font-semibold border border-purple-200/50">
            Business
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Header */}
      {isOpen === undefined && (
        <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <Link href="/" prefetch={true} title="Influencer Hub - Public Homepage" className="flex items-center gap-2.5 group cursor-pointer">
            <div className="h-9 w-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center font-bold transition-transform group-hover:scale-105">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-sm text-slate-900 block leading-tight group-hover:text-[#7C3AED] transition-colors">
                Influencer Hub
              </span>
              <span className="text-[10px] text-[#7C3AED] font-medium">Business Portal</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setInternalOpen(!internalOpen)}
            aria-label="Toggle navigation"
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
          >
            {internalOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      )}

      {/* Mobile Drawer (288px Width: w-72) */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          onClick={handleClose}
        >
          <div
            className="w-72 h-full bg-white shadow-2xl animate-in slide-in-from-left duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop Persistent Sidebar (288px Width: w-72) */}
      <aside className="hidden lg:block w-72 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>
    </>
  );
};
