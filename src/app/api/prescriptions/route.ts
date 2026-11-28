import { NextRequest, NextResponse } from 'next/server';
import { getPrescriptions, createPrescription } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId') || undefined;

    const prescriptions = getPrescriptions(patientId);
    return NextResponse.json({ success: true, prescriptions });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error fetching prescriptions';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.appointmentId || !body.patientId || !body.doctorId || !body.diagnosis || !body.medicines?.length) {
      return NextResponse.json(
        { success: false, error: 'Please provide appointment, patient, doctor, diagnosis, and at least one medication.' },
        { status: 400 }
      );
    }

    const res = createPrescription({
      appointmentId: body.appointmentId,
      patientId: body.patientId,
      doctorId: body.doctorId,
      diagnosis: body.diagnosis,
      symptoms: Array.isArray(body.symptoms) ? body.symptoms : (body.symptoms ? [body.symptoms] : []),
      medicines: body.medicines,
      labTestsRecommended: body.labTestsRecommended || [],
      generalAdvice: body.generalAdvice || ''
    });

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      prescription: res.prescription,
      message: 'Prescription recorded successfully.'
    }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error creating prescription';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
