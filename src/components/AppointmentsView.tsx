'use client';

import React, { useState } from 'react';
import { Appointment, Patient, Doctor, Department, AppointmentStatus } from '@/lib/types';
import { 
  Calendar, 
  Clock, 
  Search, 
  Plus, 
  CheckCircle2, 
  AlertCircle, 
  UserCheck, 
  X, 
  Filter, 
  FileText,
  Stethoscope,
  ChevronRight
} from 'lucide-react';

interface AppointmentsViewProps {
  appointments: Appointment[];
  patients: Patient[];
  doctors: Doctor[];
  departments: Department[];
  onScheduleAppointment: (data: any) => Promise<void>;
  onUpdateStatus: (id: string, status: AppointmentStatus) => Promise<void>;
  onOpenPrescriptionWithAppointment?: (appointment: Appointment) => void;
  preSelectedPatientId?: string | null;
}

const TIME_SLOTS = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '01:00 PM',
  '01:30 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM'
];

export default function AppointmentsView({
  appointments,
  patients,
  doctors,
  departments,
  onScheduleAppointment,
  onUpdateStatus,
  onOpenPrescriptionWithAppointment,
  preSelectedPatientId
}: AppointmentsViewProps) {
  const [isModalOpen, setIsModalOpen] = useState(Boolean(preSelectedPatientId));
  const [search, setSearch] = useState('');
  const [selectedDoctorFilter, setSelectedDoctorFilter] = useState('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('all');

  // Form State
  const [selectedPatientId, setSelectedPatientId] = useState(preSelectedPatientId || (patients[0]?.id || ''));
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const filteredAppointments = appointments.filter((a) => {
    const matchesSearch = 
      a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(search.toLowerCase()) ||
      a.reason.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase());
    const matchesDoctor = selectedDoctorFilter === 'all' || a.doctorId === selectedDoctorFilter;
    const matchesStatus = selectedStatusFilter === 'all' || a.status === selectedStatusFilter;
    return matchesSearch && matchesDoctor && matchesStatus;
  });

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!selectedPatientId || !selectedDoctorId || !date || !timeSlot || !reason.trim()) {
      setErrorMsg('Please complete all fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onScheduleAppointment({
        patientId: selectedPatientId,
        doctorId: selectedDoctorId,
        date,
        timeSlot,
        reason: reason.trim(),
        notes: notes.trim()
      });

      setReason('');
      setNotes('');
      setIsModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Scheduling failed';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedDoctorDetails = doctors.find(d => d.id === selectedDoctorId);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-600" />
            <span>Doctor Appointment Scheduling</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Book consultations, monitor OPD waitlists, manage clinician availability, and prevent slot clashes.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Book New Appointment</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by patient, doctor, reason, or appointment ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 bg-white text-gray-900"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedDoctorFilter}
            onChange={(e) => setSelectedDoctorFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-700"
          >
            <option value="all">All Doctors</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
            ))}
          </select>

          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-700"
          >
            <option value="all">All Statuses</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Confirmed">Confirmed</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-600 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">APT ID & Date</th>
                <th className="py-3.5 px-4">Patient Details</th>
                <th className="py-3.5 px-4">Doctor & Department</th>
                <th className="py-3.5 px-4">Reason / Complaint</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">
                    No appointments found matching current filters.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((appt) => (
                  <tr key={appt.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="font-mono font-bold text-indigo-700 block">{appt.id}</span>
                      <div className="flex items-center gap-1 text-gray-500 text-[11px] mt-0.5">
                        <Calendar className="w-3 h-3 text-indigo-600" />
                        <span>{appt.date}</span>
                        <span>•</span>
                        <span className="font-bold text-gray-800">{appt.timeSlot}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-gray-900 block">{appt.patientName}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{appt.patientId}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-gray-900 block">{appt.doctorName}</span>
                      <span className="text-[11px] text-indigo-600 font-medium">{appt.departmentName}</span>
                    </td>

                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="line-clamp-2 text-gray-700">{appt.reason}</p>
                      {appt.notes && (
                        <p className="text-[10px] text-gray-400 italic mt-0.5">{appt.notes}</p>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase inline-block ${
                        appt.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : appt.status === 'In-Progress'
                          ? 'bg-blue-100 text-blue-800 animate-pulse'
                          : appt.status === 'Confirmed'
                          ? 'bg-purple-100 text-purple-800'
                          : appt.status === 'Cancelled'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {appt.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {appt.status === 'Scheduled' && (
                          <button
                            onClick={() => onUpdateStatus(appt.id, 'Confirmed')}
                            className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100"
                          >
                            Confirm
                          </button>
                        )}
                        {appt.status === 'Confirmed' && (
                          <button
                            onClick={() => onUpdateStatus(appt.id, 'In-Progress')}
                            className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                          >
                            Start OPD
                          </button>
                        )}
                        {appt.status === 'In-Progress' && (
                          <>
                            <button
                              onClick={() => onUpdateStatus(appt.id, 'Completed')}
                              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            >
                              Complete
                            </button>
                            {onOpenPrescriptionWithAppointment && (
                              <button
                                onClick={() => onOpenPrescriptionWithAppointment(appt)}
                                className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-1"
                              >
                                <FileText className="w-3 h-3" />
                                <span>Write Rx</span>
                              </button>
                            )}
                          </>
                        )}
                        {appt.status !== 'Completed' && appt.status !== 'Cancelled' && (
                          <button
                            onClick={() => {
                              if (confirm('Cancel this scheduled appointment?')) {
                                onUpdateStatus(appt.id, 'Cancelled');
                              }
                            }}
                            className="px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 rounded-lg"
                          >
                            Cancel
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

      {/* Book Appointment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-gradient-to-r from-indigo-950 to-indigo-800 p-6 text-white flex items-center justify-between shrink-0">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">Appointment Scheduler</span>
                <h2 className="text-xl font-black mt-1 text-white">Book Doctor Consultation</h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="p-6 overflow-y-auto space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Patient Selector */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Select Patient <span className="text-rose-500">*</span>
                </label>
                <select
                  value={selectedPatientId}
                  onChange={(e) => setSelectedPatientId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-900 font-semibold"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.id}) • {p.age} yrs, {p.bloodGroup}
                    </option>
                  ))}
                </select>
              </div>

              {/* Doctor Selector */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Select Specialist Doctor <span className="text-rose-500">*</span>
                </label>
                <select
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-900 font-semibold"
                >
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialization} (₹{d.consultationFee})
                    </option>
                  ))}
                </select>

                {selectedDoctorDetails && (
                  <div className="mt-2 p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-between text-[11px] text-indigo-900">
                    <span>Chamber: <strong>{selectedDoctorDetails.roomNumber}</strong></span>
                    <span>Fee: <strong>₹{selectedDoctorDetails.consultationFee}</strong></span>
                    <span>Experience: <strong>{selectedDoctorDetails.experienceYears} yrs</strong></span>
                  </div>
                )}
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Appointment Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Time Slot <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-900 font-bold"
                  >
                    {TIME_SLOTS.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Reason for Visit */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Reason for Visit / Symptoms <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="e.g. Chest tightness, shortness of breath on climbing stairs..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                />
              </div>

              {/* Clinical Notes */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Clinical Notes (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Referral from primary physician"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                />
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-md shadow-indigo-600/30"
                >
                  {isSubmitting ? 'Confirming...' : 'Schedule Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
