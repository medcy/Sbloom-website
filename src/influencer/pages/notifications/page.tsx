'use client';

import React, { useState } from 'react';
import Link from '@inf/next-shims/link';
import { InfluencerLayout } from '@inf/components/layout/InfluencerLayout';
import { demoStore } from '@inf/data/demoStore';
import { apiClient } from '@inf/lib/apiClient';
import type { NotificationItem } from '@inf/types';
import {
  Bell,
  CheckCheck,
  CreditCard,
  FileCheck,
  AlertCircle,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Check,
} from 'lucide-react';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    demoStore.getNotifications()
  );
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const handleMarkAsRead = async (id: string) => {
    const res = await apiClient.markNotificationRead(id);
    if (res.success && res.data) {
      setNotifications(res.data);
    } else {
      demoStore.markNotificationAsRead(id);
      setNotifications(demoStore.getNotifications());
    }
  };

  const handleMarkAllAsRead = async () => {
    const res = await apiClient.markNotificationRead();
    if (res.success && res.data) {
      setNotifications(res.data);
    } else {
      demoStore.markAllNotificationsAsRead();
      setNotifications(demoStore.getNotifications());
    }
  };

  const filtered = notifications.filter((n) => {
    if (filter === 'unread') return !n.isRead;
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getIcon = (eventType: string) => {
    if (eventType.includes('PAYMENT')) {
      return <CreditCard className="h-4 w-4 text-emerald-600" />;
    }
    if (eventType.includes('DELIVERABLE') || eventType.includes('REVISION')) {
      return <FileCheck className="h-4 w-4 text-purple-600" />;
    }
    if (eventType.includes('BOOKING') || eventType.includes('AGREEMENT')) {
      return <CheckCheck className="h-4 w-4 text-purple-600" />;
    }
    return <Bell className="h-4 w-4 text-blue-600" />;
  };

  const getActionUrl = (item: NotificationItem) => {
    if (item.entityType === 'deliverable') return '/deliverables';
    if (item.entityType === 'booking') return item.entityId ? `/collaborations/${item.entityId}` : '/collaborations';
    if (item.entityType === 'payment') return '/earnings';
    if (item.entityType === 'application') return '/applications';
    return '/dashboard';
  };

  return (
    <InfluencerLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                <Bell className="h-3.5 w-3.5" /> Activity Stream
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Notifications</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Updates on booking agreements, deliverable reviews, and proposal status changes.
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition"
            >
              <Check className="h-3.5 w-3.5" /> Mark All as Read
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              filter === 'all'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All Activity ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              filter === 'unread'
                ? 'bg-purple-600 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Unread
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-purple-100 text-purple-800 font-bold">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-xl border border-slate-200">
              <Bell className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">No notifications to display</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {filter === 'unread'
                  ? 'All caught up! You have no unread alerts.'
                  : 'Activity alerts will appear here as campaigns progress.'}
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className={`p-4 rounded-xl border transition flex items-start justify-between gap-4 ${
                  item.isRead
                    ? 'bg-white border-slate-200 opacity-80'
                    : 'bg-white border-purple-200 shadow-xs ring-1 ring-purple-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 shrink-0">
                    {getIcon(item.eventType)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                      {!item.isRead && (
                        <span className="h-2 w-2 rounded-full bg-purple-600" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.message}</p>
                    <div className="flex items-center gap-3 pt-1 text-[11px] text-slate-400">
                      <span>{new Date(item.createdAt).toLocaleString()}</span>
                      {item.entityType && (
                        <>
                          <span>•</span>
                          <Link
                            href={getActionUrl(item)}
                            className="text-purple-600 hover:underline font-semibold inline-flex items-center gap-0.5"
                          >
                            View Details <ExternalLink className="h-3 w-3" />
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {!item.isRead && (
                  <button
                    onClick={() => handleMarkAsRead(item.id)}
                    className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-slate-100 rounded-lg shrink-0 transition"
                    title="Mark as read"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </InfluencerLayout>
  );
}

