import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';
import { requireServerRole } from '@inf/lib/auth';

export async function GET(request: NextRequest) {
  const auth = await requireServerRole(['influencer', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Unauthorized' },
      { status: auth.statusCode || 401 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || undefined;

    const rawApplications = serverDataStore.getApplications(status);

    // Isolation: Only return applications for the logged-in creator
    let scopedApplications = rawApplications;
    if (auth.session.role === 'influencer' && auth.session.influencerId) {
      scopedApplications = rawApplications.filter(
        (a) => a.influencerProfileId === auth.session!.influencerId
      );
    }

    return NextResponse.json({
      success: true,
      count: scopedApplications.length,
      data: scopedApplications,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve applications.',
      },
      { status: 500 }
    );
  }
}

