import { redirect } from 'react-router';
import { getServerSession } from '@inf/lib/auth';
import type { UserRole, UserSession } from '@inf/lib/auth.types';
import { runWithRequest } from '@inf/next-shims/requestContext';

export async function getSessionFromRequest(request: Request): Promise<UserSession | null> {
  return runWithRequest(request, () => getServerSession());
}

export async function requirePortalRole(
  request: Request,
  allowedRoles: UserRole[],
  loginRoleHint?: UserRole
): Promise<{ session: UserSession }> {
  const session = await getSessionFromRequest(request);

  if (!session) {
    const targetHint = loginRoleHint || allowedRoles[0] || 'influencer';
    throw redirect(`/auth/login?role=${targetHint}`);
  }

  if (!allowedRoles.includes(session.role)) {
    if (session.role === 'admin') {
      throw redirect('/admin/dashboard?notice=use_admin_dashboard');
    }
    if (session.role === 'client') {
      const errorCode = allowedRoles.includes('admin')
        ? 'admin_denied'
        : 'influencer_portal_restricted';
      throw redirect(`/client/dashboard?error=${errorCode}`);
    }
    const errorCode = allowedRoles.includes('admin')
      ? 'admin_denied'
      : 'client_portal_restricted';
    throw redirect(`/dashboard?error=${errorCode}`);
  }

  return { session };
}
