import { NextRequest, NextResponse } from 'next/server';
import { getPatients, createPatient } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q')?.toLowerCase();

    let patients = getPatients();
    if (query) {
      patients = patients.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query) ||
        p.phone.includes(query) ||
        p.email.toLowerCase().includes(query)
      );
    }

    return NextResponse.json({ success: true, patients });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error fetching patients';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.name || !body.age || !body.gender || !body.bloodGroup || !body.phone) {
      return NextResponse.json(
        { success: false, error: 'Please provide all required patient information.' },
        { status: 400 }
      );
    }

    const newPatient = createPatient({
      name: body.name.trim(),
      age: Number(body.age),
      gender: body.gender,
      bloodGroup: body.bloodGroup,
      phone: body.phone.trim(),
      email: body.email?.trim() || '',
      address: body.address?.trim() || '',
      emergencyContact: {
        name: body.emergencyContactName || 'Family Member',
        relationship: body.emergencyContactRelation || 'Relative',
        phone: body.emergencyContactPhone || body.phone
      },
      medicalHistory: Array.isArray(body.medicalHistory) 
        ? body.medicalHistory 
        : (body.medicalHistory ? [body.medicalHistory] : []),
      allergies: Array.isArray(body.allergies) 
        ? body.allergies 
        : (body.allergies ? [body.allergies] : []),
      insuranceProvider: body.insuranceProvider || '',
      insurancePolicyNumber: body.insurancePolicyNumber || ''
    });

    return NextResponse.json({
      success: true,
      patient: newPatient,
      message: 'Patient registered successfully.'
    }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error registering patient';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
