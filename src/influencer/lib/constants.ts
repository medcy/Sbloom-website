/**
 * Core Product Constants & Architectural Rules
 * Source: Influencer_Module_Complete_Architecture.docx
 */

export const PRODUCT_INFO = {
  name: 'Influencer Collaboration Platform',
  moduleName: 'Influencer Module',
  version: '0.1.0-alpha',
  specificationDate: '2 November 2026',
} as const;

/**
 * Confirmed Core Decisions (Section 2 & 9.1)
 */
export const CORE_DECISIONS = {
  COLLABORATION_MODEL: 'FIXED_FEE_ONLY', // Only fixed-fee collaborations
  PAYMENT_BASIS: 'AGREED_WORK_DELIVERABLES', // Payments tied to deliverables, not pay-per-lead-only
  CAMPAIGN_SUPPLY: 'GENUINE_EXTERNAL_CLIENTS_ONLY', // No synthetic platform-created gigs
  NO_OUTCOME_GUARANTEES: true, // Platform does not guarantee views/leads unless expressly in contract
} as const;

/**
 * End-to-End Influencer Collaboration Journey (Section 4)
 */
export const INFLUENCER_JOURNEY_STEPS = [
  { step: 1, id: 'registration', title: 'Influencer Registration', description: 'Create account and verify identity.' },
  { step: 2, id: 'profile_setup', title: 'Profile Setup', description: 'Niche, platforms, portfolio, formats, and rates.' },
  { step: 3, id: 'discovery', title: 'Campaign Discovery', description: 'Browse and filter campaign opportunities.' },
  { step: 4, id: 'application', title: 'Campaign Application', description: 'Review deliverables, budget, rights, and eligibility.' },
  { step: 5, id: 'proposal', title: 'Proposal Submission', description: 'Submit fixed-fee quote, approach, and timeline.' },
  { step: 6, id: 'selection', title: 'Client Selection', description: 'Client reviews proposals and shortlists creator.' },
  { step: 7, id: 'agreement', title: 'Confirmed Agreement', description: 'Lock deliverables, deadlines, agreed revision terms, and fee.' },
  { step: 8, id: 'collaboration', title: 'Collaboration Workspace', description: 'Draft creation, reviews, and client revisions.' },
  { step: 9, id: 'content_submission', title: 'Content Submission & Publishing', description: 'Final approved content published with live links.' },
  { step: 10, id: 'completion', title: 'Campaign Completion', description: 'Completion evidence recorded and reviews exchanged.' },
  { step: 11, id: 'earnings_performance', title: 'Earnings & Performance', description: 'Fixed-fee payment tracking and verified outcome logs.' },
] as const;

/**
 * Explicitly Deferred / Out of Scope (Section 25.1)
 */
export const OUT_OF_SCOPE_MODULES = [
  'Affiliate marketing / pay-per-lead-only',
  'Promoter commission network',
  'AI automated creator scoring / auto-matching',
  'Multi-level referral hierarchies',
  'Full client-side campaign management & lead CRM',
] as const;

