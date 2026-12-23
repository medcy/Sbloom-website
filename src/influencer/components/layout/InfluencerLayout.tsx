'use client';

import React, { useState } from 'react';
import { InfluencerSidebar } from './InfluencerSidebar';
import { InfluencerHeader } from './InfluencerHeader';
import '@inf/influencer.css';

interface InfluencerLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
}

export const InfluencerLayout: React.FC<InfluencerLayoutProps> = ({
  children,
  title,
  description,
  actions,
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="inf-app min-h-screen bg-[#fcfcfe] flex flex-col lg:flex-row text-slate-900">
      {/* Sidebar Navigation */}
      <InfluencerSidebar
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Horizontal Navigation Bar */}
        <InfluencerHeader onToggleSidebar={() => setMobileSidebarOpen((prev) => !prev)} />

        {/* Optional Page Sub-Header for non-dashboard pages */}
        {(title || actions) && (
          <div className="bg-white border-b border-slate-100 py-3.5 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-7xl mx-auto">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                    {title}
                  </h1>
                </div>
                {description && (
                  <p className="text-xs text-slate-500 max-w-3xl leading-relaxed">
                    {description}
                  </p>
                )}
              </div>
              {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
            </div>
          </div>
        )}

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto space-y-5 sm:space-y-7">{children}</div>
        </main>
      </div>
    </div>
  );
};

