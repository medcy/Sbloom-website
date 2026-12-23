import type {
  InfluencerProfile,
  Campaign,
  CampaignApplication,
  Booking,
  PaymentRecord,
  PerformanceSnapshot,
  TrackingAsset,
  NotificationItem,
} from '@inf/types';
import { demoStore } from '@inf/data/demoStore';

/**
 * Typed API Client Service for Influencer Module
 * Integrates client components with Next.js App Router REST API endpoints.
 * Automatically handles network fallbacks to demoStore to guarantee resilience.
 */

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  count?: number;
}

async function request<T>(
  endpoint: string,
  options?: RequestInit,
  fallbackFn?: () => T
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(endpoint, {
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
      ...options,
    });

    const json = await res.json();
    if (!res.ok) {
      return {
        success: false,
        error: json.error || `HTTP error ${res.status}`,
      };
    }

    return json;
  } catch (err) {
    if (fallbackFn) {
      try {
        const localData = fallbackFn();
        return {
          success: true,
          data: localData,
        };
      } catch (fallbackErr) {
        return {
          success: false,
          error: (fallbackErr as Error).message,
        };
      }
    }
    return {
      success: false,
      error: (err as Error).message || 'Network request failed.',
    };
  }
}

export const apiClient = {
  // Profile
  getProfile: async (): Promise<ApiResponse<InfluencerProfile>> => {
    return request<InfluencerProfile>(
      '/api/influencer/profile',
      { method: 'GET' },
      () => demoStore.getProfile()
    );
  },

  updateProfile: async (
    updates: Partial<InfluencerProfile>
  ): Promise<ApiResponse<InfluencerProfile>> => {
    return request<InfluencerProfile>(
      '/api/influencer/profile',
      {
        method: 'PUT',
        body: JSON.stringify(updates),
      },
      () => {
        const current = demoStore.getProfile();
        const updated = { ...current, ...updates };
        demoStore.updateProfile(updated);
        return updated;
      }
    );
  },

  // Campaigns
  getCampaigns: async (filters?: {
    q?: string;
    industry?: string;
    format?: string;
    minFee?: number;
    maxFee?: number;
  }): Promise<ApiResponse<Campaign[]>> => {
    const params = new URLSearchParams();
    if (filters?.q) params.set('q', filters.q);
    if (filters?.industry && filters.industry !== 'all') params.set('industry', filters.industry);
    if (filters?.format && filters.format !== 'all') params.set('format', filters.format);
    if (filters?.minFee) params.set('minFee', filters.minFee.toString());
    if (filters?.maxFee) params.set('maxFee', filters.maxFee.toString());

    const url = `/api/campaigns${params.toString() ? `?${params.toString()}` : ''}`;
    return request<Campaign[]>(url, { method: 'GET' }, () => demoStore.getCampaigns());
  },

  getCampaignById: async (id: string): Promise<ApiResponse<Campaign>> => {
    return request<Campaign>(
      `/api/campaigns/${id}`,
      { method: 'GET' },
      () => {
        const camp = demoStore.getCampaignById(id);
        if (!camp) throw new Error('Campaign not found in local store.');
        return camp;
      }
    );
  },

  // Fixed-Fee Proposal Submission
  submitProposal: async (
    campaignId: string,
    payload: {
      proposedFixedFee: number;
      contentApproach: string;
      proposedTimeline: string;
      sampleLinks?: string[];
    }
  ): Promise<ApiResponse<CampaignApplication>> => {
    return request<CampaignApplication>(
      `/api/campaigns/${campaignId}/applications`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      () => {
        const camp = demoStore.getCampaignById(campaignId);
        const profile = demoStore.getProfile();
        const appId = `app-${Date.now()}`;
        const newApp: CampaignApplication = {
          id: appId,
          influencerProfileId: profile.id,
          campaignId,
          campaignTitle: camp?.title || 'Collaboration Campaign',
          clientName: camp?.clientName || 'Brand Partner',
          status: 'submitted',
          submittedAt: new Date().toISOString(),
          proposal: {
            id: `prop-${Date.now()}`,
            applicationId: appId,
            campaignId,
            influencerId: profile.id,
            proposedFixedFee: payload.proposedFixedFee,
            currency: 'INR',
            contentApproach: payload.contentApproach,
            proposedTimeline: payload.proposedTimeline,
            sampleLinks: payload.sampleLinks || [],
            termsConfirmed: true,
            submittedAt: new Date().toISOString(),
          },
        };
        const res = demoStore.submitApplication(newApp);
        if (!res.success) throw new Error(res.error || 'Failed to submit proposal.');
        return newApp;
      }
    );
  },

  // Applications
  getApplications: async (status?: string): Promise<ApiResponse<CampaignApplication[]>> => {
    const url = status && status !== 'all' ? `/api/influencer/applications?status=${status}` : '/api/influencer/applications';
    return request<CampaignApplication[]>(
      url,
      { method: 'GET' },
      () => {
        const all = demoStore.getApplications();
        if (status && status !== 'all') return all.filter((a) => a.status === status);
        return all;
      }
    );
  },

  withdrawApplication: async (
    applicationId: string,
    reason: string
  ): Promise<ApiResponse<CampaignApplication>> => {
    return request<CampaignApplication>(
      `/api/influencer/applications/${applicationId}/withdraw`,
      {
        method: 'PATCH',
        body: JSON.stringify({ reason }),
      },
      () => {
        const res = demoStore.withdrawApplication(applicationId, reason);
        if (!res.success) throw new Error(res.error);
        const updated = demoStore.getApplications().find((a) => a.id === applicationId);
        if (!updated) throw new Error('Application missing.');
        return updated;
      }
    );
  },

  respondToClarification: async (
    applicationId: string,
    replyText: string
  ): Promise<ApiResponse<CampaignApplication>> => {
    return request<CampaignApplication>(
      `/api/influencer/applications/${applicationId}/clarification`,
      {
        method: 'PATCH',
        body: JSON.stringify({ replyText }),
      },
      () => {
        const res = demoStore.respondToClarification(applicationId, replyText);
        if (!res.success) throw new Error(res.error);
        const updated = demoStore.getApplications().find((a) => a.id === applicationId);
        if (!updated) throw new Error('Application missing.');
        return updated;
      }
    );
  },

  // Bookings & Collaborations
  getBookings: async (): Promise<ApiResponse<Booking[]>> => {
    return request<Booking[]>(
      '/api/influencer/bookings',
      { method: 'GET' },
      () => demoStore.getBookings()
    );
  },

  getBookingById: async (
    id: string
  ): Promise<
    ApiResponse<{
      booking: Booking;
      trackingAsset: TrackingAsset | null;
      payments: PaymentRecord[];
    }>
  > => {
    return request<{
      booking: Booking;
      trackingAsset: TrackingAsset | null;
      payments: PaymentRecord[];
    }>(
      `/api/influencer/bookings/${id}`,
      { method: 'GET' },
      () => {
        const booking = demoStore.getBookingById(id);
        if (!booking) throw new Error('Booking not found in store.');
        const trackingAsset = demoStore.getTrackingAssets().find((t) => t.bookingId === id) || null;
        const payments = demoStore.getEarnings().filter((p) => p.bookingId === id);
        return { booking, trackingAsset, payments };
      }
    );
  },

  // Deliverables
  submitDeliverableWork: async (
    bookingId: string,
    deliverableId: string,
    payload: {
      submissionType: 'draft' | 'revision' | 'final_content' | 'published_evidence';
      fileUrl?: string;
      previewUrl?: string;
      publishedUrl?: string;
      captionText?: string;
    }
  ): Promise<ApiResponse<any>> => {
    return request<any>(
      `/api/deliverables/${deliverableId}/submissions`,
      {
        method: 'POST',
        body: JSON.stringify({ bookingId, ...payload }),
      },
      () => {
        demoStore.submitDeliverableWork(bookingId, deliverableId, payload);
        const booking = demoStore.getBookingById(bookingId);
        return booking?.deliverables.find((d) => d.id === deliverableId);
      }
    );
  },

  // Earnings
  getEarnings: async (): Promise<
    ApiResponse<{
      records: PaymentRecord[];
      summary: {
        totalConfirmed: number;
        totalPaid: number;
        totalProcessing: number;
        totalPending: number;
        currency: string;
        paymentMethodDecisionStatus: string;
      };
    }>
  > => {
    return request<any>(
      '/api/influencer/earnings',
      { method: 'GET' },
      () => {
        const records = demoStore.getEarnings();
        const totalConfirmed = 60000;
        const totalPaid = records.filter((r) => r.status === 'paid').reduce((s, r) => s + r.amount, 0);
        const totalProcessing = records.filter((r) => r.status === 'processing').reduce((s, r) => s + r.amount, 0);
        const totalPending = records.filter((r) => r.status === 'pending').reduce((s, r) => s + r.amount, 0);
        return {
          records,
          summary: {
            totalConfirmed,
            totalPaid,
            totalProcessing,
            totalPending,
            currency: 'INR',
            paymentMethodDecisionStatus: 'OPEN (Awaiting platform confirmation)',
          },
        };
      }
    );
  },

  // Performance
  getPerformance: async (): Promise<
    ApiResponse<{
      snapshot: PerformanceSnapshot;
      trackingAssets: TrackingAsset[];
      principle: string;
    }>
  > => {
    return request<any>(
      '/api/influencer/performance',
      { method: 'GET' },
      () => ({
        snapshot: demoStore.getPerformance(),
        trackingAssets: demoStore.getTrackingAssets(),
        principle:
          'Compensation Independence: Fixed-fee compensation is governed solely by approved deliverable milestones, independent of conversion rates or traffic volume.',
      })
    );
  },

  // Notifications
  getNotifications: async (): Promise<ApiResponse<NotificationItem[]>> => {
    return request<NotificationItem[]>(
      '/api/notifications',
      { method: 'GET' },
      () => demoStore.getNotifications()
    );
  },

  markNotificationRead: async (id?: string): Promise<ApiResponse<NotificationItem[]>> => {
    return request<NotificationItem[]>(
      '/api/notifications',
      {
        method: 'PATCH',
        body: JSON.stringify({ id }),
      },
      () => {
        if (id) {
          demoStore.markNotificationAsRead(id);
        } else {
          demoStore.markAllNotificationsAsRead();
        }
        return demoStore.getNotifications();
      }
    );
  },
};

