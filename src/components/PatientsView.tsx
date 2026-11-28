'use client';

import React, { useState } from 'react';
import { Patient, BloodGroup, Appointment, Prescription, Bill } from '@/lib/types';
import { 
  Users, 
  Search, 
  Plus, 
  ShieldAlert, 
  Phone, 
  Mail, 
  MapPin, 
  Heart, 
  FileText, 
  Calendar, 
  CreditCard,
  X,
  AlertTriangle,
  Stethoscope
} from 'lucide-react';

interface PatientsViewProps {
  patients: Patient[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  bills: Bill[];
  onRegisterPatient: (patientData: any) => Promise<void>;
  onOpenAppointmentModalWithPatient?: (patientId: string) => void;
  selectedPatientId?: string | null;
  onClosePatientDrawer?: () => void;
}

export default function PatientsView({
  patients,
  appointments,
  prescriptions,
  bills,
  onRegisterPatient,
  onOpenAppointmentModalWithPatient,
  selectedPatientId,
  onClosePatientDrawer
}: PatientsViewProps) {
  const [search, setSearch] = useState('');
  const [bloodFilter, setBloodFilter] = useState('all');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [viewingPatient, setViewingPatient] = useState<Patient | null>(
    selectedPatientId ? patients.find(p => p.id === selectedPatientId) || null : null
  );

  // Form states
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyRelation, setEmergencyRelation] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [allergies, setAllergies] = useState('');
  const [insuranceProvider, setInsuranceProvider] = useState('');
  const [insurancePolicyNumber, setInsurancePolicyNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const filteredPatients = patients.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search) ||
      p.email.toLowerCase().includes(search.toLowerCase());
    const matchesBlood = bloodFilter === 'all' || p.bloodGroup === bloodFilter;
    return matchesSearch && matchesBlood;
  });

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !age || !phone.trim()) {
      setErrorMsg('Please complete all mandatory fields (Name, Age, Phone).');
      return;
    }

    setIsSubmitting(true);
    try {
      await onRegisterPatient({
        name: name.trim(),
        age: Number(age),
        gender,
        bloodGroup,
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        emergencyContactName: emergencyName.trim(),
        emergencyContactRelation: emergencyRelation.trim(),
        emergencyContactPhone: emergencyPhone.trim() || phone.trim(),
        medicalHistory: medicalHistory ? medicalHistory.split(',').map(s => s.trim()).filter(Boolean) : [],
        allergies: allergies ? allergies.split(',').map(s => s.trim()).filter(Boolean) : [],
        insuranceProvider: insuranceProvider.trim(),
        insurancePolicyNumber: insurancePolicyNumber.trim()
      });

      // Reset
      setName('');
      setAge('');
      setPhone('');
      setEmail('');
      setAddress('');
      setEmergencyName('');
      setEmergencyRelation('');
      setEmergencyPhone('');
      setMedicalHistory('');
      setAllergies('');
      setInsuranceProvider('');
      setInsurancePolicyNumber('');
      setIsRegisterModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Connected records for active drawer
  const patientAppointments = viewingPatient ? appointments.filter(a => a.patientId === viewingPatient.id) : [];
  const patientPrescriptions = viewingPatient ? prescriptions.filter(p => p.patientId === viewingPatient.id) : [];
  const patientBills = viewingPatient ? bills.filter(b => b.patientId === viewingPatient.id) : [];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-600" />
            <span>Patient Registry & Health Records</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Centrally register patients, review clinical diagnoses, and examine medical history.
          </p>
        </div>

        <button
          onClick={() => setIsRegisterModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Patient</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search patient by name, ID (e.g. PAT-1001), phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white text-gray-900"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={bloodFilter}
            onChange={(e) => setBloodFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-700"
          >
            <option value="all">All Blood Groups</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>
      </div>

      {/* Patient Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-600 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Patient ID & Name</th>
                <th className="py-3.5 px-4">Demographics</th>
                <th className="py-3.5 px-4">Blood Group</th>
                <th className="py-3.5 px-4">Contact Info</th>
                <th className="py-3.5 px-4">Allergies & History</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">
                    No patients found matching query.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient) => (
                  <tr 
                    key={patient.id} 
                    className="hover:bg-blue-50/40 transition-colors cursor-pointer"
                    onClick={() => setViewingPatient(patient)}
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-gray-900 hover:text-blue-600">{patient.name}</div>
                      <span className="font-mono text-[10px] text-blue-700 font-bold bg-blue-50 px-1.5 py-0.5 rounded">
                        {patient.id}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-gray-700">
                      {patient.age} yrs • {patient.gender}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200">
                        {patient.bloodGroup}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="text-gray-900 font-medium">{patient.phone}</div>
                      <div className="text-[11px] text-gray-500">{patient.email}</div>
                    </td>

                    <td className="py-3.5 px-4 max-w-xs">
                      {patient.allergies?.length > 0 && patient.allergies[0] !== 'None Reported' ? (
                        <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-semibold mr-1">
                          Allergic: {patient.allergies.join(', ')}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-[11px]">No known allergies</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewingPatient(patient);
                        }}
                        className="px-3 py-1.5 text-[11px] font-bold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                      >
                        View 360 Record
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient 360 Medical Record Drawer / Modal */}
      {viewingPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl border-l border-gray-200 overflow-y-auto flex flex-col animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white shrink-0 relative">
              <button
                onClick={() => {
                  setViewingPatient(null);
                  if (onClosePatientDrawer) onClosePatientDrawer();
                }}
                className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="px-2 py-0.5 rounded bg-white/20 text-white text-[10px] font-mono font-bold uppercase">
                {viewingPatient.id}
              </span>
              <h2 className="text-2xl font-black mt-1 text-white">{viewingPatient.name}</h2>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-blue-100">
                <span>{viewingPatient.age} Years Old</span>
                <span>•</span>
                <span>{viewingPatient.gender}</span>
                <span>•</span>
                <span className="bg-rose-500 text-white px-2 py-0.5 rounded font-bold text-[10px]">
                  Blood: {viewingPatient.bloodGroup}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6 flex-1">
              {/* Patient Contact & Emergency Card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs">
                <div>
                  <span className="text-gray-400 block font-semibold mb-1">Contact Information</span>
                  <div className="space-y-1 text-gray-700">
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-blue-600" />
                      <span>{viewingPatient.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-blue-600" />
                      <span>{viewingPatient.email || 'N/A'}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span className="truncate">{viewingPatient.address || 'Address not listed'}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-gray-400 block font-semibold mb-1">Emergency & Insurance</span>
                  <div className="space-y-1 text-gray-700">
                    <div>
                      <strong className="text-gray-900">{viewingPatient.emergencyContact.name}</strong> ({viewingPatient.emergencyContact.relationship})
                    </div>
                    <div className="text-gray-500">{viewingPatient.emergencyContact.phone}</div>
                    {viewingPatient.insuranceProvider && (
                      <div className="text-blue-700 font-semibold pt-1">
                        {viewingPatient.insuranceProvider} ({viewingPatient.insurancePolicyNumber})
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Allergies & Medical History */}
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-1">Reported Allergies</span>
                  <div className="flex flex-wrap gap-1.5">
                    {viewingPatient.allergies.map((all, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                        {all}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-gray-900 block mb-1">Past Medical History</span>
                  <div className="flex flex-wrap gap-1.5">
                    {viewingPatient.medicalHistory.map((hist, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        {hist}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* DATABASE RELATIONSHIPS: Connected Appointments */}
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-gray-200 mb-3">
                  <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    Appointment History ({patientAppointments.length})
                  </span>
                  {onOpenAppointmentModalWithPatient && (
                    <button
                      onClick={() => onOpenAppointmentModalWithPatient(viewingPatient.id)}
                      className="text-xs text-blue-600 font-bold hover:underline"
                    >
                      + Schedule New
                    </button>
                  )}
                </div>

                {patientAppointments.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">No appointments on record.</p>
                ) : (
                  <div className="space-y-2">
                    {patientAppointments.map(a => (
                      <div key={a.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs flex items-center justify-between">
                        <div>
                          <span className="font-bold text-gray-900">{a.doctorName}</span> ({a.departmentName})
                          <p className="text-[11px] text-gray-500 mt-0.5">{a.reason}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-blue-700 block">{a.date}</span>
                          <span className="text-[10px] text-gray-400">{a.timeSlot}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* DATABASE RELATIONSHIPS: Prescriptions */}
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-gray-200 mb-3">
                  <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-purple-600" />
                    Issued Prescriptions ({patientPrescriptions.length})
                  </span>
                </div>

                {patientPrescriptions.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">No prescriptions issued yet.</p>
                ) : (
                  <div className="space-y-2">
                    {patientPrescriptions.map(p => (
                      <div key={p.id} className="p-3 bg-purple-50/50 rounded-xl border border-purple-100 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-purple-800">{p.id}</span>
                          <span className="text-gray-400 text-[10px]">{new Date(p.issuedAt).toLocaleDateString()}</span>
                        </div>
                        <p className="font-semibold text-gray-900 mt-1">{p.diagnosis}</p>
                        <p className="text-[11px] text-gray-600 mt-0.5">
                          {p.medicines.map(m => m.name).join(', ')}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* DATABASE RELATIONSHIPS: Billing History */}
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-gray-200 mb-3">
                  <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-emerald-600" />
                    Billing & Invoices ({patientBills.length})
                  </span>
                </div>

                {patientBills.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">No billing records found.</p>
                ) : (
                  <div className="space-y-2">
                    {patientBills.map(b => (
                      <div key={b.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs flex items-center justify-between">
                        <div>
                          <span className="font-mono font-bold text-gray-800">{b.id}</span>
                          <span className="text-gray-500 block text-[11px]">{b.items.length} line items</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-gray-900">${b.totalAmount}</span>
                          <span className={`block text-[10px] font-bold uppercase ${b.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}`}>
                            {b.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Register Patient Modal */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 p-6 text-white flex items-center justify-between shrink-0">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-200">New Admission</span>
                <h2 className="text-xl font-black mt-1 text-white">Register Patient</h2>
              </div>
              <button
                onClick={() => setIsRegisterModalOpen(false)}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="p-6 overflow-y-auto space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {errorMsg}
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Legal Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Johnathan Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Age <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={120}
                    placeholder="e.g. 38"
                    value={age}
                    onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
              </div>

              {/* Gender & Blood Group */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-900"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Blood Group</label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white text-gray-900 font-bold"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              {/* Phone, Email, Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Primary Phone <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="patient@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Residential Address</label>
                <input
                  type="text"
                  placeholder="Street, City, State, Zip"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                />
              </div>

              {/* Emergency Contact */}
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                <span className="text-xs font-bold text-gray-800 block">Emergency Contact</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Contact Name"
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    className="px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Relationship (e.g. Spouse)"
                    value={emergencyRelation}
                    onChange={(e) => setEmergencyRelation(e.target.value)}
                    className="px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                  />
                  <input
                    type="tel"
                    placeholder="Emergency Phone"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    className="px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                  />
                </div>
              </div>

              {/* Allergies & Medical History (comma separated) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Known Allergies</label>
                  <input
                    type="text"
                    placeholder="e.g. Penicillin, Peanuts (comma separated)"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Past Medical History</label>
                  <input
                    type="text"
                    placeholder="e.g. Diabetes, Asthma, Surgery"
                    value={medicalHistory}
                    onChange={(e) => setMedicalHistory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
              </div>

              {/* Insurance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Insurance Provider</label>
                  <input
                    type="text"
                    placeholder="e.g. BlueCross / Medicare"
                    value={insuranceProvider}
                    onChange={(e) => setInsuranceProvider(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Policy / ID Number</label>
                  <input
                    type="text"
                    placeholder="e.g. POL-899120"
                    value={insurancePolicyNumber}
                    onChange={(e) => setInsurancePolicyNumber(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md shadow-blue-600/30"
                >
                  {isSubmitting ? 'Registering...' : 'Complete Registration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
