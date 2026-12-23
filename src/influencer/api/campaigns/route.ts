import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || undefined;
    const industry = searchParams.get('industry') || undefined;
    const format = searchParams.get('format') || undefined;
    const minFee = searchParams.get('minFee') ? Number(searchParams.get('minFee')) : undefined;
    const maxFee = searchParams.get('maxFee') ? Number(searchParams.get('maxFee')) : undefined;

    const campaigns = serverDataStore.getCampaigns({
      query,
      industry,
      format,
      minFee,
      maxFee,
    });

    return NextResponse.json({
      success: true,
      count: campaigns.length,
      data: campaigns,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve campaigns.',
      },
      { status: 500 }
    );
  }
}

