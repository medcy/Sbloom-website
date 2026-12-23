/**
 * Campaign Domain Types
 * Reference: Section 7, 21 (campaigns, campaign_deliverables)
 */

export type CampaignStatus = 'draft' | 'active' | 'in_review' | 'completed' | 'paused' | 'closed';

export interface CampaignDeliverableRequirement {
  id: string;
  title: string;
  format: string;
  quantity: number;
  description: string;
}

export interface Campaign {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  objective: string;
  description: string;
  industry: string;
  targetAudience: string;
  location: string;
  language: string;
  fixedBudget: number;
  currency: string;
  deliverableRequirements: CampaignDeliverableRequirement[];
  applicationDeadline: string;
  startDate?: string;
  endDate?: string;
  status: CampaignStatus;
  usageRights?: string;
  maxRevisionsDefault: number;
}

