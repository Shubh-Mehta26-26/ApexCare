export type UserRole = 'admin' | 'doctor' | 'receptionist' | 'patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  doctorId?: string; // If user is a doctor
  patientId?: string; // If user is a patient
}

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface Patient {
  id: string; // e.g. PAT-1001
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: BloodGroup;
  phone: string;
  email: string;
  address: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  medicalHistory: string[];
  allergies: string[];
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
  registeredAt: string;
}

export interface Department {
  id: string;
  name: string;
  icon: string;
  description: string;
  headDoctorId: string;
}

export interface Doctor {
  id: string; // e.g. DOC-201
  name: string;
  specialization: string;
  departmentId: string;
  qualification: string;
  experienceYears: number;
  consultationFee: number;
  roomNumber: string;
  availableDays: string[];
  availableHours: string;
  avatar: string;
  phone: string;
  email: string;
}

export type AppointmentStatus = 'Scheduled' | 'Confirmed' | 'In-Progress' | 'Completed' | 'Cancelled';

export interface Appointment {
  id: string; // e.g. APT-5001
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  departmentName: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:30 AM"
  reason: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface MedicineItem {
  id: string;
  name: string;
  dosage: string; // e.g. "500mg"
  frequency: string; // e.g. "1-0-1 (Morning & Night)"
  duration: string; // e.g. "5 Days"
  instructions: string; // e.g. "After food with warm water"
}

export interface Prescription {
  id: string; // e.g. RX-8001
  appointmentId: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  doctorQualification: string;
  diagnosis: string;
  symptoms: string[];
  medicines: MedicineItem[];
  labTestsRecommended?: string[];
  generalAdvice?: string;
  issuedAt: string;
}

export interface BillItem {
  id: string;
  description: string;
  category: 'Consultation' | 'Medication' | 'Lab Test' | 'Procedure' | 'Room Charge';
  quantity: number;
  unitPrice: number;
  total: number;
}

export type PaymentStatus = 'Paid' | 'Pending' | 'Partially-Paid';
export type PaymentMethod = 'Cash' | 'Credit-Card' | 'Debit-Card' | 'Insurance' | 'Online-UPI';

export interface Bill {
  id: string; // e.g. INV-9001
  patientId: string;
  patientName: string;
  appointmentId?: string;
  prescriptionId?: string;
  items: BillItem[];
  subtotal: number;
  discountPercentage: number;
  taxPercentage: number;
  totalAmount: number;
  paidAmount: number;
  status: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paymentReference?: string;
  issuedAt: string;
  dueDate: string;
}

export interface HospitalNotification {
  id: string;
  title: string;
  message: string;
  category: 'appointment' | 'prescription' | 'billing' | 'system';
  targetRole?: UserRole | 'all';
  timestamp: string;
  read: boolean;
  linkId?: string;
}

export interface HospitalStats {
  totalPatients: number;
  totalDoctors: number;
  totalAppointments: number;
  todayAppointments: number;
  completedAppointments: number;
  totalPrescriptions: number;
  totalRevenue: number;
  pendingRevenue: number;
}
