import { NextRequest, NextResponse } from '@inf/next-shims/server';
import { serverDataStore } from '@inf/lib/serverDataStore';

export async function GET() {
  try {
    const notifications = serverDataStore.getNotifications();

    return NextResponse.json({
      success: true,
      count: notifications.length,
      unreadCount: notifications.filter((n) => !n.isRead).length,
      data: notifications,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to retrieve notifications.',
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { id } = body;

    serverDataStore.markNotificationRead(id);

    return NextResponse.json({
      success: true,
      message: id ? `Notification '${id}' marked as read.` : 'All notifications marked as read.',
      data: serverDataStore.getNotifications(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update notification state.',
      },
      { status: 500 }
    );
  }
}

