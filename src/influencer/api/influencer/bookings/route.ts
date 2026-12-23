import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';
import { requireServerRole } from '@inf/lib/auth';

export async function GET() {
  const auth = await requireServerRole(['influencer', 'client', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Unauthorized' },
      { status: auth.statusCode || 401 }
    );
  }

  try {
    const rawBookings = serverDataStore.getBookings();

    // Data Isolation: Filter strictly by tenant / creator ownership
    let scopedBookings = rawBookings;
    if (auth.session.role === 'influencer' && auth.session.influencerId) {
      scopedBookings = rawBookings.filter(
        (b) => b.influencerProfileId === auth.session!.influencerId
      );
    } else if (auth.session.role === 'client' && auth.session.organizationId) {
      scopedBookings = rawBookings.filter(
        (b) => b.clientId === auth.session!.organizationId
      );
    }

    return NextResponse.json({
      success: true,
      count: scopedBookings.length,
      data: scopedBookings,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve collaboration bookings.',
      },
      { status: 500 }
    );
  }
}

