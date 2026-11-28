import { NextRequest, NextResponse } from 'next/server';
import { updateAppointmentStatus } from '@/lib/db';
import { AppointmentStatus } from '@/lib/types';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (!body.status) {
      return NextResponse.json({ success: false, error: 'Status is required' }, { status: 400 });
    }

    const updated = updateAppointmentStatus(id, body.status as AppointmentStatus, body.notes);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Appointment not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, appointment: updated });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error updating appointment';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
