import React from 'react';
import {
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileCheck,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@inf/lib/utils';
import type {
  ApplicationStatus,
  BookingStatus,
  DeliverableStatus,
  PaymentStatus,
  ProfileStatus,
} from '@inf/types';

interface StatusBadgeProps {
  status: ApplicationStatus | BookingStatus | DeliverableStatus | PaymentStatus | ProfileStatus | string;
  type?: 'application' | 'booking' | 'deliverable' | 'payment' | 'profile';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className,
}) => {
  const norm = status.toLowerCase();

  // Helper mappings
  const config = (() => {
    switch (norm) {
      // Application Statuses (Section 8.3)
      case 'draft':
        return {
          label: 'Draft',
          style: 'bg-slate-100 text-slate-600 border-slate-300',
          icon: <Clock className="h-3 w-3" />,
        };
      case 'submitted':
        return {
          label: 'Submitted',
          style: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          icon: <Send className="h-3 w-3" />,
        };
      case 'under_review':
        return {
          label: 'Under Review',
          style: 'bg-amber-50 text-amber-700 border-amber-200',
          icon: <Clock className="h-3 w-3" />,
        };
      case 'shortlisted':
        return {
          label: 'Shortlisted',
          style: 'bg-purple-50 text-purple-700 border-purple-200',
          icon: <CheckCircle2 className="h-3 w-3" />,
        };
      case 'clarification_requested':
        return {
          label: 'Clarification Requested',
          style: 'bg-amber-50 text-amber-800 border-amber-200',
          icon: <AlertCircle className="h-3 w-3" />,
        };
      case 'negotiation':
        return {
          label: 'Negotiation',
          style: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: <RefreshCw className="h-3 w-3" />,
        };
      case 'accepted':
        return {
          label: 'Accepted',
          style: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: <FileCheck className="h-3 w-3" />,
        };
      case 'rejected':
        return {
          label: 'Rejected',
          style: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: <XCircle className="h-3 w-3" />,
        };
      case 'withdrawn':
        return {
          label: 'Withdrawn',
          style: 'bg-slate-100 text-slate-600 border-slate-200',
          icon: <XCircle className="h-3 w-3" />,
        };
      case 'expired':
        return {
          label: 'Expired',
          style: 'bg-slate-100 text-slate-500 border-slate-200',
          icon: <Clock className="h-3 w-3" />,
        };

      // Booking / Collaboration Statuses (Section 9.2)
      case 'confirmed':
        return {
          label: 'Booking Confirmed',
          style: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: <ShieldCheck className="h-3 w-3" />,
        };
      case 'in_progress':
        return {
          label: 'In Progress',
          style: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: <RefreshCw className="h-3 w-3 animate-spin-slow" />,
        };
      case 'completed':
        return {
          label: 'Completed',
          style: 'bg-emerald-50 text-emerald-800 border-emerald-300',
          icon: <CheckCircle2 className="h-3 w-3" />,
        };
      case 'cancelled':
        return {
          label: 'Cancelled',
          style: 'bg-slate-100 text-slate-600 border-slate-200',
          icon: <XCircle className="h-3 w-3" />,
        };

      // Deliverable Statuses (Section 10.1)
      case 'not_started':
        return {
          label: 'Not Started',
          style: 'bg-slate-100 text-slate-600 border-slate-200',
          icon: <Clock className="h-3 w-3" />,
        };
      case 'draft_submitted':
        return {
          label: 'Draft Submitted',
          style: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          icon: <Send className="h-3 w-3" />,
        };
      case 'revision_requested':
        return {
          label: 'Revision Requested',
          style: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: <AlertCircle className="h-3 w-3" />,
        };
      case 'approved':
        return {
          label: 'Approved',
          style: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: <CheckCircle2 className="h-3 w-3" />,
        };
      case 'published':
        return {
          label: 'Published',
          style: 'bg-teal-50 text-teal-700 border-teal-200',
          icon: <CheckCircle2 className="h-3 w-3" />,
        };
      case 'delivered':
        return {
          label: 'Delivered',
          style: 'bg-emerald-50 text-emerald-800 border-emerald-300',
          icon: <CheckCircle2 className="h-3 w-3" />,
        };

      // Payment Statuses (Section 13)
      case 'paid':
        return {
          label: 'Paid',
          style: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-bold',
          icon: <CheckCircle2 className="h-3 w-3" />,
        };
      case 'pending':
        return {
          label: 'Pending',
          style: 'bg-amber-50 text-amber-700 border-amber-200',
          icon: <Clock className="h-3 w-3" />,
        };
      case 'processing':
        return {
          label: 'Processing',
          style: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: <RefreshCw className="h-3 w-3 animate-spin-slow" />,
        };
      case 'overdue':
        return {
          label: 'Overdue',
          style: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: <AlertCircle className="h-3 w-3" />,
        };

      // Profile Statuses (Section 5.3)
      case 'active_verified':
        return {
          label: 'Active & Verified',
          style: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: <ShieldCheck className="h-3 w-3" />,
        };
      case 'incomplete':
        return {
          label: 'Profile Incomplete',
          style: 'bg-amber-50 text-amber-700 border-amber-200',
          icon: <AlertCircle className="h-3 w-3" />,
        };

      default:
        return {
          label: status.replace(/_/g, ' '),
          style: 'bg-slate-100 text-slate-700 border-slate-200',
          icon: null,
        };
    }
  })();

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize',
        config.style,
        className
      )}
    >
      {config.icon}
      <span>{config.label}</span>
    </span>
  );
};

