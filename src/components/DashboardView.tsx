'use client';

import React from 'react';
import { 
  Users, 
  Calendar, 
  FileText, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  ArrowUpRight, 
  TrendingUp,
  HeartPulse,
  Activity,
  Stethoscope
} from 'lucide-react';
import { Patient, Doctor, Appointment, Prescription, Bill, HospitalStats } from '@/lib/types';

interface DashboardViewProps {
  stats: HospitalStats;
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  bills: Bill[];
  onOpenPatientModal: () => void;
  onOpenAppointmentModal: () => void;
  onOpenBillingModal: () => void;
  onOpenPrescriptionModal: () => void;
  onUpdateAppointmentStatus: (id: string, status: any) => void;
  onSelectPatient: (patientId: string) => void;
}

export default function DashboardView({
  stats,
  patients,
  doctors,
  appointments,
  prescriptions,
  bills,
  onOpenPatientModal,
  onOpenAppointmentModal,
  onOpenBillingModal,
  onOpenPrescriptionModal,
  onUpdateAppointmentStatus,
  onSelectPatient
}: DashboardViewProps) {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(a => a.date === todayStr);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner & Quick Actions */}
      <div className="p-6 bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 rounded-3xl text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/30 text-blue-200 text-xs font-bold uppercase tracking-wider border border-blue-400/20">
              Live Clinical Operations
            </span>
            <span className="flex items-center gap-1 text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Real-time Active
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 text-white">
            Hospital Operations Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-blue-100/80 mt-1 max-w-xl">
            Real-time management for patient admissions, specialist consultations, automated prescription generation, and centralized billing.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenPatientModal}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-all hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4" />
            <span>Register Patient</span>
          </button>

          <button
            onClick={onOpenAppointmentModal}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all hover:scale-[1.02]"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>

          <button
            onClick={onOpenBillingModal}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 border border-white/20 transition-all"
          >
            <DollarSign className="w-4 h-4" />
            <span>New Invoice</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Patients */}
        <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Registered Patients</span>
            <div className="text-2xl font-black text-gray-900 mt-1">{stats.totalPatients}</div>
            <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              Active in clinical registry
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Today&apos;s Appointments</span>
            <div className="text-2xl font-black text-gray-900 mt-1">{todayAppointments.length}</div>
            <span className="text-[11px] text-blue-600 font-semibold flex items-center gap-1 mt-0.5">
              <Clock className="w-3.5 h-3.5" />
              {stats.completedAppointments} Completed overall
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Prescriptions */}
        <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Prescriptions Issued</span>
            <div className="text-2xl font-black text-gray-900 mt-1">{stats.totalPrescriptions}</div>
            <span className="text-[11px] text-purple-600 font-semibold flex items-center gap-1 mt-0.5">
              <FileText className="w-3.5 h-3.5" />
              Medications & Lab orders
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        {/* Revenue */}
        <div className="p-5 bg-white rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue Settled</span>
            <div className="text-2xl font-black text-gray-900 mt-1">₹{stats.totalRevenue.toLocaleString()}</div>
            <span className="text-[11px] text-amber-600 font-semibold flex items-center gap-1 mt-0.5">
              <DollarSign className="w-3.5 h-3.5" />
              ₹{stats.pendingRevenue} Pending invoices
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Today's Appointments & Recent Admissions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Today's Schedule (2 cols wide) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-bold text-gray-900">Today&apos;s Consultation Schedule</h2>
            </div>
            <button
              onClick={onOpenAppointmentModal}
              className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1"
            >
              <span>+ Book Slot</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 font-bold uppercase tracking-wider border-b border-gray-200">
                  <th className="py-3 px-3">Time</th>
                  <th className="py-3 px-3">Patient</th>
                  <th className="py-3 px-3">Doctor & Dept</th>
                  <th className="py-3 px-3">Reason</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {todayAppointments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-gray-400">
                      No appointments scheduled for today.
                    </td>
                  </tr>
                ) : (
                  todayAppointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="py-3 px-3 font-bold text-blue-700 whitespace-nowrap">
                        {appt.timeSlot}
                      </td>
                      <td className="py-3 px-3">
                        <button
                          onClick={() => onSelectPatient(appt.patientId)}
                          className="font-bold text-gray-900 hover:text-blue-600 text-left hover:underline block"
                        >
                          {appt.patientName}
                        </button>
                        <span className="text-[10px] text-gray-400 font-mono">{appt.patientId}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-gray-800 block">{appt.doctorName}</span>
                        <span className="text-[10px] text-gray-500">{appt.departmentName}</span>
                      </td>
                      <td className="py-3 px-3 max-w-[180px] truncate text-gray-600">
                        {appt.reason}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          appt.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : appt.status === 'In-Progress'
                            ? 'bg-blue-100 text-blue-800 animate-pulse'
                            : appt.status === 'Confirmed'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {appt.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {appt.status === 'Scheduled' && (
                            <button
                              onClick={() => onUpdateAppointmentStatus(appt.id, 'Confirmed')}
                              className="px-2 py-1 text-[10px] font-bold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                            >
                              Confirm
                            </button>
                          )}
                          {appt.status === 'Confirmed' && (
                            <button
                              onClick={() => onUpdateAppointmentStatus(appt.id, 'In-Progress')}
                              className="px-2 py-1 text-[10px] font-bold rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                            >
                              Start
                            </button>
                          )}
                          {appt.status === 'In-Progress' && (
                            <button
                              onClick={() => onUpdateAppointmentStatus(appt.id, 'Completed')}
                              className="px-2 py-1 text-[10px] font-bold rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            >
                              Done
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Doctors On Duty & Recent Patients */}
        <div className="space-y-6">
          {/* Doctors On Duty */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                Specialists Available Today
              </span>
              <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {doctors.length} On Call
              </span>
            </div>

            <div className="space-y-2.5">
              {doctors.slice(0, 4).map((doc) => (
                <div key={doc.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors">
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className="w-10 h-10 rounded-xl object-cover border border-gray-200"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-gray-900 block truncate">{doc.name}</span>
                    <span className="text-[11px] text-gray-500 block truncate">{doc.specialization}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-bold text-blue-700 block">₹{doc.consultationFee}</span>
                    <span className="text-[10px] text-gray-400 block">{doc.roomNumber}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Registered Patients */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-600" />
                Latest Patient Registrations
              </span>
              <button
                onClick={onOpenPatientModal}
                className="text-[11px] font-semibold text-blue-600 hover:underline"
              >
                + Register
              </button>
            </div>

            <div className="space-y-2.5">
              {patients.slice(0, 4).map((p) => (
                <div 
                  key={p.id}
                  onClick={() => onSelectPatient(p.id)}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-blue-50/60 cursor-pointer transition-colors"
                >
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">{p.name}</span>
                    <span className="text-[10px] text-gray-500 block font-mono">{p.id} • {p.age} yrs, {p.gender}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200">
                    {p.bloodGroup}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
