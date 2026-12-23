import { NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';
import { requireServerRole } from '@inf/lib/auth';

export async function GET() {
  const auth = await requireServerRole(['influencer', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json({ success: false, error: auth.error || 'Unauthorized' }, { status: auth.statusCode || 401 });
  }

  try {
    const rawEarnings = serverDataStore.getEarnings();

    // Data Isolation: If an influencer is logged in, only return payment records for their bookings
    let scopedRecords = rawEarnings.records;
    if (auth.session.role === 'influencer' && auth.session.influencerId) {
      scopedRecords = rawEarnings.records.filter((r) => {
        const booking = serverDataStore.getBookingById(r.bookingId);
        return booking?.influencerProfileId === auth.session!.influencerId;
      });
    }

    const earningsData = {
      ...rawEarnings,
      records: scopedRecords,
    };

    return NextResponse.json({
      success: true,
      data: earningsData,
      notice:
        'Payment processing method is an OPEN business decision; no escrow, platform-held funds, or automatic payouts are assumed.',
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve earnings and payment records.',
      },
      { status: 500 }
    );
  }
}

