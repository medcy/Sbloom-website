/**
 * Earnings & Performance Domain Types
 * Reference: Section 12, 13, 21 (payment_records, performance_snapshots, tracking_assets)
 */

export type PaymentStatus =
  | 'not_due'
  | 'pending'
  | 'processing'
  | 'paid'
  | 'failed'
  | 'overdue'
  | 'disputed';

export interface PaymentRecord {
  id: string;
  bookingId: string;
  campaignTitle: string;
  payerClientName: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  milestoneDescription: string;
  dueDate?: string;
  paidAt?: string;
  transactionReference?: string;
  receiptUrl?: string;
}

export interface PerformanceSnapshot {
  bookingId: string;
  campaignTitle: string;
  views?: number;
  reach?: number;
  engagement?: number;
  clicks?: number;
  enquiriesCount?: number;
  source: 'self_reported' | 'platform_tracked';
  verificationLabel?: string;
  capturedAt: string;
}

export interface TrackingAsset {
  id: string;
  bookingId?: string;
  campaignId?: string;
  campaignTitle?: string;
  trackingUrl: string;
  promoCode?: string;
  qrCodeUrl?: string;
  callToAction?: string;
  placementInstructions?: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  eventType:
    | 'NEW_CAMPAIGN_INVITE'
    | 'APPLICATION_SUBMITTED'
    | 'CLIENT_QUESTION'
    | 'APPLICATION_DECISION'
    | 'AGREEMENT_READY'
    | 'BOOKING_CONFIRMED'
    | 'DEADLINE_APPROACHING'
    | 'DELIVERABLE_SUBMITTED'
    | 'REVISION_REQUESTED'
    | 'DELIVERABLE_APPROVED'
    | 'CAMPAIGN_COMPLETED'
    | 'PAYMENT_STATUS_CHANGE';
  title: string;
  message: string;
  entityType?: 'application' | 'booking' | 'deliverable' | 'payment';
  entityId?: string;
  isRead: boolean;
  createdAt: string;
}
