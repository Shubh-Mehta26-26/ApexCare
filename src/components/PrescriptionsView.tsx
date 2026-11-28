'use client';

import React, { useState } from 'react';
import { Prescription, Appointment, Patient, Doctor, MedicineItem } from '@/lib/types';
import { 
  FileText, 
  Search, 
  Plus, 
  Printer, 
  X, 
  Trash2, 
  Calendar, 
  User, 
  Stethoscope, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface PrescriptionsViewProps {
  prescriptions: Prescription[];
  appointments: Appointment[];
  patients: Patient[];
  doctors: Doctor[];
  onCreatePrescription: (data: any) => Promise<void>;
  preSelectedAppointment?: Appointment | null;
}

export default function PrescriptionsView({
  prescriptions,
  appointments,
  patients,
  doctors,
  onCreatePrescription,
  preSelectedAppointment
}: PrescriptionsViewProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(Boolean(preSelectedAppointment));
  const [viewingRx, setViewingRx] = useState<Prescription | null>(null);

  // Form states
  const [appointmentId, setAppointmentId] = useState(preSelectedAppointment?.id || (appointments[0]?.id || ''));
  const [patientId, setPatientId] = useState(preSelectedAppointment?.patientId || (patients[0]?.id || ''));
  const [doctorId, setDoctorId] = useState(preSelectedAppointment?.doctorId || (doctors[0]?.id || ''));
  const [diagnosis, setDiagnosis] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [labTests, setLabTests] = useState('');
  const [generalAdvice, setGeneralAdvice] = useState('');

  const [medicines, setMedicines] = useState<Array<Omit<MedicineItem, 'id'>>>([
    { name: '', dosage: '500mg', frequency: '1-0-1 (After Food)', duration: '5 Days', instructions: 'Take with warm water' }
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddMedicineRow = () => {
    setMedicines([
      ...medicines,
      { name: '', dosage: '10mg', frequency: '1-0-0 (Morning)', duration: '7 Days', instructions: 'After meals' }
    ]);
  };

  const handleRemoveMedicineRow = (index: number) => {
    if (medicines.length === 1) return;
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const handleMedicineChange = (index: number, field: keyof Omit<MedicineItem, 'id'>, val: string) => {
    const updated = [...medicines];
    updated[index][field] = val;
    setMedicines(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!diagnosis.trim()) {
      setErrorMsg('Please specify a clinical diagnosis.');
      return;
    }

    const validMeds = medicines.filter(m => m.name.trim() !== '');
    if (validMeds.length === 0) {
      setErrorMsg('Please provide at least one medication name.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onCreatePrescription({
        appointmentId,
        patientId,
        doctorId,
        diagnosis: diagnosis.trim(),
        symptoms: symptoms ? symptoms.split(',').map(s => s.trim()).filter(Boolean) : [],
        medicines: validMeds,
        labTestsRecommended: labTests ? labTests.split(',').map(s => s.trim()).filter(Boolean) : [],
        generalAdvice: generalAdvice.trim()
      });

      setDiagnosis('');
      setSymptoms('');
      setLabTests('');
      setGeneralAdvice('');
      setMedicines([{ name: '', dosage: '500mg', frequency: '1-0-1 (After Food)', duration: '5 Days', instructions: 'Take with warm water' }]);
      setIsModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to issue prescription';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredRx = prescriptions.filter(p => 
    p.patientName.toLowerCase().includes(search.toLowerCase()) ||
    p.doctorName.toLowerCase().includes(search.toLowerCase()) ||
    p.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-purple-600" />
            <span>Prescription Management (Rx)</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Author electronic medical prescriptions, configure drug dosage regimens, and generate printable hospital slips.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-purple-600/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Write Prescription</span>
        </button>
      </div>

      {/* Search Toolbar */}
      <div className="relative w-full">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Search prescriptions by Rx ID, patient, doctor, diagnosis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 bg-white text-gray-900"
        />
      </div>

      {/* Prescriptions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRx.length === 0 ? (
          <div className="col-span-full bg-white rounded-3xl border border-gray-200 p-12 text-center text-gray-400 text-xs">
            No prescriptions found matching criteria.
          </div>
        ) : (
          filteredRx.map((rx) => (
            <div
              key={rx.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="font-mono font-bold text-purple-700 text-xs">{rx.id}</span>
                  <span className="text-[10px] text-gray-400">{new Date(rx.issuedAt).toLocaleDateString()}</span>
                </div>

                <div className="mt-3">
                  <span className="text-sm font-bold text-gray-900 block">{rx.patientName}</span>
                  <span className="text-[11px] text-gray-500">{rx.patientAge} yrs • {rx.patientGender}</span>
                </div>

                <div className="mt-2 text-xs text-gray-600">
                  <span className="font-semibold text-gray-800">Diagnosis: </span>
                  <span className="text-gray-900 font-bold">{rx.diagnosis}</span>
                </div>

                <div className="mt-3 p-2.5 bg-purple-50/60 rounded-xl border border-purple-100 text-xs">
                  <span className="text-[10px] uppercase font-bold text-purple-800 tracking-wider block mb-1">
                    Prescribed Medicines ({rx.medicines.length})
                  </span>
                  <ul className="space-y-1">
                    {rx.medicines.map((m, i) => (
                      <li key={i} className="text-gray-700 text-[11px] flex justify-between">
                        <strong className="text-gray-900">{m.name} {m.dosage}</strong>
                        <span className="text-gray-500">{m.frequency}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] text-gray-500">{rx.doctorName}</span>
                <button
                  onClick={() => setViewingRx(rx)}
                  className="px-3 py-1.5 text-xs font-bold rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 flex items-center gap-1 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>View / Print Slip</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Printable Prescription Modal Slip */}
      {viewingRx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden max-h-[92vh] flex flex-col">
            {/* Modal Actions Header */}
            <div className="p-4 bg-gray-900 text-white flex items-center justify-between shrink-0">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
                Official Clinical Prescription
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 text-xs font-bold rounded-lg bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Prescription
                </button>
                <button
                  onClick={() => setViewingRx(null)}
                  className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Prescription Body */}
            <div className="p-8 overflow-y-auto space-y-6 text-gray-900 bg-white" id="prescription-slip">
              {/* Hospital & Doctor Header */}
              <div className="flex items-start justify-between pb-4 border-b-2 border-gray-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-blue-900">ApexCare Regional Hospital</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Multi-Specialty Clinical Center • 100 Hospital Way, Medical District
                  </p>
                  <p className="text-[10px] text-gray-400">Emergency 24x7 Hotline: (555) 911-0000</p>
                </div>

                <div className="text-right">
                  <h4 className="font-extrabold text-gray-900 text-sm">{viewingRx.doctorName}</h4>
                  <p className="text-xs text-purple-700 font-semibold">{viewingRx.doctorSpecialization}</p>
                  <p className="text-[11px] text-gray-500">{viewingRx.doctorQualification}</p>
                </div>
              </div>

              {/* Patient Bar */}
              <div className="grid grid-cols-4 gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                <div>
                  <span className="text-gray-400 block font-medium">Patient Name</span>
                  <span className="font-bold text-gray-900">{viewingRx.patientName}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Age / Gender</span>
                  <span className="font-bold text-gray-900">{viewingRx.patientAge} Y / {viewingRx.patientGender}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Rx ID</span>
                  <span className="font-bold text-purple-700 font-mono">{viewingRx.id}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Date</span>
                  <span className="font-bold text-gray-900">{new Date(viewingRx.issuedAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Diagnosis */}
              <div className="p-3 bg-purple-50/50 rounded-xl border border-purple-200/70 text-xs">
                <span className="text-gray-400 block font-semibold uppercase text-[10px] tracking-wider">Clinical Diagnosis</span>
                <span className="font-bold text-gray-900 text-sm">{viewingRx.diagnosis}</span>
              </div>

              {/* Rx Emblem & Medicine Schedule */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-3xl font-serif font-black text-purple-900">℞</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Prescribed Medications</span>
                </div>

                <table className="w-full text-left text-xs border border-gray-200 rounded-xl overflow-hidden">
                  <thead className="bg-gray-100 text-gray-700 uppercase font-bold text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">Medicine Name & Strength</th>
                      <th className="py-2.5 px-3">Dosage & Frequency</th>
                      <th className="py-2.5 px-3">Duration</th>
                      <th className="py-2.5 px-3">Instructions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {viewingRx.medicines.map((m, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="py-2.5 px-3 font-bold text-gray-900">{m.name}</td>
                        <td className="py-2.5 px-3 text-purple-700 font-semibold">{m.dosage} • {m.frequency}</td>
                        <td className="py-2.5 px-3 font-medium">{m.duration}</td>
                        <td className="py-2.5 px-3 text-gray-600">{m.instructions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Lab Tests & Advice */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {viewingRx.labTestsRecommended && viewingRx.labTestsRecommended.length > 0 && (
                  <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                    <span className="font-bold text-blue-900 block mb-1 text-[11px] uppercase">Investigations / Lab Tests:</span>
                    <ul className="list-disc list-inside text-gray-700 space-y-0.5">
                      {viewingRx.labTestsRecommended.map((test, i) => (
                        <li key={i}>{test}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {viewingRx.generalAdvice && (
                  <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100">
                    <span className="font-bold text-amber-900 block mb-1 text-[11px] uppercase">Special Instructions & Diet:</span>
                    <p className="text-gray-700 leading-relaxed">{viewingRx.generalAdvice}</p>
                  </div>
                )}
              </div>

              {/* Doctor Stamp Footer */}
              <div className="pt-8 border-t border-gray-200 flex justify-between items-end">
                <div className="text-[10px] text-gray-400">
                  <p>Computer generated e-Prescription.</p>
                  <p>Verify QR code at hospital pharmacy counter.</p>
                </div>
                <div className="text-center">
                  <div className="w-36 h-10 border-b border-gray-400 flex items-center justify-center font-serif italic text-sm text-gray-600">
                    Dr. Signed Electronic
                  </div>
                  <span className="text-[11px] font-bold text-gray-800 block mt-1">{viewingRx.doctorName}</span>
                  <span className="text-[10px] text-gray-400">Reg No: MED-US-88412</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Write Prescription Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[92vh] flex flex-col">
            <div className="bg-gradient-to-r from-purple-950 to-purple-800 p-6 text-white flex items-center justify-between shrink-0">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-300">Doctor&apos;s Prescription Pad</span>
                <h2 className="text-xl font-black mt-1 text-white">Write Clinical Prescription</h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {errorMsg}
                </div>
              )}

              {/* Patient & Doctor Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Select Patient</label>
                  <select
                    value={patientId}
                    onChange={(e) => setPatientId(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white font-semibold"
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Attending Doctor</label>
                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white font-semibold"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Diagnosis & Symptoms */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Primary Clinical Diagnosis <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acute Bronchitis with Mild Pyrexia"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900 font-semibold"
                />
              </div>

              {/* Dynamic Medicine Lines */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                    <span className="font-serif font-black text-purple-700 text-sm">℞</span>
                    <span>Prescribed Medications List</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleAddMedicineRow}
                    className="text-xs text-purple-700 font-bold hover:underline flex items-center gap-1"
                  >
                    + Add Medication
                  </button>
                </div>

                {medicines.map((med, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-gray-500">Medicine #{idx + 1}</span>
                      {medicines.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveMedicineRow(idx)}
                          className="text-rose-600 hover:text-rose-800 text-[11px] font-semibold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Drug Name (e.g. Amoxicillin)"
                        value={med.name}
                        onChange={(e) => handleMedicineChange(idx, 'name', e.target.value)}
                        className="px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Dosage (e.g. 500mg)"
                        value={med.dosage}
                        onChange={(e) => handleMedicineChange(idx, 'dosage', e.target.value)}
                        className="px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Frequency (e.g. 1-0-1)"
                        value={med.frequency}
                        onChange={(e) => handleMedicineChange(idx, 'frequency', e.target.value)}
                        className="px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Duration (e.g. 5 Days)"
                        value={med.duration}
                        onChange={(e) => handleMedicineChange(idx, 'duration', e.target.value)}
                        className="px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Instructions (e.g. After food with water)"
                        value={med.instructions}
                        onChange={(e) => handleMedicineChange(idx, 'instructions', e.target.value)}
                        className="px-2.5 py-1.5 text-xs rounded-lg border border-gray-300 bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Lab Tests & Diet */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Recommended Lab Tests</label>
                  <input
                    type="text"
                    placeholder="e.g. CBC, Serum Electrolytes (comma separated)"
                    value={labTests}
                    onChange={(e) => setLabTests(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Diet / Lifestyle Advice</label>
                  <input
                    type="text"
                    placeholder="e.g. Low sodium, bed rest 3 days"
                    value={generalAdvice}
                    onChange={(e) => setGeneralAdvice(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 text-gray-900"
                  />
                </div>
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
                  className="px-5 py-2 text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 rounded-xl shadow-md shadow-purple-600/30"
                >
                  {isSubmitting ? 'Issuing...' : 'Issue Prescription'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
