import { NextRequest, NextResponse } from 'next/server';
import { getNotifications, addNotification, markNotificationRead, markAllNotificationsRead } from '@/lib/db';

export async function GET() {
  try {
    const notifications = getNotifications();
    return NextResponse.json({ success: true, notifications });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error fetching notifications';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const notif = addNotification({
      title: body.title,
      message: body.message,
      category: body.category || 'system',
      targetRole: body.targetRole || 'all',
      linkId: body.linkId
    });
    return NextResponse.json({ success: true, notification: notif }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error creating notification';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    if (body.all) {
      markAllNotificationsRead();
      return NextResponse.json({ success: true, message: 'All notifications marked as read' });
    }
    if (body.id) {
      markNotificationRead(body.id);
      return NextResponse.json({ success: true, message: 'Notification marked as read' });
    }
    return NextResponse.json({ success: false, error: 'Provide id or all=true' }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error updating notification';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
