import { NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';
import { requireServerRole } from '@inf/lib/auth';

export async function GET() {
  const auth = await requireServerRole(['influencer', 'admin']);
  if (!auth.authorized && auth.session) {
    return NextResponse.json({ success: false, error: auth.error }, { status: 403 });
  }
  try {
    const performanceData = serverDataStore.getPerformance();

    return NextResponse.json({
      success: true,
      data: performanceData,
      notice:
        'Compensation Independence: Fixed creator fees are tied strictly to completed agreed deliverables and are independent of traffic volume or conversion quotas.',
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve performance and attribution data.',
      },
      { status: 500 }
    );
  }
}

