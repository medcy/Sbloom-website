import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';
import { requireServerRole } from '@inf/lib/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireServerRole(['influencer', 'client', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Unauthorized' },
      { status: auth.statusCode || 401 }
    );
  }

  try {
    const { id: bookingId } = await params;
    const booking = serverDataStore.getBookingById(bookingId);

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          error: `Collaboration booking '${bookingId}' not found.`,
        },
        { status: 404 }
      );
    }

    // Strict IDOR Prevention / Tenant & Creator Isolation
    if (auth.session.role === 'influencer' && booking.influencerProfileId !== auth.session.influencerId) {
      return NextResponse.json(
        { success: false, error: 'Forbidden: You do not own this collaboration booking' },
        { status: 403 }
      );
    }

    if (auth.session.role === 'client' && booking.clientId !== auth.session.organizationId) {
      return NextResponse.json(
        { success: false, error: 'Forbidden: Your organization does not own this collaboration' },
        { status: 403 }
      );
    }

    const performance = serverDataStore.getPerformance();
    const trackingAsset = performance.trackingAssets.find((t) => t.bookingId === bookingId);
    const earnings = serverDataStore.getEarnings();
    const payments = earnings.records.filter((p) => p.bookingId === bookingId);

    return NextResponse.json({
      success: true,
      data: {
        booking,
        trackingAsset: trackingAsset || null,
        payments,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve collaboration booking details.',
      },
      { status: 500 }
    );
  }
}

