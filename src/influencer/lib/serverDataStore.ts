import type {
  InfluencerProfile,
  Campaign,
  CampaignApplication,
  Booking,
  PaymentRecord,
  PerformanceSnapshot,
  TrackingAsset,
  NotificationItem,
  CreatorDiscoveryItem,
  CreatorPublicProfile,
  CreatorPublicSocialAccount,
  CreatorPublicPortfolioItem,
  CampaignInvitation,
} from '@inf/types';
import {
  DEMO_CURRENT_INFLUENCER,
  DEMO_DISCOVERY_CREATORS,
  DEMO_CAMPAIGNS,
  DEMO_APPLICATIONS,
  DEMO_BOOKINGS,
  DEMO_EARNINGS,
  DEMO_PERFORMANCE,
  DEMO_TRACKING_ASSETS,
  DEMO_NOTIFICATIONS,
} from '@inf/data/mockData';

/**
 * Server-Side Data Store for Influencer Module API Routes
 * Acts as the server repository, handling in-memory state with DB fallback.
 * Strictly adheres to Influencer Module scope and fixed-fee domain boundaries.
 */

// Global singletons across server route handlers in Next.js development
declare global {
  // eslint-disable-next-line no-var
  var __serverInfluencerProfile: InfluencerProfile | undefined;
  // eslint-disable-next-line no-var
  var __serverCampaigns: Campaign[] | undefined;
  // eslint-disable-next-line no-var
  var __serverApplications: CampaignApplication[] | undefined;
  // eslint-disable-next-line no-var
  var __serverBookings: Booking[] | undefined;
  // eslint-disable-next-line no-var
  var __serverNotifications: NotificationItem[] | undefined;
  // eslint-disable-next-line no-var
  var __serverInvitations: CampaignInvitation[] | undefined;
}

if (!global.__serverInfluencerProfile) {
  global.__serverInfluencerProfile = { ...DEMO_CURRENT_INFLUENCER };
}

if (!global.__serverCampaigns) {
  global.__serverCampaigns = [...DEMO_CAMPAIGNS];
}

if (!global.__serverApplications) {
  global.__serverApplications = [...DEMO_APPLICATIONS];
}

if (!global.__serverBookings) {
  global.__serverBookings = [...DEMO_BOOKINGS];
}

if (!global.__serverNotifications) {
  global.__serverNotifications = [...DEMO_NOTIFICATIONS];
}

if (!global.__serverInvitations) {
  global.__serverInvitations = [];
}

export const serverDataStore = {
  // Profile
  getProfile: (): InfluencerProfile => {
    return global.__serverInfluencerProfile!;
  },
  updateProfile: (updates: Partial<InfluencerProfile>): InfluencerProfile => {
    global.__serverInfluencerProfile = {
      ...global.__serverInfluencerProfile!,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return global.__serverInfluencerProfile!;
  },

  // Campaigns
  getCampaigns: (filters?: {
    query?: string;
    industry?: string;
    format?: string;
    minFee?: number;
    maxFee?: number;
  }): Campaign[] => {
    let results = [...global.__serverCampaigns!];

    if (filters?.query) {
      const q = filters.query.toLowerCase();
      results = results.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.clientName.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }

    if (filters?.industry && filters.industry !== 'all') {
      results = results.filter((c) => c.industry === filters.industry);
    }

    if (filters?.format && filters.format !== 'all') {
      results = results.filter((c) =>
        c.deliverableRequirements.some((d) => d.format.toLowerCase() === filters.format?.toLowerCase())
      );
    }

    if (filters?.minFee !== undefined) {
      results = results.filter((c) => c.fixedBudget >= filters.minFee!);
    }

    if (filters?.maxFee !== undefined) {
      results = results.filter((c) => c.fixedBudget <= filters.maxFee!);
    }

    return results;
  },

  getCampaignById: (id: string): Campaign | undefined => {
    return global.__serverCampaigns!.find((c) => c.id === id);
  },

  // Applications
  getApplications: (status?: string): CampaignApplication[] => {
    const all = global.__serverApplications!;
    if (status && status !== 'all') {
      return all.filter((a) => a.status === status);
    }
    return all;
  },

  getApplicationById: (id: string): CampaignApplication | undefined => {
    return global.__serverApplications!.find((a) => a.id === id);
  },

  submitApplication: (app: CampaignApplication): { success: boolean; data?: CampaignApplication; error?: string } => {
    // Check duplicate
    const exists = global.__serverApplications!.some(
      (a) =>
        a.campaignId === app.campaignId &&
        a.influencerProfileId === app.influencerProfileId &&
        a.status !== 'withdrawn' &&
        a.status !== 'rejected'
    );

    if (exists) {
      return {
        success: false,
        error: 'An active proposal has already been submitted for this campaign.',
      };
    }

    // Validate fixed-fee proposal
    if (!app.proposal || app.proposal.proposedFixedFee <= 0) {
      return {
        success: false,
        error: 'Fixed-fee proposal amount must be greater than zero.',
      };
    }

    global.__serverApplications = [app, ...global.__serverApplications!];

    // Create notification event
    global.__serverNotifications = [
      {
        id: `notif-${Date.now()}`,
        userId: app.influencerProfileId,
        eventType: 'APPLICATION_SUBMITTED',
        title: 'Proposal Submitted Successfully',
        message: `Your fixed-fee proposal of ₹${app.proposal.proposedFixedFee.toLocaleString('en-IN')} for "${app.campaignTitle}" was submitted.`,
        entityType: 'application',
        entityId: app.id,
        isRead: false,
        createdAt: new Date().toISOString(),
      },
      ...global.__serverNotifications!,
    ];

    return { success: true, data: app };
  },

  withdrawApplication: (
    id: string,
    reason: string
  ): { success: boolean; data?: CampaignApplication; error?: string } => {
    const target = global.__serverApplications!.find((a) => a.id === id);
    if (!target) {
      return { success: false, error: 'Application not found.' };
    }

    if (target.status !== 'submitted' && target.status !== 'under_review') {
      return {
        success: false,
        error: `Cannot withdraw application currently in '${target.status}' state. Only submitted or under-review proposals can be withdrawn.`,
      };
    }

    const updatedApp: CampaignApplication = {
      ...target,
      status: 'withdrawn',
      withdrawalReason: reason,
      decisionAt: new Date().toISOString(),
    };

    global.__serverApplications = global.__serverApplications!.map((a) =>
      a.id === id ? updatedApp : a
    );

    return { success: true, data: updatedApp };
  },

  respondToClarification: (
    id: string,
    replyText: string
  ): { success: boolean; data?: CampaignApplication; error?: string } => {
    const target = global.__serverApplications!.find((a) => a.id === id);
    if (!target) {
      return { success: false, error: 'Application not found.' };
    }

    if (target.status !== 'clarification_requested') {
      return {
        success: false,
        error: `Application is in '${target.status}' state, not awaiting clarification.`,
      };
    }

    const updatedApp: CampaignApplication = {
      ...target,
      status: 'under_review',
      creatorClarificationReply: replyText,
    };

    global.__serverApplications = global.__serverApplications!.map((a) =>
      a.id === id ? updatedApp : a
    );

    return { success: true, data: updatedApp };
  },

  // Bookings
  getBookings: (): Booking[] => {
    return global.__serverBookings!;
  },

  getBookingById: (id: string): Booking | undefined => {
    return global.__serverBookings!.find((b) => b.id === id);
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
  ): { success: boolean; deliverable?: any; error?: string } => {
    const booking = global.__serverBookings!.find((b) => b.id === bookingId);
    if (!booking) {
      return { success: false, error: 'Booking collaboration not found.' };
    }

    const deliverable = booking.deliverables.find((d) => d.id === deliverableId);
    if (!deliverable) {
      return { success: false, error: 'Deliverable milestone not found.' };
    }

    const nextVersion = (deliverable.submissions?.length || 0) + 1;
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

    const updatedDeliverables = booking.deliverables.map((d) => {
      if (d.id !== deliverableId) return d;
      return {
        ...d,
        status: submission.publishedUrl ? ('published' as const) : ('draft_submitted' as const),
        submissions: [...(d.submissions || []), newSubmission],
      };
    });

    global.__serverBookings = global.__serverBookings!.map((b) =>
      b.id === bookingId ? { ...b, deliverables: updatedDeliverables } : b
    );

    // Create notification event
    global.__serverNotifications = [
      {
        id: `notif-${Date.now()}`,
        userId: booking.influencerProfileId,
        eventType: 'DELIVERABLE_SUBMITTED',
        title: 'Deliverable Submitted',
        message: `Version ${nextVersion} submitted for "${deliverable.title}". Client review pending.`,
        entityType: 'deliverable',
        entityId: deliverableId,
        isRead: false,
        createdAt: new Date().toISOString(),
      },
      ...global.__serverNotifications!,
    ];

    return {
      success: true,
      deliverable: updatedDeliverables.find((d) => d.id === deliverableId),
    };
  },

  // Earnings & Financial Records
  getEarnings: (): {
    records: PaymentRecord[];
    summary: {
      totalConfirmed: number;
      totalPaid: number;
      totalProcessing: number;
      totalPending: number;
      currency: string;
      paymentMethodDecisionStatus: string;
    };
  } => {
    const records = DEMO_EARNINGS;
    const totalConfirmed = (global.__serverBookings || []).reduce(
      (sum, b) => sum + (b.confirmedFee || 0),
      0
    );
    const totalPaid = records.filter((r) => r.status === 'paid').reduce((s, r) => s + r.amount, 0);
    const totalProcessing = records
      .filter((r) => r.status === 'processing')
      .reduce((s, r) => s + r.amount, 0);
    const totalPending = records
      .filter((r) => r.status === 'pending')
      .reduce((s, r) => s + r.amount, 0);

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
  },

  // Performance & Tracking
  getPerformance: (): {
    snapshot: PerformanceSnapshot;
    trackingAssets: TrackingAsset[];
    principle: string;
  } => {
    return {
      snapshot: DEMO_PERFORMANCE,
      trackingAssets: DEMO_TRACKING_ASSETS,
      principle:
        'Compensation Independence: Fixed-fee compensation is governed solely by approved deliverable milestones, independent of conversion rates or traffic volume.',
    };
  },

  // Notifications
  getNotifications: (): NotificationItem[] => {
    return global.__serverNotifications!;
  },

  markNotificationRead: (id?: string): void => {
    if (id) {
      global.__serverNotifications = global.__serverNotifications!.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      );
    } else {
      global.__serverNotifications = global.__serverNotifications!.map((n) => ({
        ...n,
        isRead: true,
      }));
    }
  },

  // Client Discovery & Visibility-Scoped Creator Profiles
  getDiscoveryCreators: (): CreatorDiscoveryItem[] => {
    const activeCreator = global.__serverInfluencerProfile;
    return DEMO_DISCOVERY_CREATORS.filter((item) => {
      if (activeCreator && item.id === activeCreator.id) {
        if (activeCreator.status === 'suspended' || activeCreator.profileVisibleToClients === false) {
          return false;
        }
      }
      return true;
    }).map((item) => {
      if (activeCreator && item.id === activeCreator.id) {
        return {
          ...item,
          displayName: activeCreator.displayName,
          bio: activeCreator.bio,
          city: activeCreator.city,
          country: activeCreator.country,
          niches: activeCreator.niches,
          indicativeFeeMin: activeCreator.indicativeFeeMin ?? item.indicativeFeeMin,
          indicativeFeeMax: activeCreator.indicativeFeeMax ?? item.indicativeFeeMax,
          isVerified: activeCreator.status === 'active_verified',
        };
      }
      return item;
    });
  },

  getCreatorPublicProfile: (
    creatorId: string,
    requestingOrganizationId?: string
  ): CreatorPublicProfile | null => {
    const discoveryItem = DEMO_DISCOVERY_CREATORS.find((c) => c.id === creatorId);
    if (!discoveryItem) return null;

    const richProfile =
      global.__serverInfluencerProfile && global.__serverInfluencerProfile.id === creatorId
        ? global.__serverInfluencerProfile
        : null;

    // Enforce creator visibility and suspension rules
    if (richProfile) {
      if (richProfile.status === 'suspended' || richProfile.profileVisibleToClients === false) {
        return null;
      }
    }

    const displayName = richProfile ? richProfile.displayName : discoveryItem.displayName;
    const bio = richProfile ? richProfile.bio : discoveryItem.bio;
    const city = richProfile ? richProfile.city : discoveryItem.city;
    const country = richProfile ? richProfile.country : discoveryItem.country;
    const niches = richProfile ? richProfile.niches : discoveryItem.niches;
    const languages = richProfile ? richProfile.languages : [];
    const isVerified = richProfile
      ? richProfile.status === 'active_verified'
      : discoveryItem.isVerified;
    const indicativeFeeMin = richProfile?.indicativeFeeMin ?? discoveryItem.indicativeFeeMin;
    const indicativeFeeMax = richProfile?.indicativeFeeMax ?? discoveryItem.indicativeFeeMax;
    const currency = richProfile?.currency ?? discoveryItem.currency;
    const availabilityStatus = richProfile?.availabilityStatus ?? null;

    // Only expose connected & verified social accounts per platform rules
    let socialAccounts: CreatorPublicSocialAccount[] = [];
    if (richProfile && richProfile.socialAccounts.length > 0) {
      socialAccounts = richProfile.socialAccounts
        .filter((s) => Boolean(s.isVerified))
        .map((s) => ({
          id: s.id,
          platform: s.platform,
          handle: s.handle,
          url: s.url,
          followersCount: s.followersCount,
          isVerified: true,
          engagementRate:
            s.platform === discoveryItem.primaryPlatform ? discoveryItem.engagementRate : undefined,
        }));
    } else if (discoveryItem.isVerified) {
      socialAccounts = [
        {
          id: `soc-${discoveryItem.id}`,
          platform: discoveryItem.primaryPlatform,
          handle: discoveryItem.primaryHandle,
          url: '',
          followersCount: discoveryItem.followersCountTotal,
          isVerified: true,
          engagementRate: discoveryItem.engagementRate,
        },
      ];
    }

    // Only expose public portfolio items
    let portfolioItems: CreatorPublicPortfolioItem[] = [];
    if (richProfile) {
      portfolioItems = richProfile.portfolioItems
        .filter((item) => item.isPublic !== false)
        .map((item) => ({
          id: item.id,
          title: item.title,
          url: item.url,
          format: item.format,
          niche: item.niche,
          description: item.description,
        }));
    } else if (discoveryItem.recentSampleTitle && discoveryItem.recentSampleUrl) {
      portfolioItems = [
        {
          id: `sample-${discoveryItem.id}`,
          title: discoveryItem.recentSampleTitle,
          url: discoveryItem.recentSampleUrl,
          format: discoveryItem.primaryPlatform === 'youtube' ? 'long_video' : 'reel_short',
          niche: niches[0] || 'Featured Content',
        },
      ];
    }

    // Extract supported collaboration formats from public portfolio or primary platform
    const formatSet = new Set<string>();
    portfolioItems.forEach((p) => {
      if (p.format) formatSet.add(p.format);
    });

    // Platform-verified metrics strictly scoped to an active collaboration owned by requestingOrganizationId
    const matchingBooking = requestingOrganizationId
      ? global.__serverBookings!.find(
          (b) =>
            b.clientId === requestingOrganizationId &&
            b.influencerProfileId === creatorId &&
            DEMO_PERFORMANCE.bookingId === b.id
        )
      : undefined;

    const unavailableFields: string[] = [];
    if (!availabilityStatus) unavailableFields.push('availabilityStatus');
    unavailableFields.push('audience.demographics', 'audience.locationBreakdown', 'audience.ageDistribution');
    if (languages.length === 0) unavailableFields.push('languages');
    unavailableFields.push('preferredCollaborationTypes', 'previousBrandCollaborations');

    return {
      id: discoveryItem.id,
      displayName,
      primaryHandle: discoveryItem.primaryHandle,
      primaryPlatform: discoveryItem.primaryPlatform,
      bio,
      shortIntro: bio,
      category: richProfile ? richProfile.category : discoveryItem.category,
      primaryNiche: niches[0] || 'Creator',
      niches,
      languages,
      city,
      country,
      isVerified,
      availabilityStatus,
      preferredCollaborationTypes: [],
      socialAccounts,
      audience: {
        totalFollowers: discoveryItem.followersCountTotal,
        engagementRate: discoveryItem.engagementRate || null,
        demographics: null,
        locationBreakdown: null,
        ageDistribution: null,
      },
      portfolioItems,
      previousCollaborationsCount: null,
      pricing: {
        indicativeFeeMin,
        indicativeFeeMax,
        currency,
        collaborationFormats: Array.from(formatSet),
        pricingNote:
          'Indicative guidance only. Final compensation and deliverable terms must be agreed through the fixed-fee proposal and mutual agreement process.',
      },
      performanceOverview: {
        creatorReported: {
          engagementRate: discoveryItem.engagementRate,
          note: discoveryItem.engagementRate
            ? 'Creator-reported profile engagement benchmark.'
            : 'No creator-reported engagement rate provided.',
        },
        platformVerified: matchingBooking
          ? {
              available: true,
              campaignTitle: DEMO_PERFORMANCE.campaignTitle,
              views: DEMO_PERFORMANCE.views,
              reach: DEMO_PERFORMANCE.reach,
              engagement: DEMO_PERFORMANCE.engagement,
              clicks: DEMO_PERFORMANCE.clicks,
              verificationLabel: DEMO_PERFORMANCE.verificationLabel,
              capturedAt: DEMO_PERFORMANCE.capturedAt,
              note: 'Platform-verified performance metrics from your organization’s tracked collaboration.',
            }
          : {
              available: false,
              note: 'No platform-verified campaign metrics are available for your organization with this creator yet.',
            },
      },
      unavailableFields,
      isDemo: true,
    };
  },

  // Client Campaign Invitations (Never creates a Booking automatically)
  getClientInvitations: (organizationId?: string, creatorId?: string): CampaignInvitation[] => {
    return (global.__serverInvitations || []).filter((inv) => {
      if (organizationId && inv.organizationId !== organizationId) return false;
      if (creatorId && inv.creatorId !== creatorId) return false;
      return true;
    });
  },

  createCampaignInvitation: (params: {
    organizationId: string;
    campaignId: string;
    creatorId: string;
    sentByUserId: string;
    note?: string;
  }): {
    success: boolean;
    statusCode: 201 | 400 | 403 | 404 | 409;
    data?: CampaignInvitation;
    error?: string;
  } => {
    const campaign = global.__serverCampaigns!.find((c) => c.id === params.campaignId);
    if (!campaign) {
      return { success: false, statusCode: 404, error: 'Selected campaign was not found.' };
    }

    // Strict client-to-client isolation check
    if (campaign.clientId !== params.organizationId) {
      return {
        success: false,
        statusCode: 403,
        error: 'Forbidden: You can only invite creators to campaigns belonging to your organization.',
      };
    }

    if (campaign.status !== 'active') {
      return {
        success: false,
        statusCode: 400,
        error: `Campaign "${campaign.title}" is currently "${campaign.status}" and is not eligible for new invitations.`,
      };
    }

    const creator = serverDataStore.getCreatorPublicProfile(params.creatorId, params.organizationId);
    if (!creator) {
      return {
        success: false,
        statusCode: 404,
        error: 'Creator profile not found or is not visible for invitations.',
      };
    }

    const duplicate = (global.__serverInvitations || []).some(
      (inv) =>
        inv.organizationId === params.organizationId &&
        inv.campaignId === params.campaignId &&
        inv.creatorId === params.creatorId &&
        inv.status === 'sent'
    );
    if (duplicate) {
      return {
        success: false,
        statusCode: 409,
        error: `${creator.displayName} has already been invited to "${campaign.title}".`,
      };
    }

    const invitation: CampaignInvitation = {
      id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      organizationId: params.organizationId,
      campaignId: campaign.id,
      campaignTitle: campaign.title,
      creatorId: creator.id,
      creatorName: creator.displayName,
      creatorHandle: creator.primaryHandle,
      note: params.note?.trim() || undefined,
      status: 'sent',
      sentByUserId: params.sentByUserId,
      sentAt: new Date().toISOString(),
    };

    global.__serverInvitations = [invitation, ...(global.__serverInvitations || [])];

    // Dispatch NEW_CAMPAIGN_INVITE notification to the creator (no Booking is created)
    global.__serverNotifications = [
      {
        id: `notif-inv-${Date.now()}`,
        userId: creator.id,
        eventType: 'NEW_CAMPAIGN_INVITE',
        title: `New Campaign Invitation from ${campaign.clientName}`,
        message: `You were invited to submit a fixed-fee proposal for "${campaign.title}" (Budget: ₹${campaign.fixedBudget.toLocaleString('en-IN')}).`,
        entityType: 'application',
        entityId: campaign.id,
        isRead: false,
        createdAt: new Date().toISOString(),
      },
      ...global.__serverNotifications!,
    ];

    return {
      success: true,
      statusCode: 201,
      data: invitation,
    };
  },
};

