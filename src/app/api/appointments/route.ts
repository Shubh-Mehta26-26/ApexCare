import { NextRequest, NextResponse } from 'next/server';
import { getAppointments, createAppointment } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get('doctorId') || undefined;
    const patientId = searchParams.get('patientId') || undefined;
    const date = searchParams.get('date') || undefined;

    const appointments = getAppointments({ doctorId, patientId, date });
    return NextResponse.json({ success: true, appointments });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error fetching appointments';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.patientId || !body.doctorId || !body.date || !body.timeSlot || !body.reason) {
      return NextResponse.json(
        { success: false, error: 'Please provide patient, doctor, date, time slot, and reason.' },
        { status: 400 }
      );
    }

    const res = createAppointment({
      patientId: body.patientId,
      doctorId: body.doctorId,
      date: body.date,
      timeSlot: body.timeSlot,
      reason: body.reason,
      notes: body.notes
    });

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      appointment: res.appointment,
      message: 'Appointment scheduled successfully.'
    }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error scheduling appointment';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
