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

/**
 * Clean Empty Initial Store Defaults (No pre-seeded demo records).
 * Only credential-linked shell profiles remain for authenticated accounts.
 */

export const DEMO_CURRENT_INFLUENCER: InfluencerProfile = {
  id: 'inf-aanya-01',
  userId: 'usr-aanya-01',
  displayName: '',
  bio: '',
  city: '',
  country: '',
  category: 'influencer',
  niches: [],
  languages: [],
  indicativeFeeMin: undefined,
  indicativeFeeMax: undefined,
  currency: 'INR',
  status: 'incomplete',
  createdAt: '2026-11-01T00:00:00Z',
  updatedAt: '2026-11-01T00:00:00Z',
  socialAccounts: [],
  portfolioItems: [],
};

export const DEMO_CAMPAIGNS: Campaign[] = [];

export const DEMO_APPLICATIONS: CampaignApplication[] = [];

export const DEMO_BOOKINGS: Booking[] = [];

export const DEMO_EARNINGS: PaymentRecord[] = [];

export const DEMO_PERFORMANCE: PerformanceSnapshot = {
  bookingId: '',
  campaignTitle: '',
  views: 0,
  reach: 0,
  engagement: 0,
  clicks: 0,
  enquiriesCount: 0,
  source: 'platform_tracked',
  verificationLabel: 'No campaign performance tracked yet',
  capturedAt: '',
};

export const DEMO_TRACKING_ASSETS: TrackingAsset[] = [];

export const DEMO_NOTIFICATIONS: NotificationItem[] = [];

export const DEMO_CURRENT_CLIENT: ClientProfile = {
  id: 'client-finledger',
  userId: 'usr-finledger-01',
  companyName: '',
  brandName: '',
  website: '',
  industry: '',
  description: '',
  billingLegalName: '',
  taxId: '',
  billingAddress: '',
  billingCity: '',
  billingCountry: '',
  contactEmail: '',
  contactPhone: '',
  brandGuidelinesSummary: '',
  defaultRevisionLimit: 2,
  status: 'active',
  teamMembers: [],
  createdAt: '2026-11-01T00:00:00Z',
  updatedAt: '2026-11-01T00:00:00Z',
};

export const DEMO_DISCOVERY_CREATORS: CreatorDiscoveryItem[] = [];

export const DEMO_CLIENT_NOTIFICATIONS: NotificationItem[] = [];
