import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { requireServerRole } from '@inf/lib/auth';
import { adminDataStore } from '@inf/lib/adminDataStore';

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
  // Client users can ONLY access campaigns belonging to their active organization
  if (auth.session.role === 'client') {
    if (targetOrgId && targetOrgId !== auth.session.organizationId) {
      return NextResponse.json(
        {
          success: false,
          error: `Forbidden: You do not have active membership in organization "${targetOrgId}". Client-to-client data access is strictly prevented.`,
        },
        { status: 403 }
      );
    }
  }

  const effectiveOrgId = auth.session.role === 'client' ? auth.session.organizationId : targetOrgId;
  const allCampaigns = adminDataStore.getAllCampaigns();

  // If scoped to an organization, filter strictly by that organization
  const scopedCampaigns = effectiveOrgId
    ? allCampaigns.filter((c) => c.clientId === effectiveOrgId)
    : allCampaigns;

  return NextResponse.json({
    success: true,
    organizationId: effectiveOrgId || 'ALL',
    count: scopedCampaigns.length,
    data: scopedCampaigns,
  });
}

