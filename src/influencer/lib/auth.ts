import crypto from 'node:crypto';
import { cookies } from '@inf/next-shims/headers';
import type { UserRole, UserSession } from './auth.types';

export type { UserRole, UserSession };

export const SESSION_COOKIE_NAME = 'platform_session';
export const ROLE_COOKIE_NAME = 'auth_role';
export const ORG_COOKIE_NAME = 'auth_org_id';
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export const DEMO_USERS: Record<UserRole, UserSession> = {
  client: {
    userId: 'usr-finledger-01',
    name: 'FinLedger Business',
    email: 'business@finledger.in',
    role: 'client',
    organizationId: 'client-finledger',
  },
  influencer: {
    userId: 'usr-aanya-01',
    name: 'Aanya Sharma',
    email: 'aanya@creatorstudio.in',
    role: 'influencer',
    influencerId: 'inf-aanya-01',
  },
  admin: {
    userId: 'usr-admin-01',
    name: 'Platform Admin',
    email: 'admin@sbloom.in',
    role: 'admin',
  },
};

export interface RegisteredUserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  influencerId?: string;
  passwordSalt: string;
  passwordHash: string;
  emailVerified: boolean;
  companyName?: string;
  handle?: string;
  city?: string;
  createdAt: string;
}

declare global {
  // eslint-disable-next-line no-var
  var __sbloomAuthSecret: string | undefined;
  // eslint-disable-next-line no-var
  var __sbloomRegisteredUsers: Map<string, RegisteredUserRecord> | undefined;
}

function getAuthSecret(): string {
  const envSecret =
    process.env.INFLUENCER_AUTH_SECRET || process.env.SESSION_SECRET;
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (!global.__sbloomAuthSecret) {
    global.__sbloomAuthSecret = crypto.randomBytes(32).toString('hex');
  }
  return global.__sbloomAuthSecret;
}

function getUserRegistry(): Map<string, RegisteredUserRecord> {
  if (!global.__sbloomRegisteredUsers) {
    global.__sbloomRegisteredUsers = new Map<string, RegisteredUserRecord>();
  }
  return global.__sbloomRegisteredUsers;
}

export function hashPassword(password: string, existingSalt?: string): { salt: string; hash: string } {
  const salt = existingSalt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

export function verifyPassword(password: string, salt: string, storedHash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const target = Buffer.from(storedHash, 'hex');
  if (derived.length !== target.length) return false;
  return crypto.timingSafeEqual(derived, target);
}

export function registerUserAccount(input: {
  name: string;
  email: string;
  password: string;
  role: 'client' | 'influencer';
  companyName?: string;
  handle?: string;
  city?: string;
}): { ok: true; user: RegisteredUserRecord } | { ok: false; error: string } {
  const normalizedEmail = input.email.trim().toLowerCase();
  if (!normalizedEmail || !input.password || input.password.length < 6) {
    return { ok: false, error: 'Valid email and password (minimum 6 characters) are required.' };
  }
  const registry = getUserRegistry();
  if (registry.has(normalizedEmail)) {
    return { ok: false, error: 'An account with this email already exists. Please sign in.' };
  }

  const slug = normalizedEmail.replace(/[^a-z0-9]/g, '').slice(0, 12) || 'user';
  const suffix = crypto.randomBytes(3).toString('hex');
  const { salt, hash } = hashPassword(input.password);

  const record: RegisteredUserRecord = {
    id: `usr-${slug}-${suffix}`,
    name: input.name.trim() || input.companyName?.trim() || normalizedEmail.split('@')[0],
    email: normalizedEmail,
    role: input.role,
    organizationId: input.role === 'client' ? `client-${slug}-${suffix}` : undefined,
    influencerId: input.role === 'influencer' ? `inf-${slug}-${suffix}` : undefined,
    passwordSalt: salt,
    passwordHash: hash,
    emailVerified: false,
    companyName: input.companyName?.trim(),
    handle: input.handle?.trim(),
    city: input.city?.trim(),
    createdAt: new Date().toISOString(),
  };

  registry.set(normalizedEmail, record);
  return { ok: true, user: record };
}

export function markUserEmailVerified(email: string): RegisteredUserRecord | null {
  const registry = getUserRegistry();
  const record = registry.get(email.trim().toLowerCase());
  if (!record) return null;
  record.emailVerified = true;
  return record;
}

export function resetUserPassword(email: string, newPassword: string): boolean {
  const registry = getUserRegistry();
  const record = registry.get(email.trim().toLowerCase());
  if (!record || newPassword.length < 6) return false;
  const { salt, hash } = hashPassword(newPassword);
  record.passwordSalt = salt;
  record.passwordHash = hash;
  return true;
}

export function findRegisteredUser(email: string): RegisteredUserRecord | undefined {
  return getUserRegistry().get(email.trim().toLowerCase());
}

export function toUserSession(record: RegisteredUserRecord): UserSession {
  return {
    userId: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    organizationId: record.organizationId,
    influencerId: record.influencerId,
  };
}

interface SignedTokenPayload extends UserSession {
  iat: number;
  exp: number;
}

export function signSessionToken(session: UserSession, ttlSeconds = SESSION_MAX_AGE_SECONDS): string {
  const now = Date.now();
  const payload: SignedTokenPayload = {
    userId: session.userId,
    name: session.name,
    email: session.email,
    role: session.role,
    ...(session.organizationId ? { organizationId: session.organizationId } : {}),
    ...(session.influencerId ? { influencerId: session.influencerId } : {}),
    iat: now,
    exp: now + ttlSeconds * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): UserSession | null {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;

  const encodedPayload = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encodedPayload)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as SignedTokenPayload;

    if (!parsed || typeof parsed.exp !== 'number' || parsed.exp <= Date.now()) {
      return null;
    }
    if (
      parsed.role !== 'client' &&
      parsed.role !== 'influencer' &&
      parsed.role !== 'admin'
    ) {
      return null;
    }
    if (!parsed.userId || !parsed.email) {
      return null;
    }

    return {
      userId: parsed.userId,
      name: parsed.name || parsed.email,
      email: parsed.email,
      role: parsed.role,
      organizationId: parsed.organizationId,
      influencerId: parsed.influencerId,
    };
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<UserSession | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
    return verifySessionToken(sessionCookie?.value);
  } catch {
    return null;
  }
}

export async function requireServerRole(allowedRoles: UserRole[]): Promise<{
  authorized: boolean;
  session?: UserSession;
  error?: string;
  statusCode?: number;
}> {
  const session = await getServerSession();

  if (!session) {
    return {
      authorized: false,
      error: 'Authentication required. Please sign in to continue.',
      statusCode: 401,
    };
  }

  if (!allowedRoles.includes(session.role)) {
    return {
      authorized: false,
      error: `Forbidden: Your account role (${session.role}) does not have permission for this resource.`,
      statusCode: 403,
    };
  }

  return {
    authorized: true,
    session,
  };
}

export async function requireOrganizationAccess(organizationId: string): Promise<{
  authorized: boolean;
  session?: UserSession;
  error?: string;
  statusCode?: number;
}> {
  const session = await getServerSession();

  if (!session) {
    return {
      authorized: false,
      error: 'Authentication required.',
      statusCode: 401,
    };
  }

  if (session.role === 'admin') {
    return { authorized: true, session };
  }

  if (session.role !== 'client') {
    return {
      authorized: false,
      error: 'Forbidden: Only client organization members can access client resources.',
      statusCode: 403,
    };
  }

  if (!session.organizationId || session.organizationId !== organizationId) {
    return {
      authorized: false,
      error: 'Forbidden: You do not belong to the requested organization.',
      statusCode: 403,
    };
  }

  return { authorized: true, session };
}

export async function requireInfluencerAccess(influencerProfileId: string): Promise<{
  authorized: boolean;
  session?: UserSession;
  error?: string;
  statusCode?: number;
}> {
  const session = await getServerSession();

  if (!session) {
    return {
      authorized: false,
      error: 'Authentication required.',
      statusCode: 401,
    };
  }

  if (session.role === 'admin') {
    return { authorized: true, session };
  }

  if (session.role !== 'influencer') {
    return {
      authorized: false,
      error: 'Forbidden: Only influencer accounts can access this creator workspace resource.',
      statusCode: 403,
    };
  }

  if (!session.influencerId || session.influencerId !== influencerProfileId) {
    return {
      authorized: false,
      error: 'Forbidden: You cannot modify another creator profile.',
      statusCode: 403,
    };
  }

  return { authorized: true, session };
}
