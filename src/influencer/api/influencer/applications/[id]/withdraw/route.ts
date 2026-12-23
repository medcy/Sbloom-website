import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: applicationId } = await params;
    const body = await request.json();
    const { reason = 'Creator withdrew proposal before client selection.' } = body;

    const result = serverDataStore.withdrawApplication(applicationId, reason);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Proposal withdrawn successfully.',
      data: result.data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process application withdrawal.',
      },
      { status: 500 }
    );
  }
}

