'use client';

import type {
  InfluencerProfile,
  Campaign,
  CampaignApplication,
  Booking,
  PaymentRecord,
  PerformanceSnapshot,
  TrackingAsset,
  NotificationItem,
  ClientProfile,
  CreatorDiscoveryItem,
} from '@inf/types';
import {
  DEMO_CURRENT_INFLUENCER,
  DEMO_CAMPAIGNS,
  DEMO_APPLICATIONS,
  DEMO_BOOKINGS,
  DEMO_EARNINGS,
  DEMO_PERFORMANCE,
  DEMO_TRACKING_ASSETS,
  DEMO_NOTIFICATIONS,
  DEMO_CURRENT_CLIENT,
  DEMO_DISCOVERY_CREATORS,
  DEMO_CLIENT_NOTIFICATIONS,
} from './mockData';

const KEYS = {
  PROFILE: 'inf_profile_v3',
  CAMPAIGNS: 'inf_campaigns_v2',
  APPLICATIONS: 'inf_applications_v2',
  BOOKINGS: 'inf_bookings_v2',
  SAVED_CAMPAIGNS: 'inf_saved_campaigns_v2',
  NOTIFICATIONS: 'inf_notifications_v2',
  CLIENT_PROFILE: 'inf_client_profile_v3',
  CLIENT_NOTIFICATIONS: 'inf_client_notifications_v2',
};

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('influencer-store-update', { detail: { key } }));
  } catch (err) {
    console.error('Failed to write to localStorage:', err);
  }
}

export const demoStore = {
  // Profile
  getProfile: (): InfluencerProfile => safeGet(KEYS.PROFILE, DEMO_CURRENT_INFLUENCER),
  updateProfile: (profile: InfluencerProfile): void => safeSet(KEYS.PROFILE, profile),

  // Campaigns
  getCampaigns: (): Campaign[] => safeGet(KEYS.CAMPAIGNS, DEMO_CAMPAIGNS),
  getCampaignById: (id: string): Campaign | undefined => {
    const all = demoStore.getCampaigns();
    return all.find((c) => c.id === id);
  },

  // Saved / Bookmarked Campaigns
  getSavedCampaignIds: (): string[] => safeGet(KEYS.SAVED_CAMPAIGNS, []),
  toggleSaveCampaign: (campaignId: string): boolean => {
    const saved = demoStore.getSavedCampaignIds();
    const exists = saved.includes(campaignId);
    const updated = exists ? saved.filter((id) => id !== campaignId) : [...saved, campaignId];
    safeSet(KEYS.SAVED_CAMPAIGNS, updated);
    return !exists;
  },

  // Applications & Proposals
  getApplications: (): CampaignApplication[] => safeGet(KEYS.APPLICATIONS, DEMO_APPLICATIONS),
  getApplicationByCampaignId: (campaignId: string): CampaignApplication | undefined => {
    const all = demoStore.getApplications();
    return all.find((a) => a.campaignId === campaignId && a.status !== 'withdrawn');
  },
  submitApplication: (app: CampaignApplication): { success: boolean; error?: string } => {
    const existing = demoStore.getApplications();
    const duplicate = existing.some(
      (a) => a.campaignId === app.campaignId && a.status !== 'withdrawn' && a.status !== 'rejected'
    );
    if (duplicate) {
      return { success: false, error: 'You have already submitted an active proposal for this campaign.' };
    }
    safeSet(KEYS.APPLICATIONS, [app, ...existing]);
    return { success: true };
  },
  withdrawApplication: (applicationId: string, reason: string): { success: boolean; error?: string } => {
    const existing = demoStore.getApplications();
    const target = existing.find((a) => a.id === applicationId);
    if (!target) return { success: false, error: 'Application not found.' };

    if (target.status !== 'submitted' && target.status !== 'under_review') {
      return {
        success: false,
        error: `Cannot withdraw application currently in '${target.status}' status. Only submitted or under-review applications may be withdrawn.`,
      };
    }

    const updated = existing.map((a) =>
      a.id === applicationId
        ? {
            ...a,
            status: 'withdrawn' as const,
            withdrawalReason: reason,
          }
        : a
    );
    safeSet(KEYS.APPLICATIONS, updated);
    return { success: true };
  },
  respondToClarification: (
    applicationId: string,
    replyText: string
  ): { success: boolean; error?: string } => {
    const existing = demoStore.getApplications();
    const target = existing.find((a) => a.id === applicationId);
    if (!target) return { success: false, error: 'Application not found.' };

    const updated = existing.map((a) =>
      a.id === applicationId
        ? {
            ...a,
            status: 'under_review' as const,
            creatorClarificationReply: replyText,
          }
        : a
    );
    safeSet(KEYS.APPLICATIONS, updated);
    return { success: true };
  },

  // Bookings & Collaborations
  getBookings: (): Booking[] => safeGet(KEYS.BOOKINGS, DEMO_BOOKINGS),
  getBookingById: (id: string): Booking | undefined => {
    const all = demoStore.getBookings();
    return all.find((b) => b.id === id);
  },
  submitDeliverableWork: (
    bookingId: string,
    deliverableId: string,
    submission: {
      submissionType: 'draft' | 'revision' | 'final_content' | 'published_evidence';
      fileUrl?: string;
      previewUrl?: string;
      publishedUrl?: string;
      captionText?: string;
    }
  ): boolean => {
    const bookings = demoStore.getBookings();
    const updated = bookings.map((b) => {
      if (b.id !== bookingId) return b;
      return {
        ...b,
        deliverables: b.deliverables.map((del) => {
          if (del.id !== deliverableId) return del;
          const nextVersion = (del.submissions.length || 0) + 1;
          const newSubmission = {
            id: `sub-${Date.now()}`,
            deliverableId,
            version: nextVersion,
            submissionType: submission.submissionType,
            fileUrl: submission.fileUrl,
            previewUrl: submission.previewUrl,
            publishedUrl: submission.publishedUrl,
            captionText: submission.captionText,
            submittedAt: new Date().toISOString(),
            status: 'pending_review' as const,
          };
          return {
            ...del,
            status: submission.publishedUrl ? ('published' as const) : ('draft_submitted' as const),
            submissions: [...del.submissions, newSubmission],
          };
        }),
      };
    });
    safeSet(KEYS.BOOKINGS, updated);
    return true;
  },

  // Earnings & Performance
  getEarnings: (): PaymentRecord[] => DEMO_EARNINGS,
  getPerformance: (): PerformanceSnapshot => DEMO_PERFORMANCE,
  getTrackingAssets: (): TrackingAsset[] => DEMO_TRACKING_ASSETS,

  // Notifications
  getNotifications: (): NotificationItem[] => safeGet(KEYS.NOTIFICATIONS, DEMO_NOTIFICATIONS),
  markNotificationAsRead: (id: string): void => {
    const current = demoStore.getNotifications();
    const updated = current.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    safeSet(KEYS.NOTIFICATIONS, updated);
  },
  markAllNotificationsAsRead: (): void => {
    const current = demoStore.getNotifications();
    const updated = current.map((n) => ({ ...n, isRead: true }));
    safeSet(KEYS.NOTIFICATIONS, updated);
  },

  // ==========================================
  // CLIENT PORTAL DATA STORE METHODS
  // ==========================================
  getClientProfile: (): ClientProfile => safeGet(KEYS.CLIENT_PROFILE, DEMO_CURRENT_CLIENT),
  updateClientProfile: (profile: ClientProfile): void => safeSet(KEYS.CLIENT_PROFILE, profile),

  getClientCampaigns: (clientId = 'client-finledger'): Campaign[] => {
    const all = demoStore.getCampaigns();
    return all.filter((c) => c.clientId === clientId);
  },

  createCampaign: (campaign: Campaign): { success: boolean; campaign: Campaign } => {
    const existing = demoStore.getCampaigns();
    const updated = [campaign, ...existing];
    safeSet(KEYS.CAMPAIGNS, updated);
    return { success: true, campaign };
  },

  updateCampaign: (campaign: Campaign): boolean => {
    const existing = demoStore.getCampaigns();
    const updated = existing.map((c) => (c.id === campaign.id ? campaign : c));
    safeSet(KEYS.CAMPAIGNS, updated);
    return true;
  },

  getAllClientProposals: (clientId = 'client-finledger'): CampaignApplication[] => {
    const clientCampaigns = demoStore.getClientCampaigns(clientId);
    const campaignIds = new Set(clientCampaigns.map((c) => c.id));
    const allApps = demoStore.getApplications();
    return allApps.filter((a) => campaignIds.has(a.campaignId));
  },

  getProposalsForCampaign: (campaignId: string): CampaignApplication[] => {
    const allApps = demoStore.getApplications();
    return allApps.filter((a) => a.campaignId === campaignId);
  },

  updateApplicationDecision: (
    applicationId: string,
    decision: 'accepted' | 'rejected' | 'shortlisted' | 'clarification_requested',
    feedback?: string
  ): { success: boolean; error?: string } => {
    const apps = demoStore.getApplications();
    const target = apps.find((a) => a.id === applicationId);
    if (!target) return { success: false, error: 'Proposal not found' };

    const updatedApps = apps.map((a) => {
      if (a.id === applicationId) {
        return {
          ...a,
          status: decision,
          decisionAt: new Date().toISOString(),
          clarificationQuestion: decision === 'clarification_requested' ? feedback : a.clarificationQuestion,
          rejectionReason: decision === 'rejected' ? feedback : a.rejectionReason,
        };
      }
      return a;
    });
    safeSet(KEYS.APPLICATIONS, updatedApps);
    return { success: true };
  },

  getClientBookings: (clientId = 'client-finledger'): Booking[] => {
    const allBookings = demoStore.getBookings();
    return allBookings.filter((b) => b.clientId === clientId);
  },

  approveDeliverable: (bookingId: string, deliverableId: string): boolean => {
    const bookings = demoStore.getBookings();
    const updated = bookings.map((b) => {
      if (b.id !== bookingId) return b;
      return {
        ...b,
        deliverables: b.deliverables.map((del) => {
          if (del.id !== deliverableId) return del;
          return {
            ...del,
            status: 'approved' as const,
          };
        }),
      };
    });
    safeSet(KEYS.BOOKINGS, updated);
    return true;
  },

  requestDeliverableRevision: (
    bookingId: string,
    deliverableId: string,
    revisionNotes: string
  ): { success: boolean; error?: string } => {
    const bookings = demoStore.getBookings();
    const targetBooking = bookings.find((b) => b.id === bookingId);
    if (!targetBooking) return { success: false, error: 'Booking not found' };

    const targetDel = targetBooking.deliverables.find((d) => d.id === deliverableId);
    if (!targetDel) return { success: false, error: 'Deliverable not found' };

    const maxLimit = targetBooking.agreement?.revisionLimit || 2;
    if (targetDel.revisionCount >= maxLimit) {
      return {
        success: false,
        error: `Agreed revision limit reached (${targetDel.revisionCount}/${maxLimit}). Cannot request additional revisions.`,
      };
    }

    const updated = bookings.map((b) => {
      if (b.id !== bookingId) return b;
      return {
        ...b,
        deliverables: b.deliverables.map((del) => {
          if (del.id !== deliverableId) return del;
          return {
            ...del,
            revisionCount: del.revisionCount + 1,
            status: 'revision_requested' as const,
            submissions: [
              ...del.submissions,
              {
                id: `sub-rev-${Date.now()}`,
                deliverableId: del.id,
                version: del.revisionCount + 1,
                submissionType: 'revision' as const,
                clientFeedback: revisionNotes,
                submittedAt: new Date().toISOString(),
                status: 'revision_requested' as const,
              },
            ],
          };
        }),
      };
    });
    safeSet(KEYS.BOOKINGS, updated);
    return { success: true };
  },

  getDiscoveryCreators: (): CreatorDiscoveryItem[] => DEMO_DISCOVERY_CREATORS,

  getClientNotifications: (): NotificationItem[] =>
    safeGet(KEYS.CLIENT_NOTIFICATIONS, DEMO_CLIENT_NOTIFICATIONS),

  markClientNotificationAsRead: (id: string): void => {
    const current = demoStore.getClientNotifications();
    const updated = current.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    safeSet(KEYS.CLIENT_NOTIFICATIONS, updated);
  },
};

