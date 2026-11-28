import { NextRequest, NextResponse } from 'next/server';
import { getBills, createBill } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId') || undefined;

    const bills = getBills(patientId);
    return NextResponse.json({ success: true, bills });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error fetching bills';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.patientId || !body.items?.length) {
      return NextResponse.json(
        { success: false, error: 'Please select a patient and add at least one line item.' },
        { status: 400 }
      );
    }

    const res = createBill({
      patientId: body.patientId,
      appointmentId: body.appointmentId,
      prescriptionId: body.prescriptionId,
      items: body.items,
      discountPercentage: Number(body.discountPercentage) || 0,
      taxPercentage: Number(body.taxPercentage) || 5,
      paymentMethod: body.paymentMethod,
      isPaid: Boolean(body.isPaid)
    });

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      bill: res.bill,
      message: 'Invoice created successfully.'
    }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error creating invoice';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
