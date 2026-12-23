'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Handshake,
  Building2,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Video,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@inf/components/ui/Card';
import { StatusBadge } from '@inf/components/ui/StatusBadge';
import { demoStore } from '@inf/data/demoStore';
import { formatCurrency, formatDate } from '@inf/lib/utils';
import type { Booking } from '@inf/types';

export default function CollaborationsListPage() {
  const [bookings, setBookings] = useState<Booking[]>(demoStore.getBookings());

  useEffect(() => {
    setBookings(demoStore.getBookings());
    const handleUpdate = () => setBookings(demoStore.getBookings());
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  return (
    <InfluencerLayout
      title="Collaborations"
      description="View your confirmed bookings, agreed fixed fees, and locked deliverable terms."
      actions={
        <Link
          href="/deliverables"
          prefetch={true}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
        >
          <span>Deliverables Center</span>
          <Video className="h-4 w-4" />
        </Link>
      }
    >
      <div className="space-y-6">
        {bookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center space-y-3">
            <Handshake className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-800">No Active Collaborations Yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Once a client accepts your proposal and both parties lock the agreement, your confirmed collaborations will appear here.
            </p>
            <Link
              href="/campaigns"
              prefetch={true}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
            >
              <span>Discover Open Campaigns</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : bookings.map((booking) => {
          const completedCount = booking.deliverables.filter((d) => d.status === 'approved' || d.status === 'completed').length;
          const totalDeliverables = booking.deliverables.length;
          const progressPercent = totalDeliverables > 0 ? Math.round((completedCount / totalDeliverables) * 100) : 0;

          return (
            <Card key={booking.id} className="rounded-2xl border-slate-100 hover:border-slate-200 transition-all shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <div className="p-5 sm:p-6 space-y-5">
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {booking.id}
                      </span>
                      <StatusBadge status={booking.status} />
                      <Badge variant="purple" size="sm">
                        Agreement Locked
                      </Badge>
                    </div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      {booking.campaignTitle}
                    </h2>
                    <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" />
                      <span>Client: <strong className="text-slate-800">{booking.clientName}</strong></span>
                      <span>•</span>
                      <span>Confirmed: {formatDate(booking.confirmedAt)}</span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Confirmed Fixed Fee
                    </span>
                    <span className="text-xl font-black text-purple-700 font-mono">
                      {formatCurrency(booking.confirmedFee, booking.currency)}
                    </span>
                    <span className="text-[11px] text-slate-500 block font-medium">
                      Direct Client Settlement
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-slate-700">Deliverables Progress</span>
                    <span className="font-semibold text-purple-700">
                      {completedCount} of {totalDeliverables} Completed ({progressPercent}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-600 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Deliverables summary cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                  {booking.deliverables.map((del, i) => (
                    <div
                      key={del.id}
                      className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2 text-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono text-[10px] font-bold text-slate-400">#{i + 1}</span>
                          <StatusBadge status={del.status} />
                        </div>
                        <div className="font-bold text-slate-900 line-clamp-2">{del.title}</div>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/60">
                        <span>Due: {del.dueDate}</span>
                        {del.revisionCount > 0 && (
                          <span className="text-rose-600 font-semibold">{del.revisionCount} Rev.</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                  <div className="text-xs text-slate-500 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>Agreement snapshot locked on {formatDate(booking.confirmedAt)}. Terms cannot be altered unilaterally.</span>
                  </div>
                  <Link
                    href={`/collaborations/${booking.id}`}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition shadow-xs"
                  >
                    <span>Open Collaboration Workspace</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </InfluencerLayout>
  );
}

