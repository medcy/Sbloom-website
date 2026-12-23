import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { requireServerRole } from '@inf/lib/auth';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function GET(request: NextRequest) {
  const auth = await requireServerRole(['client', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Unauthorized' },
      { status: auth.statusCode || 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const creatorId = searchParams.get('creatorId') || undefined;
  const requestedOrgId = searchParams.get('organizationId') || undefined;

  // Strict Client-to-Client Isolation
  if (auth.session.role === 'client') {
    if (requestedOrgId && requestedOrgId !== auth.session.organizationId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Forbidden: You cannot view invitations for another organization.',
        },
        { status: 403 }
      );
    }
  }

  const effectiveOrgId =
    auth.session.role === 'client' ? auth.session.organizationId : requestedOrgId;

  const invitations = serverDataStore.getClientInvitations(effectiveOrgId, creatorId);
  return NextResponse.json({
    success: true,
    count: invitations.length,
    data: invitations,
  });
}

export async function POST(request: NextRequest) {
  const auth = await requireServerRole(['client', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Unauthorized' },
      { status: auth.statusCode || 401 }
    );
  }

  try {
    const body = await request.json();
    const { campaignId, creatorId, note, organizationId: bodyOrgId } = body || {};

    if (!campaignId || !creatorId) {
      return NextResponse.json(
        { success: false, error: 'Both campaignId and creatorId are required.' },
        { status: 400 }
      );
    }

    // Never trust browser-supplied organizationId for client users
    const effectiveOrgId =
      auth.session.role === 'client'
        ? auth.session.organizationId
        : bodyOrgId || auth.session.organizationId;

    if (!effectiveOrgId) {
      return NextResponse.json(
        { success: false, error: 'Active organization membership is required to send invitations.' },
        { status: 403 }
      );
    }

    const result = serverDataStore.createCampaignInvitation({
      organizationId: effectiveOrgId,
      campaignId: String(campaignId),
      creatorId: String(creatorId),
      sentByUserId: auth.session.userId,
      note: typeof note === 'string' ? note : undefined,
    });

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: result.statusCode }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: `Invitation dispatched to ${result.data?.creatorName} for "${result.data?.campaignTitle}".`,
        data: result.data,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid invitation request payload.' },
      { status: 400 }
    );
  }
}
