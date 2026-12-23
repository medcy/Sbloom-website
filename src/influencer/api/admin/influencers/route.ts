import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { requireServerRole } from '@inf/lib/auth';
import { adminDataStore } from '@inf/lib/adminDataStore';

export async function GET() {
  const auth = await requireServerRole(['admin']);
  if (!auth.authorized) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Admin authorization required' },
      { status: auth.statusCode || 403 }
    );
  }

  const influencers = adminDataStore.getInfluencers();
  return NextResponse.json({
    success: true,
    count: influencers.length,
    data: influencers,
  });
}

export async function PATCH(request: NextRequest) {
  const auth = await requireServerRole(['admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Admin authorization required' },
      { status: auth.statusCode || 403 }
    );
  }

  try {
    const body = await request.json();
    const { influencerId, action } = body;

    if (!influencerId) {
      return NextResponse.json({ success: false, error: 'influencerId is required' }, { status: 400 });
    }

    if (action === 'toggle_verification') {
      const updated = adminDataStore.toggleInfluencerVerification(influencerId);
      if (!updated) {
        return NextResponse.json({ success: false, error: 'Influencer not found' }, { status: 404 });
      }

      adminDataStore.addLog({
        actor: auth.session.name,
        actorRole: 'admin',
        action: 'INFLUENCER_VERIFICATION_TOGGLED',
        target: updated.displayName,
        details: `Creator verification badge set to ${updated.isVerified ? 'VERIFIED' : 'UNVERIFIED'} by administrator.`,
      });

      return NextResponse.json({
        success: true,
        message: `Creator ${updated.displayName} verification set to ${updated.isVerified ? 'VERIFIED' : 'UNVERIFIED'}`,
        data: updated,
      });
    }

    if (action === 'toggle_status') {
      const updated = adminDataStore.toggleInfluencerStatus(influencerId);
      if (!updated) {
        return NextResponse.json({ success: false, error: 'Influencer not found' }, { status: 404 });
      }

      adminDataStore.addLog({
        actor: auth.session.name,
        actorRole: 'admin',
        action: 'INFLUENCER_STATUS_TOGGLED',
        target: updated.displayName,
        details: `Creator status set to ${updated.status} by administrator.`,
      });

      return NextResponse.json({
        success: true,
        message: `Creator ${updated.displayName} status set to ${updated.status}`,
        data: updated,
      });
    }

    return NextResponse.json({ success: false, error: 'Unsupported action' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update influencer' }, { status: 500 });
  }
}

