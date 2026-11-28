import { NextResponse } from 'next/server';
import { getDoctors, getDepartments } from '@/lib/db';

export async function GET() {
  try {
    const doctors = getDoctors();
    const departments = getDepartments();
    return NextResponse.json({ success: true, doctors, departments });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error fetching doctors';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
