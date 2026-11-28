import { NextRequest, NextResponse } from 'next/server';
import { updateBillPayment } from '@/lib/db';
import { PaymentMethod } from '@/lib/types';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const paymentMethod = (body.paymentMethod as PaymentMethod) || 'Credit-Card';
    const updated = updateBillPayment(id, paymentMethod);

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Bill not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, bill: updated, message: 'Payment recorded successfully.' });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error updating bill payment';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
