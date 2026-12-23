'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import { Sparkles, Home, ShieldAlert } from 'lucide-react';
import { Container } from '@inf/components/ui/Container';
import { Badge } from '@inf/components/ui/Badge';
import { usePathname } from '@inf/next-shims/navigation';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isWorkspace =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/campaigns') ||
    pathname.startsWith('/applications') ||
    pathname.startsWith('/collaborations') ||
    pathname.startsWith('/deliverables') ||
    pathname.startsWith('/earnings') ||
    pathname.startsWith('/performance') ||
    pathname.startsWith('/profile') ||
    pathname.startsWith('/notifications') ||
    pathname.startsWith('/settings') ||
    pathname.startsWith('/support') ||
    pathname.startsWith('/client') ||
    pathname.startsWith('/admin');

  if (isWorkspace) return null;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm'
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-200/50 shadow-2xs'
      }`}
    >
      <Container>
        <div className="flex h-14 sm:h-16 items-center justify-between gap-2">
          {/* Logo & Platform Tag */}
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 font-bold text-slate-900 tracking-tight group min-w-0">
              <div className="h-8 w-8 rounded-lg bg-blue-600 p-1.5 text-white shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-blue-700 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight truncate group-hover:text-blue-600 transition-colors duration-200">
                Influencer Hub
              </span>
            </Link>
            <Badge variant="blue" size="sm" className="hidden sm:inline-flex font-medium transition-transform hover:scale-105 shrink-0">
              Collaboration Platform
            </Badge>
          </div>

          {/* Top Navbar Actions (Strict: Home & Admin Login only; no Client/Influencer logins here) */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm shrink-0">
            <Link
              href="/"
              prefetch={true}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all duration-200 ${
                pathname === '/'
                  ? 'text-blue-600 bg-blue-50/80 font-semibold shadow-2xs'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100/70'
              }`}
            >
              <Home className="h-3.5 w-3.5 shrink-0" />
              <span>Home</span>
            </Link>

            <Link
              href="/auth/login?role=admin"
              prefetch={true}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs active:translate-y-0 active:scale-[0.98]"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-blue-400 shrink-0" />
              <span>Admin Login</span>
            </Link>
          </div>
        </div>
      </Container>
    </header>
  );
};

