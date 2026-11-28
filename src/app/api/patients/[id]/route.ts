import { NextRequest, NextResponse } from 'next/server';
import { getPatientById, getAppointments, getPrescriptions, getBills } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const patient = getPatientById(id);
    if (!patient) {
      return NextResponse.json({ success: false, error: 'Patient not found' }, { status: 404 });
    }

    // Related database records
    const appointments = getAppointments({ patientId: id });
    const prescriptions = getPrescriptions(id);
    const bills = getBills(id);

    return NextResponse.json({
      success: true,
      patient,
      relationships: {
        appointments,
        prescriptions,
        bills
      }
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error fetching patient details';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
