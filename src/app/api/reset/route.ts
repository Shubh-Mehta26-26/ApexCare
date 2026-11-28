import { NextResponse } from 'next/server';
import { resetHospitalDatabase } from '@/lib/db';

export async function POST() {
  try {
    const data = resetHospitalDatabase();
    return NextResponse.json({
      success: true,
      message: 'Hospital database restored to initial clinical seed state.',
      patients: data.patients.length,
      appointments: data.appointments.length
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error resetting database';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
