import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: deliverableId } = await params;
    const body = await request.json();
    const {
      bookingId,
      submissionType = 'draft',
      fileUrl,
      previewUrl,
      publishedUrl,
      captionText,
    } = body;

    if (!bookingId) {
      return NextResponse.json(
        {
          success: false,
          error: 'bookingId is required to submit deliverable work.',
        },
        { status: 400 }
      );
    }

    if (!fileUrl && !previewUrl && !publishedUrl) {
      return NextResponse.json(
        {
          success: false,
          error: 'At least one file, preview link, or live publication URL must be provided.',
        },
        { status: 400 }
      );
    }

    const result = serverDataStore.submitDeliverableWork(bookingId, deliverableId, {
      submissionType,
      fileUrl,
      previewUrl,
      publishedUrl,
      captionText,
    });

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Deliverable work submitted successfully.',
        data: result.deliverable,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process deliverable submission.',
      },
      { status: 500 }
    );
  }
}

