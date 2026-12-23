import { NextRequest, NextResponse } from '@inf/next-shims/server';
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

  const clients = adminDataStore.getClients();
  return NextResponse.json({
    success: true,
    count: clients.length,
    data: clients,
  });
}

export async function PATCH(request: NextRequest) {
  const auth = await requireServerRole(['admin']);
  if (!auth.authorized || !auth.session) {
    return NextResponse.json(
      { success: false, error: auth.error || 'Admin authorization required' },
      { status: auth.statusCode || 403 }
    );
  }

  try {
    const body = await request.json();
    const { clientId, action } = body;

    if (!clientId) {
      return NextResponse.json({ success: false, error: 'clientId is required' }, { status: 400 });
    }

    if (action === 'toggle_status') {
      const updated = adminDataStore.toggleClientStatus(clientId);
      if (!updated) {
        return NextResponse.json({ success: false, error: 'Client not found' }, { status: 404 });
      }

      adminDataStore.addLog({
        actor: auth.session.name,
        actorRole: 'admin',
        action: 'CLIENT_STATUS_TOGGLED',
        target: updated.companyName,
        details: `Organization status set to ${updated.status} by administrator.`,
      });

      return NextResponse.json({
        success: true,
        message: `Client ${updated.companyName} status set to ${updated.status}`,
        data: updated,
      });
    }

    return NextResponse.json({ success: false, error: 'Unsupported action' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update client' }, { status: 500 });
  }
}

