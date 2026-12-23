import { NextRequest, NextResponse } from '@inf/next-shims/server';
import {
  DEMO_USERS,
  SESSION_COOKIE_NAME,
  ROLE_COOKIE_NAME,
  ORG_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  getServerSession,
  signSessionToken,
  registerUserAccount,
  findRegisteredUser,
  verifyPassword,
  markUserEmailVerified,
  resetUserPassword,
  toUserSession,
} from '@inf/lib/auth';
import type { UserRole, UserSession } from '@inf/lib/auth';
import { adminDataStore } from '@inf/lib/adminDataStore';

function attachSignedSessionCookie(
  request: NextRequest,
  response: NextResponse,
  session: UserSession
) {
  const token = signSessionToken(session, SESSION_MAX_AGE_SECONDS);
  const isHttps =
    request.nextUrl.protocol === 'https:' ||
    request.headers.get('x-forwarded-proto') === 'https';

  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: token,
    path: '/',
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });

  // Ensure legacy unsigned role/org cookies are cleared
  response.cookies.set({
    name: ROLE_COOKIE_NAME,
    value: '',
    path: '/',
    maxAge: 0,
  });
  response.cookies.set({
    name: ORG_COOKIE_NAME,
    value: '',
    path: '/',
    maxAge: 0,
  });
}

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, session: null }, { status: 200 });
  }
  return NextResponse.json({ authenticated: true, session }, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const action = typeof body?.action === 'string' ? body.action : 'login';

    if (action === 'register') {
      const regRole = body?.role === 'client' ? 'client' : 'influencer';
      const result = registerUserAccount({
        name: String(body?.fullName || body?.name || ''),
        email: String(body?.email || ''),
        password: String(body?.password || ''),
        role: regRole,
        companyName: body?.companyName ? String(body.companyName) : undefined,
        handle: body?.handle ? String(body.handle) : undefined,
        city: body?.city ? String(body.city) : undefined,
      });

      if (!result.ok) {
        return NextResponse.json({ success: false, error: result.error }, { status: 400 });
      }

      const session = toUserSession(result.user);
      const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
      const userAgent = request.headers.get('user-agent') || 'Browser Client';
      adminDataStore.recordVerifiedLogin({
        userId: session.userId,
        userName: session.name,
        userEmail: session.email,
        role: session.role,
        organizationId: session.organizationId,
        influencerId: session.influencerId,
        ipAddress: ip,
        userAgent: userAgent.slice(0, 80),
      });

      const response = NextResponse.json(
        { success: true, session, message: `Account registered for ${session.name}` },
        { status: 201 }
      );
      attachSignedSessionCookie(request, response, session);
      return response;
    }

    if (action === 'verify-email') {
      const email = String(body?.email || '').trim().toLowerCase();
      const verified = email ? markUserEmailVerified(email) : null;
      const existing = verified ? toUserSession(verified) : await getServerSession();
      const role: UserRole =
        existing?.role ||
        (body?.role === 'client' ? 'client' : 'influencer');
      const session = existing || DEMO_USERS[role];

      const response = NextResponse.json(
        { success: true, session, message: 'Email verified successfully.' },
        { status: 200 }
      );
      attachSignedSessionCookie(request, response, session);
      return response;
    }

    if (action === 'forgot-password') {
      return NextResponse.json(
        { success: true, message: 'Password reset instructions prepared.' },
        { status: 200 }
      );
    }

    if (action === 'reset-password') {
      const email = String(body?.email || '').trim().toLowerCase();
      const newPassword = String(body?.password || '');
      if (email && findRegisteredUser(email)) {
        const updated = resetUserPassword(email, newPassword);
        if (!updated) {
          return NextResponse.json(
            { success: false, error: 'Password must be at least 6 characters.' },
            { status: 400 }
          );
        }
      }
      return NextResponse.json(
        { success: true, message: 'Password updated successfully.' },
        { status: 200 }
      );
    }

    // Default: login
    const role: UserRole = body?.role || 'influencer';
    if (!['admin', 'client', 'influencer'].includes(role)) {
      return NextResponse.json({ error: 'Invalid user role' }, { status: 400 });
    }

    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    let session: UserSession;
    const registered = email ? findRegisteredUser(email) : undefined;

    if (registered) {
      if (!password || !verifyPassword(password, registered.passwordSalt, registered.passwordHash)) {
        return NextResponse.json(
          { success: false, error: 'Invalid email or password.' },
          { status: 401 }
        );
      }
      if (registered.role !== role) {
        return NextResponse.json(
          {
            success: false,
            error: `This account is registered under the ${registered.role} portal.`,
          },
          { status: 403 }
        );
      }
      session = toUserSession(registered);
    } else {
      const demo = DEMO_USERS[role];
      // Preserve email customization only if it matches the demo user, otherwise issue canonical portal session
      session = demo;
    }

    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const userAgent = request.headers.get('user-agent') || 'Browser Client';

    adminDataStore.recordVerifiedLogin({
      userId: session.userId,
      userName: session.name,
      userEmail: session.email,
      role: session.role,
      organizationId: session.organizationId,
      influencerId: session.influencerId,
      ipAddress: ip,
      userAgent: userAgent.slice(0, 80),
    });

    const response = NextResponse.json(
      { success: true, session, message: `Authenticated as ${session.name}` },
      { status: 200 }
    );

    attachSignedSessionCookie(request, response, session);
    return response;
  } catch {
    return NextResponse.json({ error: 'Failed to establish session' }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'Logged out' }, { status: 200 });

  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    path: '/',
    httpOnly: true,
    maxAge: 0,
  });

  response.cookies.set({
    name: ROLE_COOKIE_NAME,
    value: '',
    path: '/',
    maxAge: 0,
  });

  response.cookies.set({
    name: ORG_COOKIE_NAME,
    value: '',
    path: '/',
    maxAge: 0,
  });

  return response;
}
