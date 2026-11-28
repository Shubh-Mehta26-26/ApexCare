import { NextResponse } from 'next/server';
import { getHospitalStats, getDepartments, getDoctors, getAppointments, getBills, getPatients } from '@/lib/db';

export async function GET() {
  try {
    const stats = getHospitalStats();
    const departments = getDepartments();
    const doctors = getDoctors();
    const appointments = getAppointments();
    const bills = getBills();
    const patients = getPatients();

    // Department breakdown
    const departmentBreakdown = departments.map(dep => {
      const apptCount = appointments.filter(a => a.departmentName.toLowerCase() === dep.name.toLowerCase()).length;
      const docCount = doctors.filter(d => d.departmentId === dep.id).length;
      return {
        id: dep.id,
        name: dep.name,
        appointmentsCount: apptCount,
        doctorsCount: docCount
      };
    });

    // Blood group inventory/breakdown
    const bloodGroupDistribution: Record<string, number> = {};
    patients.forEach(p => {
      bloodGroupDistribution[p.bloodGroup] = (bloodGroupDistribution[p.bloodGroup] || 0) + 1;
    });

    // Recent revenue by category
    const revenueByCategory = {
      Consultation: 0,
      Procedure: 0,
      'Lab Test': 0,
      Medication: 0,
      'Room Charge': 0
    };

    bills.forEach(b => {
      if (b.status === 'Paid') {
        b.items.forEach(it => {
          if (it.category in revenueByCategory) {
            revenueByCategory[it.category] += it.total;
          }
        });
      }
    });

    return NextResponse.json({
      success: true,
      stats,
      departmentBreakdown,
      bloodGroupDistribution,
      revenueByCategory
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error generating reports';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
