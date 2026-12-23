import { NextResponse } from '@inf/next-shims/server';
import { requireServerRole } from '@inf/lib/auth';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function GET() {
  const auth = await requireServerRole(['client', 'admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Unauthorized' },
      { status: auth.statusCode || 401 }
    );
  }

  const creators = serverDataStore.getDiscoveryCreators();
  return NextResponse.json({
    success: true,
    count: creators.length,
    data: creators,
  });
}
