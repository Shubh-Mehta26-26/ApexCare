'use client';

import React from 'react';
import { Database, X, ArrowRight, Table, Layers, Key } from 'lucide-react';

interface DatabaseSchemaModalProps {
  isOpen: boolean;
  onClose: () => void;
  recordCounts: {
    patients: number;
    doctors: number;
    departments: number;
    appointments: number;
    prescriptions: number;
    bills: number;
    notifications: number;
  };
}

export default function DatabaseSchemaModal({
  isOpen,
  onClose,
  recordCounts
}: DatabaseSchemaModalProps) {
  if (!isOpen) return null;

  const tables = [
    {
      name: 'Department',
      pk: 'id (DEP-X)',
      records: recordCounts.departments,
      color: 'border-blue-300 bg-blue-50/50',
      fields: ['id: string (PK)', 'name: string', 'description: string', 'headDoctorId: string (FK)']
    },
    {
      name: 'Doctor',
      pk: 'id (DOC-XXX)',
      records: recordCounts.doctors,
      color: 'border-indigo-300 bg-indigo-50/50',
      fields: ['id: string (PK)', 'name: string', 'departmentId: string (FK -> Department)', 'consultationFee: number', 'roomNumber: string']
    },
    {
      name: 'Patient',
      pk: 'id (PAT-XXXX)',
      records: recordCounts.patients,
      color: 'border-emerald-300 bg-emerald-50/50',
      fields: ['id: string (PK)', 'name: string', 'bloodGroup: enum', 'emergencyContact: object', 'allergies: array', 'medicalHistory: array']
    },
    {
      name: 'Appointment',
      pk: 'id (APT-XXXX)',
      records: recordCounts.appointments,
      color: 'border-purple-300 bg-purple-50/50',
      fields: ['id: string (PK)', 'patientId: string (FK -> Patient)', 'doctorId: string (FK -> Doctor)', 'date: string', 'timeSlot: string', 'status: enum']
    },
    {
      name: 'Prescription',
      pk: 'id (RX-XXXX)',
      records: recordCounts.prescriptions,
      color: 'border-pink-300 bg-pink-50/50',
      fields: ['id: string (PK)', 'appointmentId: string (FK -> Appointment)', 'patientId: string (FK -> Patient)', 'doctorId: string (FK -> Doctor)', 'diagnosis: string', 'medicines: MedicineItem[]']
    },
    {
      name: 'Bill / Invoice',
      pk: 'id (INV-XXXX)',
      records: recordCounts.bills,
      color: 'border-amber-300 bg-amber-50/50',
      fields: ['id: string (PK)', 'patientId: string (FK -> Patient)', 'appointmentId?: string (FK)', 'items: BillItem[]', 'totalAmount: number', 'status: enum']
    }
  ];

  const relationships = [
    { from: 'Department', to: 'Doctor', type: '1-to-Many (1:N)', desc: 'One department employs multiple specialist doctors' },
    { from: 'Doctor', to: 'Appointment', type: '1-to-Many (1:N)', desc: 'One doctor manages multiple scheduled consultations' },
    { from: 'Patient', to: 'Appointment', type: '1-to-Many (1:N)', desc: 'One patient can book multiple clinical appointments' },
    { from: 'Appointment', to: 'Prescription', type: '1-to-1 (1:1)', desc: 'An appointment consultation produces an official Rx prescription' },
    { from: 'Patient', to: 'Bill', type: '1-to-Many (1:N)', desc: 'A patient has billing invoices generated for treatment line items' },
    { from: 'Appointment', to: 'Bill', type: '1-to-1 (1:1 optional)', desc: 'An appointment consultation can be billed directly' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900 via-blue-950 to-indigo-900 p-6 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center border border-blue-400/30">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-blue-300 uppercase">Relational Schema Architecture</span>
              <h2 className="text-xl font-black text-white">Database Entities & Foreign Key Relationships</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Relational Mapping Flow */}
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
            <span className="text-xs font-bold text-gray-800 uppercase tracking-wider block">
              Core Entity Relational Mappings
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              {relationships.map((rel, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-gray-200 flex flex-col justify-between">
                  <div className="flex items-center justify-between font-bold text-gray-900 mb-1">
                    <span className="text-blue-700">{rel.from}</span>
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-mono border border-blue-100">
                      {rel.type}
                    </span>
                    <span className="text-indigo-700">{rel.to}</span>
                  </div>
                  <p className="text-[11px] text-gray-500">{rel.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Database Tables & Fields */}
          <div>
            <span className="text-xs font-bold text-gray-800 uppercase tracking-wider block mb-3">
              Database Table Schemas & Foreign Keys
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {tables.map((t) => (
                <div key={t.name} className={`p-4 rounded-2xl border ${t.color} flex flex-col justify-between`}>
                  <div>
                    <div className="flex items-center justify-between pb-2 border-b border-gray-200/60 mb-2">
                      <span className="font-extrabold text-gray-900 text-sm flex items-center gap-1.5">
                        <Table className="w-3.5 h-3.5 text-blue-600" />
                        {t.name}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white text-gray-700 border">
                        {t.records} records
                      </span>
                    </div>

                    <div className="space-y-1 text-[11px] font-mono">
                      {t.fields.map((f, i) => (
                        <div key={i} className="text-gray-700 truncate">
                          {f.includes('PK') ? (
                            <span className="font-bold text-amber-700 flex items-center gap-1">
                              <Key className="w-2.5 h-2.5 inline" /> {f}
                            </span>
                          ) : f.includes('FK') ? (
                            <span className="font-semibold text-blue-700">↳ {f}</span>
                          ) : (
                            <span>• {f}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between shrink-0 text-xs text-gray-500">
          <span>Relational Integrity: Enforced across appointments, prescriptions, and patient records.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl"
          >
            Close Schema
          </button>
        </div>
      </div>
    </div>
  );
}
