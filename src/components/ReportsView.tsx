'use client';

import React from 'react';
import { HospitalStats, Department, Doctor, Appointment, Bill, Patient } from '@/lib/types';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar, 
  Download, 
  PieChart, 
  Activity, 
  HeartPulse,
  Layers
} from 'lucide-react';

interface ReportsViewProps {
  stats: HospitalStats;
  departments: Department[];
  doctors: Doctor[];
  appointments: Appointment[];
  bills: Bill[];
  patients: Patient[];
}

export default function ReportsView({
  stats,
  departments,
  doctors,
  appointments,
  bills,
  patients
}: ReportsViewProps) {
  // Department workload
  const departmentStats = departments.map(dep => {
    const appts = appointments.filter(a => a.departmentName.toLowerCase() === dep.name.toLowerCase());
    const docCount = doctors.filter(d => d.departmentId === dep.id).length;
    return {
      name: dep.name,
      appointments: appts.length,
      doctors: docCount,
      percent: appointments.length > 0 ? Math.round((appts.length / appointments.length) * 100) : 0
    };
  });

  // Revenue breakdown
  const categoryRevenue = {
    Consultation: 0,
    'Lab Test': 0,
    Procedure: 0,
    Medication: 0,
    'Room Charge': 0
  };

  bills.forEach(b => {
    if (b.status === 'Paid') {
      b.items.forEach(it => {
        if (it.category in categoryRevenue) {
          (categoryRevenue as any)[it.category] += it.total;
        }
      });
    }
  });

  const totalRev = stats.totalRevenue || 1;

  // Blood group breakdown
  const bloodGroups: Record<string, number> = {};
  patients.forEach(p => {
    bloodGroups[p.bloodGroup] = (bloodGroups[p.bloodGroup] || 0) + 1;
  });

  const handleExportCSV = () => {
    const headers = ['Report Category', 'Metric', 'Value'];
    const rows = [
      ['Financial', 'Total Settled Revenue', `$${stats.totalRevenue}`],
      ['Financial', 'Pending Invoices Amount', `$${stats.pendingRevenue}`],
      ['Clinical', 'Total Registered Patients', stats.totalPatients],
      ['Clinical', 'Total Appointments', stats.totalAppointments],
      ['Clinical', 'Completed Appointments', stats.completedAppointments],
      ['Clinical', 'Prescriptions Issued', stats.totalPrescriptions],
      ...departmentStats.map(d => ['Department Workload', d.name, `${d.appointments} appointments`]),
      ...Object.entries(bloodGroups).map(([bg, cnt]) => ['Blood Group Registry', bg, `${cnt} patients`])
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `hospital_executive_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-blue-600" />
            <span>Hospital Operations & Financial Analytics</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Executive operational reporting, revenue source analysis, and departmental patient load.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors shrink-0"
        >
          <Download className="w-4 h-4 text-blue-600" />
          <span>Export Full CSV Audit</span>
        </button>
      </div>

      {/* Top 3 Metric Summary Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-3xl shadow-lg space-y-2">
          <span className="text-xs font-bold text-blue-200 uppercase tracking-wider">Gross Clinical Revenue</span>
          <div className="text-3xl font-black">${stats.totalRevenue.toLocaleString()}</div>
          <p className="text-[11px] text-blue-200/80">From completed consultations, pharmacy, and diagnostic labs.</p>
        </div>

        <div className="p-5 bg-gradient-to-br from-emerald-900 to-teal-950 text-white rounded-3xl shadow-lg space-y-2">
          <span className="text-xs font-bold text-emerald-200 uppercase tracking-wider">Appointment Throughput</span>
          <div className="text-3xl font-black">{stats.completedAppointments} / {stats.totalAppointments}</div>
          <p className="text-[11px] text-emerald-200/80">
            {stats.totalAppointments > 0 ? Math.round((stats.completedAppointments / stats.totalAppointments) * 100) : 0}% successful patient consultation completion rate.
          </p>
        </div>

        <div className="p-5 bg-gradient-to-br from-purple-900 to-indigo-950 text-white rounded-3xl shadow-lg space-y-2">
          <span className="text-xs font-bold text-purple-200 uppercase tracking-wider">Active Patient Base</span>
          <div className="text-3xl font-black">{stats.totalPatients} Patients</div>
          <p className="text-[11px] text-purple-200/80">Covered across {departments.length} hospital specialist departments.</p>
        </div>
      </div>

      {/* Department Breakdown & Revenue Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Workload */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <span className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              Department Appointment Share
            </span>
            <span className="text-xs text-gray-400">{appointments.length} Total</span>
          </div>

          <div className="space-y-3">
            {departmentStats.map((dep) => (
              <div key={dep.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-800">{dep.name}</span>
                  <span className="text-gray-500 font-medium">
                    {dep.appointments} appts ({dep.percent}%) • {dep.doctors} Doctors
                  </span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(8, dep.percent)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Sources Breakdown */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <span className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              Settled Revenue By Service Stream
            </span>
            <span className="text-xs font-bold text-emerald-700">${stats.totalRevenue}</span>
          </div>

          <div className="space-y-3">
            {Object.entries(categoryRevenue).map(([cat, amount]) => {
              const perc = Math.round((amount / totalRev) * 100);
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-gray-800">{cat} Services</span>
                    <span className="text-gray-900 font-bold">${amount} ({perc}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(5, perc)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Blood Group Demographics & Doctor Productivity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blood Group Demographics */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 space-y-4">
          <span className="text-sm font-bold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100">
            <HeartPulse className="w-4 h-4 text-rose-600" />
            Patient Blood Group Demographics
          </span>

          <div className="grid grid-cols-4 gap-3">
            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => {
              const count = bloodGroups[bg] || 0;
              return (
                <div key={bg} className="p-3 bg-rose-50/60 rounded-2xl border border-rose-100 text-center">
                  <span className="text-xs font-black text-rose-700 block">{bg}</span>
                  <div className="text-lg font-black text-gray-900 mt-0.5">{count}</div>
                  <span className="text-[10px] text-gray-400">Patients</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Doctor Consultation Breakdown */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 space-y-4">
          <span className="text-sm font-bold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100">
            <Activity className="w-4 h-4 text-indigo-600" />
            Specialist Doctor Consultations
          </span>

          <div className="space-y-2">
            {doctors.map(doc => {
              const docAppts = appointments.filter(a => a.doctorId === doc.id).length;
              return (
                <div key={doc.id} className="p-2.5 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <img src={doc.avatar} alt={doc.name} className="w-8 h-8 rounded-lg object-cover" />
                    <div>
                      <span className="font-bold text-gray-900 block">{doc.name}</span>
                      <span className="text-[10px] text-gray-500">{doc.specialization}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-indigo-700">{docAppts} Appointments</span>
                    <span className="text-[10px] text-gray-400 block">${doc.consultationFee} / session</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
