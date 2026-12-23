/**
 * Collaboration & Proposal Domain Types
 * Reference: Section 8, 9, 10, 21 (applications, proposals, bookings, booking_agreements, deliverables)
 */

export type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'shortlisted'
  | 'clarification_requested'
  | 'negotiation'
  | 'accepted'
  | 'rejected'
  | 'withdrawn'
  | 'expired'
  | 'cancelled';

export type BookingStatus =
  | 'selection_pending'
  | 'awaiting_agreement_acceptance'
  | 'confirmed'
  | 'in_progress'
  | 'submitted_for_review'
  | 'revision_requested'
  | 'approved'
  | 'completed'
  | 'cancelled'
  | 'disputed';

export type DeliverableStatus =
  | 'not_started'
  | 'in_progress'
  | 'draft_submitted'
  | 'client_review'
  | 'revision_requested'
  | 'resubmitted'
  | 'approved'
  | 'published'
  | 'completed';

export interface CampaignApplication {
  id: string;
  influencerProfileId: string;
  campaignId: string;
  campaignTitle: string;
  clientName: string;
  status: ApplicationStatus;
  submittedAt: string;
  decisionAt?: string;
  withdrawalReason?: string;
  rejectionReason?: string;
  clarificationQuestion?: string;
  creatorClarificationReply?: string;
  negotiationTerms?: string;
  cancellationReason?: string;
  proposal?: Proposal;
}

export interface Proposal {
  id: string;
  applicationId: string;
  campaignId: string;
  influencerId: string;
  proposedFixedFee: number;
  currency: string;
  contentApproach: string;
  proposedTimeline: string;
  sampleLinks: string[];
  sampleWorkLinks?: string[];
  termsConfirmed: boolean;
  submittedAt: string;
}

export interface BookingAgreement {
  id: string;
  bookingId: string;
  campaignId: string;
  clientId: string;
  influencerId: string;
  confirmedFixedFee: number;
  currency: string;
  revisionLimit: number;
  usageRightsTerms: string;
  usageRightsPeriod?: string;
  postingRequirement: boolean;
  sponsorshipDisclosure: string;
  paymentSchedule: 'advance' | 'milestone' | 'on_completion';
  cancellationTerms: string;
  acceptedByInfluencerAt?: string;
  acceptedByClientAt?: string;
  isLocked: boolean;
  lockedAt?: string;
}

export interface Deliverable {
  id: string;
  bookingId: string;
  title: string;
  format: string;
  quantity: number;
  description: string;
  dueDate: string;
  status: DeliverableStatus;
  revisionCount: number;
  submissions: DeliverableSubmission[];
}

export interface DeliverableSubmission {
  id: string;
  deliverableId: string;
  version: number;
  submissionType: 'draft' | 'revision' | 'final_content' | 'published_evidence';
  fileUrl?: string;
  previewUrl?: string;
  publishedUrl?: string;
  captionText?: string;
  submittedAt: string;
  clientFeedback?: string;
  status: 'pending_review' | 'revision_requested' | 'approved';
}

export interface Booking {
  id: string;
  campaignId: string;
  campaignTitle: string;
  influencerProfileId: string;
  clientId: string;
  clientName: string;
  applicationId?: string;
  confirmedFee: number;
  currency: string;
  status: BookingStatus;
  confirmedAt: string;
  completedAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  agreement?: BookingAgreement;
  deliverables: Deliverable[];
}
