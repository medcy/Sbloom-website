import { NextResponse } from '@inf/next-shims/server';
import { requireServerRole } from '@inf/lib/auth';
import { adminDataStore } from '@inf/lib/adminDataStore';

export async function GET() {
  const auth = await requireServerRole(['admin']);
  if (!auth.authorized) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Admin authorization required' },
      { status: auth.statusCode || 403 }
    );
  }

  const verifiedLogins = adminDataStore.getVerifiedLogins();
  return NextResponse.json({
    success: true,
    count: verifiedLogins.length,
    data: verifiedLogins,
    notice: 'Zero simulated records. Displayed records are derived strictly from verified authentication events.',
  });
}

