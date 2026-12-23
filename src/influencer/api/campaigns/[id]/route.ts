import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const campaign = serverDataStore.getCampaignById(id);

    if (!campaign) {
      return NextResponse.json(
        {
          success: false,
          error: `Campaign with ID '${id}' not found.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: campaign,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve campaign details.',
      },
      { status: 500 }
    );
  }
}

