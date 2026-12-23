import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: applicationId } = await params;
    const body = await request.json();
    const { replyText } = body;

    if (!replyText || typeof replyText !== 'string' || replyText.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please provide a valid clarification reply.',
        },
        { status: 400 }
      );
    }

    const result = serverDataStore.respondToClarification(applicationId, replyText.trim());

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
      message: 'Clarification response submitted. Proposal is now under review.',
      data: result.data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process clarification response.',
      },
      { status: 500 }
    );
  }
}

