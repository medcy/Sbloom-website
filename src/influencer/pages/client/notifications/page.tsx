'use client';

import React, { useState, useEffect } from 'react';
import Link from '@inf/next-shims/link';
import {
  Bell,
  CheckCircle2,
  Users,
  Video,
  DollarSign,
  Handshake,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { ClientLayout } from '@inf/components/layout/ClientLayout';
import { Card, CardContent } from '@inf/components/ui/Card';
import { Button } from '@inf/components/ui/Button';
import { Badge } from '@inf/components/ui/Badge';
import { demoStore } from '@inf/data/demoStore';
import type { NotificationItem } from '@inf/types';

export default function ClientNotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    setNotifications(demoStore.getClientNotifications());
    const handleUpdate = () => {
      setNotifications(demoStore.getClientNotifications());
    };
    window.addEventListener('influencer-store-update', handleUpdate);
    return () => window.removeEventListener('influencer-store-update', handleUpdate);
  }, []);

  const handleMarkAsRead = (id: string) => {
    demoStore.markClientNotificationAsRead(id);
  };

  const handleMarkAllRead = () => {
    notifications.forEach((n) => demoStore.markClientNotificationAsRead(n.id));
  };

  const filtered = notifications.filter((n) => (filter === 'unread' ? !n.isRead : true));
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'APPLICATION_SUBMITTED':
        return <Users className="h-4 w-4 text-purple-600" />;
      case 'DELIVERABLE_SUBMITTED':
        return <Video className="h-4 w-4 text-blue-600" />;
      case 'AGREEMENT_CONFIRMED':
        return <Handshake className="h-4 w-4 text-emerald-600" />;
      case 'MILESTONE_DISBURSED':
        return <DollarSign className="h-4 w-4 text-amber-600" />;
      default:
        return <Bell className="h-4 w-4 text-slate-500" />;
    }
  };

  const getTargetUrl = (n: NotificationItem) => {
    switch (n.entityType) {
      case 'application':
        return '/client/proposals';
      case 'deliverable':
        return '/client/deliverables';
      case 'booking':
        return `/client/collaborations/${n.entityId}`;
      case 'payment':
        return '/client/payments';
      default:
        return '/client/dashboard';
    }
  };

  return (
    <ClientLayout
      title="Brand Notification Center"
      description="Stay informed on creator pitch submissions, deliverable drafts ready for review, and milestone confirmations."
      actions={
        unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
            Mark All as Read ({unreadCount})
          </Button>
        )
      }
    >
      <div className="flex items-center gap-2 pb-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
            filter === 'all'
              ? 'bg-purple-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          All Alerts ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
            filter === 'unread'
              ? 'bg-purple-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Unread Only ({unreadCount})
        </button>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <Bell className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-900">No notifications to display</h3>
            <p className="text-xs text-slate-500">You are all caught up on your brand workspace alerts.</p>
          </div>
        ) : (
          filtered.map((n) => (
            <div
              key={n.id}
              onClick={() => handleMarkAsRead(n.id)}
              className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${
                n.isRead
                  ? 'bg-white border-slate-100 hover:border-slate-200'
                  : 'bg-purple-50/40 border-purple-200 shadow-2xs'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="h-9 w-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                  {getIcon(n.eventType)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-sm font-bold text-slate-900">{n.title}</h3>
                    {!n.isRead && (
                      <span className="h-2 w-2 rounded-full bg-purple-600 animate-pulse" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">{n.message}</p>
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    {new Date(n.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2 self-end sm:self-center">
                <Link
                  href={getTargetUrl(n)}
                  prefetch={true}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition shadow-2xs"
                >
                  <span>View</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </ClientLayout>
  );
}

