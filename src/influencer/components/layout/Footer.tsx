'use client';

import React from 'react';
import Link from '@inf/next-shims/link';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { Container } from '@inf/components/ui/Container';
import { PRODUCT_INFO } from '@inf/lib/constants';
import { usePathname } from '@inf/next-shims/navigation';

export const Footer: React.FC = () => {
  const pathname = usePathname();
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
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-10 pb-8 text-xs">
      <Container>
        {/* Main 4 Column Link Grid + Brand Info */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 pb-8 border-b border-slate-800/80">
          {/* Brand Info Column */}
          <div className="col-span-2 space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-white tracking-tight">
              <div className="h-7 w-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-2xs">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <span className="text-sm font-bold text-white">Influencer Hub</span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Two-sided influencer collaboration platform connecting businesses with influencers on structured fixed-fee agreements.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
              <span>Agreement-Based Collaboration • Fixed-Fee Terms</span>
            </div>
          </div>

          {/* Group 1: Influencer Portal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Influencer</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/auth/login?role=influencer" className="hover:text-white transition">
                  Influencer Sign In
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="hover:text-white transition">
                  Discover Campaigns
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition">
                  Influencer Workspace
                </Link>
              </li>
              <li>
                <Link href="/earnings" className="hover:text-white transition">
                  Milestone Earnings
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white transition">
                  Media Kit &amp; Rates
                </Link>
              </li>
            </ul>
          </div>

          {/* Group 2: Business Portal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Business</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/auth/login?role=client" className="hover:text-white transition">
                  Business Sign In
                </Link>
              </li>
              <li>
                <Link href="/client/dashboard" className="hover:text-white transition">
                  Business Dashboard
                </Link>
              </li>
              <li>
                <Link href="/client/campaigns/new" className="hover:text-white transition">
                  Post a Campaign
                </Link>
              </li>
              <li>
                <Link href="/client/discovery" className="hover:text-white transition">
                  Discover Influencers
                </Link>
              </li>
              <li>
                <Link href="/client/payments" className="hover:text-white transition">
                  Invoices &amp; Billing
                </Link>
              </li>
            </ul>
          </div>

          {/* Group 3: Platform & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Legal &amp; Trust</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/support" className="hover:text-white transition">
                  Fixed-Fee Policy
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition">
                  Revision Limits
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition">
                  Privacy &amp; PII Safety
                </Link>
              </li>
              <li>
                <Link href="/client/support" className="hover:text-white transition">
                  Dispute Resolution
                </Link>
              </li>
              <li>
                <Link href="/auth/login?role=admin" className="text-blue-400 hover:text-white font-semibold transition">
                  Platform Admin Access &rarr;
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition">
                  Helpdesk &amp; FAQs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            © 2026 {PRODUCT_INFO.name}. All rights reserved. Strictly fixed-fee collaborations.
          </div>
          <div className="flex items-center gap-4">
            <span>Zero Pay-Per-Lead Only</span>
            <span>•</span>
            <span>Genuine Business Campaigns</span>
            <span>•</span>
            <span>Two-Sided Platform Architecture</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};
