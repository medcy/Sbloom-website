'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import { usePathname } from '@inf/next-shims/navigation';
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  Handshake,
  CheckSquare,
  Activity,
  Home,
  LogOut,
  ShieldAlert,
  Sparkles,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@inf/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  isExternalHome?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const [internalOpen, setInternalOpen] = useState(false);

  const isMobileOpen = isOpen !== undefined ? isOpen : internalOpen;
  const handleClose = onClose || (() => setInternalOpen(false));

  const sections: NavSection[] = [
    {
      title: 'PLATFORM MANAGEMENT',
      items: [
        { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Businesses', href: '/admin/clients', icon: Building2 },
        { label: 'Influencers', href: '/admin/influencers', icon: Users },
        { label: 'Campaigns', href: '/admin/campaigns', icon: FileText },
      ],
    },
    {
      title: 'TRANSACTIONS & OVERSIGHT',
      items: [
        { label: 'Collaborations', href: '/admin/collaborations', icon: Handshake },
        { label: 'Deliverable Oversight', href: '/admin/deliverables', icon: CheckSquare },
        { label: 'Activity & Audit Logs', href: '/admin/activity', icon: Activity },
      ],
    },
    {
      title: 'ACCOUNT & SESSION',
      items: [
        { label: 'Visit Public Home', href: '/', icon: Home, isExternalHome: true },
        { label: 'Sign Out (Admin)', href: '/auth/login?role=admin', icon: LogOut },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300 border-r border-slate-800 select-none">
      {/* Brand Header */}
      <div className="h-20 px-6 flex items-center border-b border-slate-800">
        <Link href="/" prefetch={true} title="Go to Platform Home" className="flex items-center gap-3.5 group">
          <div className="h-10 w-10 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shadow-xs transition-transform group-hover:scale-105">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <div className="font-extrabold text-base text-white tracking-tight leading-tight group-hover:text-purple-300 transition-colors">
              Influencer Hub
            </div>
            <div className="text-xs font-semibold text-purple-400">
              Admin &bull; Platform Owner
            </div>
          </div>
        </Link>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {sections.map((sec, sIdx) => (
          <div key={sIdx} className="space-y-1">
            <div className="px-3.5 pb-2 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              {sec.title}
            </div>
            {sec.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin/dashboard'
                  ? pathname === '/admin/dashboard' || pathname === '/admin'
                  : pathname === item.href || (pathname.startsWith(`${item.href}/`) && item.href !== '/');

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  onClick={handleClose}
                  className={cn(
                    'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all group',
                    isActive
                      ? 'bg-purple-600 text-white font-semibold shadow-xs'
                      : item.isExternalHome
                      ? 'text-purple-300 hover:text-white hover:bg-slate-800 font-medium'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        'h-4.5 w-4.5 shrink-0 transition-colors',
                        isActive
                          ? 'text-white'
                          : item.isExternalHome
                          ? 'text-purple-400'
                          : 'text-slate-500 group-hover:text-slate-300'
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={cn(
                        'text-xs font-bold px-2 py-0.5 rounded-full',
                        isActive
                          ? 'bg-purple-800 text-white'
                          : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}

                  {item.isExternalHome && (
                    <ExternalLink className="h-3.5 w-3.5 text-purple-400 opacity-70 group-hover:opacity-100" />
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Admin Status Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60">
        <div className="text-xs text-slate-400 flex items-center justify-between px-2">
          <span className="font-medium text-slate-300">Platform Admin</span>
          <span className="text-[10px] bg-purple-900/60 text-purple-300 px-2 py-0.5 rounded-md font-semibold border border-purple-700/50">
            SECURE ACCESS
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Header */}
      {isOpen === undefined && (
        <div className="lg:hidden sticky top-0 z-40 bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between text-white">
          <Link href="/" prefetch={true} title="Influencer Hub - Public Homepage" className="flex items-center gap-2.5 group cursor-pointer">
            <div className="h-9 w-9 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold transition-transform group-hover:scale-105">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-sm block leading-tight group-hover:text-purple-300 transition-colors">Influencer Hub</span>
              <span className="text-[10px] text-purple-400 font-medium">Platform Admin</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setInternalOpen(!internalOpen)}
            aria-label="Toggle navigation"
            className="p-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 transition"
          >
            {internalOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      )}

      {/* Mobile Drawer (288px Width: w-72) */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs transition-opacity"
          onClick={handleClose}
        >
          <div
            className="w-72 h-full bg-slate-900 shadow-2xl animate-in slide-in-from-left duration-200"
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

