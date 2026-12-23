/**
 * Client Portal Domain Types
 * Reference: Shared Platform Architecture - Client Persona
 */

export interface ClientTeamMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'campaign_manager' | 'reviewer' | 'finance_admin';
}

export interface ClientProfile {
  id: string;
  userId: string;
  companyName: string;
  brandName: string;
  website: string;
  industry: string;
  description: string;
  logoUrl?: string;
  billingLegalName: string;
  taxId: string; // GSTIN / Tax ID
  billingAddress: string;
  billingCity: string;
  billingCountry: string;
  contactEmail: string;
  contactPhone: string;
  brandGuidelinesSummary: string;
  defaultRevisionLimit: number;
  status: 'verified' | 'pending_verification' | 'active';
  teamMembers: ClientTeamMember[];
  createdAt: string;
  updatedAt: string;
}

export interface CreatorDiscoveryItem {
  id: string;
  displayName: string;
  bio: string;
  city: string;
  country: string;
  category: 'influencer' | 'content_creator' | 'ugc_specialist';
  niches: string[];
  followersCountTotal: number;
  primaryPlatform: 'instagram' | 'youtube' | 'linkedin' | 'tiktok';
  primaryHandle: string;
  indicativeFeeMin: number;
  indicativeFeeMax: number;
  currency: string;
  isVerified: boolean;
  engagementRate?: string;
  recentSampleTitle?: string;
  recentSampleUrl?: string;
}

export interface CreatorPublicSocialAccount {
  id: string;
  platform: 'instagram' | 'youtube' | 'facebook' | 'tiktok' | 'linkedin' | 'x_twitter';
  handle: string;
  url: string;
  followersCount?: number;
  isVerified: boolean;
  engagementRate?: string;
}

export interface CreatorPublicPortfolioItem {
  id: string;
  title: string;
  url: string;
  format: string;
  niche: string;
  description?: string;
}

export interface CreatorPerformanceOverview {
  creatorReported: {
    engagementRate?: string;
    note: string;
  };
  platformVerified: {
    available: boolean;
    campaignTitle?: string;
    views?: number;
    reach?: number;
    engagement?: number;
    clicks?: number;
    verificationLabel?: string;
    capturedAt?: string;
    note: string;
  };
}

export interface CreatorPublicProfile {
  id: string;
  displayName: string;
  primaryHandle: string;
  primaryPlatform: 'instagram' | 'youtube' | 'linkedin' | 'tiktok';
  avatarUrl?: string;
  bio: string;
  shortIntro: string;
  category: 'influencer' | 'content_creator' | 'ugc_specialist' | 'digital_promoter';
  primaryNiche: string;
  niches: string[];
  languages: string[];
  city: string;
  country: string;
  isVerified: boolean;
  availabilityStatus: string | null;
  preferredCollaborationTypes: string[];
  socialAccounts: CreatorPublicSocialAccount[];
  audience: {
    totalFollowers: number;
    engagementRate: string | null;
    demographics: string | null;
    locationBreakdown: string | null;
    ageDistribution: string | null;
  };
  portfolioItems: CreatorPublicPortfolioItem[];
  previousCollaborationsCount: number | null;
  pricing: {
    indicativeFeeMin: number;
    indicativeFeeMax: number;
    currency: string;
    collaborationFormats: string[];
    pricingNote: string;
  };
  performanceOverview: CreatorPerformanceOverview;
  unavailableFields: string[];
  isDemo: boolean;
}

export interface CampaignInvitation {
  id: string;
  organizationId: string;
  campaignId: string;
  campaignTitle: string;
  creatorId: string;
  creatorName: string;
  creatorHandle: string;
  note?: string;
  status: 'sent' | 'viewed' | 'proposal_submitted' | 'declined';
  sentByUserId: string;
  sentAt: string;
}

