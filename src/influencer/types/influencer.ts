/**
 * Influencer Profile and Account Domain Types
 * Reference: Section 5, 21 (influencer_profiles, influencer_social_accounts, influencer_portfolio_items)
 */

export type CreatorCategory =
  | 'influencer'
  | 'content_creator'
  | 'digital_promoter';

export type ProfileStatus =
  | 'incomplete'
  | 'under_review'
  | 'active_verified'
  | 'needs_changes'
  | 'suspended';

export interface SocialAccount {
  id: string;
  platform: 'instagram' | 'youtube' | 'facebook' | 'tiktok' | 'linkedin' | 'x_twitter';
  handle: string;
  url: string;
  followersCount?: number;
  isVerified?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  url: string;
  format: 'reel_short' | 'long_video' | 'post_carousel' | 'story' | 'live' | 'custom';
  niche: string;
  description?: string;
  isPublic?: boolean;
}

export interface InfluencerProfile {
  id: string;
  userId: string;
  displayName: string;
  bio: string;
  city: string;
  country: string;
  category: CreatorCategory;
  niches: string[];
  languages: string[];
  socialAccounts: SocialAccount[];
  portfolioItems: PortfolioItem[];
  indicativeFeeMin?: number;
  indicativeFeeMax?: number;
  currency: string;
  status: ProfileStatus;
  availabilityStatus?: 'available' | 'limited' | 'busy' | 'unavailable';
  profileVisibleToClients?: boolean;
  createdAt: string;
  updatedAt: string;
}

