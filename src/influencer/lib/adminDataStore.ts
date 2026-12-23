import {
  DEMO_CURRENT_CLIENT,
  DEMO_CURRENT_INFLUENCER,
  DEMO_DISCOVERY_CREATORS,
  DEMO_CAMPAIGNS,
  DEMO_BOOKINGS,
  DEMO_APPLICATIONS,
} from '@inf/data/mockData';
import type { Campaign, Booking, CampaignApplication } from '@inf/types';

export interface AdminClientItem {
  id: string;
  companyName: string;
  brandName: string;
  registeredUser: string;
  contactEmail: string;
  industry: string;
  billingCity: string;
  campaignsCount: number;
  totalCommittedBudget: number;
  status: 'ACTIVE' | 'SUSPENDED' | 'PENDING_VERIFICATION';
  registrationDate: string;
  lastLogin: string | null;
  isDemo: boolean;
}

export interface AdminInfluencerItem {
  id: string;
  displayName: string;
  primaryHandle: string;
  email: string;
  city: string;
  niches: string[];
  followersCountTotal: number;
  indicativeFeeMin: number;
  indicativeFeeMax: number;
  registrationDate: string;
  profileCompletionPercentage: number;
  isVerified: boolean;
  status: 'ACTIVE' | 'SUSPENDED';
  collaborationsCount: number;
  lastLogin: string | null;
  isDemo: boolean;
}

export interface AdminActivityLog {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: 'admin' | 'client' | 'influencer';
  action: string;
  target: string;
  details: string;
}

export interface VerifiedLoginRecord {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userEmail: string;
  role: 'admin' | 'client' | 'influencer';
  organizationId?: string;
  influencerId?: string;
  ipAddress?: string;
  userAgent?: string;
  verified: boolean;
}

export interface RecentRegistrationItem {
  id: string;
  accountType: 'client' | 'influencer';
  name: string;
  subtext: string;
  email: string;
  registrationDate: string;
  status: string;
  isDemo: boolean;
}

const INITIAL_CLIENTS: AdminClientItem[] = [];

const INITIAL_INFLUENCERS: AdminInfluencerItem[] = [];

const INITIAL_LOGS: AdminActivityLog[] = [];

declare global {
  // eslint-disable-next-line no-var
  var __adminClients: AdminClientItem[] | undefined;
  // eslint-disable-next-line no-var
  var __adminInfluencers: AdminInfluencerItem[] | undefined;
  // eslint-disable-next-line no-var
  var __adminLogs: AdminActivityLog[] | undefined;
  // eslint-disable-next-line no-var
  var __adminVerifiedLogins: VerifiedLoginRecord[] | undefined;
}

if (!global.__adminClients) {
  global.__adminClients = [...INITIAL_CLIENTS];
}
if (!global.__adminInfluencers) {
  global.__adminInfluencers = [...INITIAL_INFLUENCERS];
}
if (!global.__adminLogs) {
  global.__adminLogs = [...INITIAL_LOGS];
}
// Zero simulated logins: only populated by actual verified authentication events
if (!global.__adminVerifiedLogins) {
  global.__adminVerifiedLogins = [];
}

export const adminDataStore = {
  // 1. Overview metrics
  getPlatformMetrics: () => {
    const clients = global.__adminClients!;
    const influencers = global.__adminInfluencers!;
    const campaigns = DEMO_CAMPAIGNS;
    const bookings = DEMO_BOOKINGS;
    const applications = DEMO_APPLICATIONS;

    const totalCommittedBudget = campaigns.reduce((acc, c) => acc + (c.fixedBudget || 0), 0);
    const activeCollaborations = bookings.filter(
      (b) => b.status === 'in_progress' || b.status === 'confirmed'
    ).length;

    // Calculate new registrations within last 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const newClientRegistrations = clients.filter((c) => c.registrationDate >= thirtyDaysAgo).length;
    const newInfluencerRegistrations = influencers.filter((i) => i.registrationDate >= thirtyDaysAgo).length;
    const newRegistrations = newClientRegistrations + newInfluencerRegistrations;

    // Active users: accounts with status ACTIVE
    const activeClientsCount = clients.filter((c) => c.status === 'ACTIVE').length;
    const activeInfluencersCount = influencers.filter((i) => i.status === 'ACTIVE').length;
    const activeUsers = activeClientsCount + activeInfluencersCount;

    const allDeliverables = bookings.flatMap((b) => b.deliverables);
    const pendingDeliverables = allDeliverables.filter(
      (d) => d.status === 'draft_submitted' || d.status === 'client_review'
    ).length;
    const revisionDeliverables = allDeliverables.filter(
      (d) => d.status === 'revision_requested'
    ).length;
    const approvedDeliverables = allDeliverables.filter(
      (d) => d.status === 'approved' || d.status === 'completed' || d.status === 'published'
    ).length;

    return {
      totalClients: clients.length,
      totalInfluencers: influencers.length,
      newRegistrations,
      activeUsers,
      recentRegistrationsCount: clients.length + influencers.length,
      totalCampaigns: campaigns.length,
      activeCollaborations,
      totalCommittedBudget,
      totalApplications: applications.length,
      deliverablesStats: {
        total: allDeliverables.length,
        approved: approvedDeliverables,
        pendingReview: pendingDeliverables,
        inRevision: revisionDeliverables,
      },
    };
  },

  // 2. Client Management
  getClients: (): AdminClientItem[] => {
    return global.__adminClients!;
  },
  getClientById: (clientId: string): AdminClientItem | undefined => {
    return global.__adminClients!.find((c) => c.id === clientId);
  },
  toggleClientStatus: (clientId: string): AdminClientItem | null => {
    const clients = global.__adminClients!;
    const target = clients.find((c) => c.id === clientId);
    if (!target) return null;
    target.status = target.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    return target;
  },

  // 3. Influencer Management
  getInfluencers: (): AdminInfluencerItem[] => {
    return global.__adminInfluencers!;
  },
  getInfluencerById: (influencerId: string): AdminInfluencerItem | undefined => {
    return global.__adminInfluencers!.find((i) => i.id === influencerId);
  },
  toggleInfluencerVerification: (influencerId: string): AdminInfluencerItem | null => {
    const influencers = global.__adminInfluencers!;
    const target = influencers.find((i) => i.id === influencerId);
    if (!target) return null;
    target.isVerified = !target.isVerified;
    return target;
  },
  toggleInfluencerStatus: (influencerId: string): AdminInfluencerItem | null => {
    const influencers = global.__adminInfluencers!;
    const target = influencers.find((i) => i.id === influencerId);
    if (!target) return null;
    target.status = target.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    return target;
  },

  // 4. Combined Chronological Recent Registrations
  getRecentRegistrations: (): RecentRegistrationItem[] => {
    const clients = global.__adminClients!;
    const influencers = global.__adminInfluencers!;

    const clientItems: RecentRegistrationItem[] = clients.map((c) => ({
      id: c.id,
      accountType: 'client',
      name: c.companyName,
      subtext: `${c.brandName} • ${c.registeredUser}`,
      email: c.contactEmail,
      registrationDate: c.registrationDate,
      status: c.status,
      isDemo: c.isDemo,
    }));

    const influencerItems: RecentRegistrationItem[] = influencers.map((i) => ({
      id: i.id,
      accountType: 'influencer',
      name: i.displayName,
      subtext: `${i.primaryHandle} • ${i.niches.slice(0, 2).join(', ')}`,
      email: i.email,
      registrationDate: i.registrationDate,
      status: i.status,
      isDemo: i.isDemo,
    }));

    return [...clientItems, ...influencerItems].sort(
      (a, b) => new Date(b.registrationDate).getTime() - new Date(a.registrationDate).getTime()
    );
  },

  // 5. Verified Login Activity (Zero fake records; populated ONLY by verified authentication)
  getVerifiedLogins: (): VerifiedLoginRecord[] => {
    return global.__adminVerifiedLogins || [];
  },
  recordVerifiedLogin: (login: Omit<VerifiedLoginRecord, 'id' | 'timestamp' | 'verified'>): VerifiedLoginRecord => {
    const record: VerifiedLoginRecord = {
      id: `login-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      verified: true,
      ...login,
    };

    global.__adminVerifiedLogins = [record, ...(global.__adminVerifiedLogins || [])].slice(0, 50);

    // Update target client or influencer's lastLogin timestamp
    if (login.organizationId) {
      const client = global.__adminClients?.find((c) => c.id === login.organizationId);
      if (client) client.lastLogin = record.timestamp;
    }
    if (login.influencerId) {
      const influencer = global.__adminInfluencers?.find((i) => i.id === login.influencerId);
      if (influencer) influencer.lastLogin = record.timestamp;
    }

    return record;
  },

  // Campaigns across platform
  getAllCampaigns: (): Campaign[] => {
    return DEMO_CAMPAIGNS;
  },

  // Collaborations across platform
  getAllBookings: (): Booking[] => {
    return DEMO_BOOKINGS;
  },

  // Administrative audit logs
  getActivityLogs: (): AdminActivityLog[] => {
    return global.__adminLogs!;
  },
  addLog: (log: Omit<AdminActivityLog, 'id' | 'timestamp'>) => {
    const newLog: AdminActivityLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      ...log,
    };
    global.__adminLogs = [newLog, ...(global.__adminLogs || [])];
    return newLog;
  },
};
