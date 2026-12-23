import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';
import { requireServerRole } from '@inf/lib/auth';

export async function GET() {
  const auth = await requireServerRole(['influencer', 'admin']);
  if (!auth.authorized) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.statusCode || 403 });
  }

  try {
    const profile = serverDataStore.getProfile();
    return NextResponse.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve influencer profile.',
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const auth = await requireServerRole(['influencer', 'admin']);
  if (!auth.authorized) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.statusCode || 403 });
  }
  try {
    const body = await request.json();

    // Validate fields if needed
    const updated = serverDataStore.updateProfile(body);

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully.',
      data: updated,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Invalid request payload or server error.',
      },
      { status: 400 }
    );
  }
}

