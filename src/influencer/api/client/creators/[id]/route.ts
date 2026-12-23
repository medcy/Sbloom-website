import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { requireServerRole } from '@inf/lib/auth';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireServerRole(['client', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Unauthorized' },
      { status: auth.statusCode || 401 }
    );
  }

  const { id } = await context.params;
  if (!id || typeof id !== 'string') {
    return NextResponse.json(
      { success: false, error: 'Creator ID is required.' },
      { status: 400 }
    );
  }

  // Derive organization identity strictly from server-side session
  const requestingOrganizationId =
    auth.session.role === 'client' ? auth.session.organizationId : undefined;

  const profile = serverDataStore.getCreatorPublicProfile(id, requestingOrganizationId);
  if (!profile) {
    return NextResponse.json(
      { success: false, error: 'Creator profile not found or unavailable.' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: profile,
  });
}
