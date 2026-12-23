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
  const targetOrgId = searchParams.get('organizationId');

  // Strict Tenant Isolation:
  // Client users cannot query proposals of another organization
  if (auth.session.role === 'client') {
    if (targetOrgId && targetOrgId !== auth.session.organizationId) {
      return NextResponse.json(
        {
          success: false,
          error: `Forbidden: You do not have access to organization "${targetOrgId}" proposals.`,
        },
        { status: 403 }
      );
    }
  }

  const orgId = auth.session.role === 'client' ? auth.session.organizationId : targetOrgId;
  const applications = serverDataStore.getApplications();

  // If scoped, only return applications for campaigns belonging to this client organization
  const filtered = orgId
    ? applications.filter((a) => {
        const campaign = serverDataStore.getCampaignById(a.campaignId);
        return campaign?.clientId === orgId;
      })
    : applications;

  return NextResponse.json({
    success: true,
    organizationId: orgId || 'ALL',
    count: filtered.length,
    data: filtered,
  });
}

