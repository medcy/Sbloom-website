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

  const metrics = adminDataStore.getPlatformMetrics();
  const logs = adminDataStore.getActivityLogs();

  return NextResponse.json({
    success: true,
    data: {
      metrics,
      logs,
    },
  });
}

