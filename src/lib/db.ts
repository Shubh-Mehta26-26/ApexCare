import fs from 'fs';
import path from 'path';
import { 
  Patient, 
  Doctor, 
  Department, 
  Appointment, 
  Prescription, 
  Bill, 
  HospitalNotification, 
  User, 
  HospitalStats, 
  AppointmentStatus 
} from './types';
import { 
  INITIAL_PATIENTS, 
  INITIAL_DOCTORS, 
  INITIAL_DEPARTMENTS, 
  INITIAL_APPOINTMENTS, 
  INITIAL_PRESCRIPTIONS, 
  INITIAL_BILLS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_USERS 
} from './seed-data';

interface HospitalDatabaseSchema {
  users: User[];
  patients: Patient[];
  doctors: Doctor[];
  departments: Department[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  bills: Bill[];
  notifications: HospitalNotification[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'hospital_db.json');

let memoryDb: HospitalDatabaseSchema = {
  users: [...INITIAL_USERS],
  patients: [...INITIAL_PATIENTS],
  doctors: [...INITIAL_DOCTORS],
  departments: [...INITIAL_DEPARTMENTS],
  appointments: [...INITIAL_APPOINTMENTS],
  prescriptions: [...INITIAL_PRESCRIPTIONS],
  bills: [...INITIAL_BILLS],
  notifications: [...INITIAL_NOTIFICATIONS]
};

function ensureDbFile(): HospitalDatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE)) {
      const initial: HospitalDatabaseSchema = {
        users: INITIAL_USERS,
        patients: INITIAL_PATIENTS,
        doctors: INITIAL_DOCTORS,
        departments: INITIAL_DEPARTMENTS,
        appointments: INITIAL_APPOINTMENTS,
        prescriptions: INITIAL_PRESCRIPTIONS,
        bills: INITIAL_BILLS,
        notifications: INITIAL_NOTIFICATIONS
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      memoryDb = initial;
      return initial;
    }

    const content = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(content) as HospitalDatabaseSchema;
    memoryDb = parsed;
    return parsed;
  } catch (err) {
    console.warn('File DB read failed, using memory fallback:', err);
    return memoryDb;
  }
}

function writeDbFile(data: HospitalDatabaseSchema): void {
  try {
    memoryDb = data;
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.warn('File DB write failed, updating memory only:', err);
    memoryDb = data;
  }
}

// ==================== PATIENTS ====================
export function getPatients(): Patient[] {
  return ensureDbFile().patients;
}

export function getPatientById(id: string): Patient | undefined {
  return ensureDbFile().patients.find(p => p.id === id);
}

export function createPatient(patientData: Omit<Patient, 'id' | 'registeredAt'>): Patient {
  const db = ensureDbFile();
  const nextNum = 1000 + db.patients.length + 1;
  const newPatient: Patient = {
    ...patientData,
    id: `PAT-${nextNum}`,
    registeredAt: new Date().toISOString()
  };

  db.patients.unshift(newPatient);
  
  // Create system notification
  addNotification({
    title: 'New Patient Registered',
    message: `${newPatient.name} (ID: ${newPatient.id}) registered successfully.`,
    category: 'system',
    targetRole: 'receptionist',
    linkId: newPatient.id
  });

  writeDbFile(db);
  return newPatient;
}

// ==================== DOCTORS & DEPARTMENTS ====================
export function getDoctors(): Doctor[] {
  return ensureDbFile().doctors;
}

export function getDoctorById(id: string): Doctor | undefined {
  return ensureDbFile().doctors.find(d => d.id === id);
}

export function getDepartments(): Department[] {
  return ensureDbFile().departments;
}

// ==================== APPOINTMENTS ====================
export function getAppointments(filter?: { doctorId?: string; patientId?: string; date?: string }): Appointment[] {
  let list = ensureDbFile().appointments;
  if (filter?.doctorId) list = list.filter(a => a.doctorId === filter.doctorId);
  if (filter?.patientId) list = list.filter(a => a.patientId === filter.patientId);
  if (filter?.date) list = list.filter(a => a.date === filter.date);
  return list;
}

export function createAppointment(data: {
  patientId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  reason: string;
  notes?: string;
}): { success: boolean; appointment?: Appointment; error?: string } {
  const db = ensureDbFile();
  const patient = db.patients.find(p => p.id === data.patientId);
  const doctor = db.doctors.find(d => d.id === data.doctorId);
  const department = doctor ? db.departments.find(dep => dep.id === doctor.departmentId) : undefined;

  if (!patient) return { success: false, error: 'Patient not found' };
  if (!doctor) return { success: false, error: 'Doctor not found' };

  // Conflict Detection: check if doctor already has an appointment at this exact date & time
  const hasConflict = db.appointments.some(
    a => a.doctorId === data.doctorId && a.date === data.date && a.timeSlot === data.timeSlot && a.status !== 'Cancelled'
  );

  if (hasConflict) {
    return { 
      success: false, 
      error: `${doctor.name} already has an appointment scheduled at ${data.timeSlot} on ${data.date}. Please pick an alternate time slot.` 
    };
  }

  const nextNum = 5000 + db.appointments.length + 1;
  const newAppointment: Appointment = {
    id: `APT-${nextNum}`,
    patientId: patient.id,
    patientName: patient.name,
    doctorId: doctor.id,
    doctorName: doctor.name,
    departmentName: department?.name || 'General OPD',
    date: data.date,
    timeSlot: data.timeSlot,
    reason: data.reason,
    status: 'Scheduled',
    notes: data.notes || '',
    createdAt: new Date().toISOString()
  };

  db.appointments.unshift(newAppointment);

  // Trigger Notification
  addNotification({
    title: 'New Appointment Booked',
    message: `${patient.name} booked with ${doctor.name} on ${data.date} at ${data.timeSlot}.`,
    category: 'appointment',
    targetRole: 'all',
    linkId: newAppointment.id
  });

  writeDbFile(db);
  return { success: true, appointment: newAppointment };
}

export function updateAppointmentStatus(id: string, status: AppointmentStatus, notes?: string): Appointment | null {
  const db = ensureDbFile();
  const appt = db.appointments.find(a => a.id === id);
  if (!appt) return null;

  appt.status = status;
  if (notes) appt.notes = notes;

  addNotification({
    title: `Appointment ${status}`,
    message: `Appointment ${appt.id} for ${appt.patientName} with ${appt.doctorName} is now marked as ${status}.`,
    category: 'appointment',
    targetRole: 'all',
    linkId: appt.id
  });

  writeDbFile(db);
  return appt;
}

// ==================== PRESCRIPTIONS ====================
export function getPrescriptions(patientId?: string): Prescription[] {
  const db = ensureDbFile();
  if (patientId) {
    return db.prescriptions.filter(p => p.patientId === patientId);
  }
  return db.prescriptions;
}

export function createPrescription(data: {
  appointmentId: string;
  patientId: string;
  doctorId: string;
  diagnosis: string;
  symptoms: string[];
  medicines: Omit<import('./types').MedicineItem, 'id'>[];
  labTestsRecommended?: string[];
  generalAdvice?: string;
}): { success: boolean; prescription?: Prescription; error?: string } {
  const db = ensureDbFile();
  const patient = db.patients.find(p => p.id === data.patientId);
  const doctor = db.doctors.find(d => d.id === data.doctorId);

  if (!patient || !doctor) {
    return { success: false, error: 'Patient or Doctor not found' };
  }

  const nextNum = 8000 + db.prescriptions.length + 1;
  const newPrescription: Prescription = {
    id: `RX-${nextNum}`,
    appointmentId: data.appointmentId,
    patientId: patient.id,
    patientName: patient.name,
    patientAge: patient.age,
    patientGender: patient.gender,
    doctorId: doctor.id,
    doctorName: doctor.name,
    doctorSpecialization: doctor.specialization,
    doctorQualification: doctor.qualification,
    diagnosis: data.diagnosis,
    symptoms: data.symptoms,
    medicines: data.medicines.map((m, idx) => ({ ...m, id: `med-${Date.now()}-${idx}` })),
    labTestsRecommended: data.labTestsRecommended || [],
    generalAdvice: data.generalAdvice || '',
    issuedAt: new Date().toISOString()
  };

  db.prescriptions.unshift(newPrescription);

  // If appointment exists, mark completed
  const appt = db.appointments.find(a => a.id === data.appointmentId);
  if (appt && appt.status !== 'Completed') {
    appt.status = 'Completed';
  }

  addNotification({
    title: 'New Prescription Issued',
    message: `${doctor.name} issued prescription ${newPrescription.id} for ${patient.name}.`,
    category: 'prescription',
    targetRole: 'all',
    linkId: newPrescription.id
  });

  writeDbFile(db);
  return { success: true, prescription: newPrescription };
}

// ==================== BILLING & INVOICES ====================
export function getBills(patientId?: string): Bill[] {
  const db = ensureDbFile();
  if (patientId) {
    return db.bills.filter(b => b.patientId === patientId);
  }
  return db.bills;
}

export function createBill(data: {
  patientId: string;
  appointmentId?: string;
  prescriptionId?: string;
  items: Array<{
    description: string;
    category: 'Consultation' | 'Medication' | 'Lab Test' | 'Procedure' | 'Room Charge';
    quantity: number;
    unitPrice: number;
  }>;
  discountPercentage?: number;
  taxPercentage?: number;
  paymentMethod?: import('./types').PaymentMethod;
  isPaid?: boolean;
}): { success: boolean; bill?: Bill; error?: string } {
  const db = ensureDbFile();
  const patient = db.patients.find(p => p.id === data.patientId);
  if (!patient) return { success: false, error: 'Patient not found' };

  const billItems = data.items.map((item, idx) => ({
    id: `bi-${Date.now()}-${idx}`,
    description: item.description,
    category: item.category,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    total: item.quantity * item.unitPrice
  }));

  const subtotal = billItems.reduce((acc, curr) => acc + curr.total, 0);
  const discountPerc = data.discountPercentage || 0;
  const taxPerc = data.taxPercentage || 5;

  const afterDiscount = subtotal - (subtotal * (discountPerc / 100));
  const totalAmount = Number((afterDiscount + (afterDiscount * (taxPerc / 100))).toFixed(2));

  const isPaid = Boolean(data.isPaid);
  const nextNum = 9000 + db.bills.length + 1;

  const newBill: Bill = {
    id: `INV-${nextNum}`,
    patientId: patient.id,
    patientName: patient.name,
    appointmentId: data.appointmentId,
    prescriptionId: data.prescriptionId,
    items: billItems,
    subtotal,
    discountPercentage: discountPerc,
    taxPercentage: taxPerc,
    totalAmount,
    paidAmount: isPaid ? totalAmount : 0,
    status: isPaid ? 'Paid' : 'Pending',
    paymentMethod: isPaid ? data.paymentMethod || 'Credit-Card' : undefined,
    paymentReference: isPaid ? `TXN-${Date.now()}` : undefined,
    issuedAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 86400000 * 7).toISOString()
  };

  db.bills.unshift(newBill);

  addNotification({
    title: isPaid ? 'Bill Paid' : 'New Invoice Generated',
    message: `Invoice ${newBill.id} for ${patient.name} (${isPaid ? 'Paid: $' + totalAmount : 'Due: $' + totalAmount}).`,
    category: 'billing',
    targetRole: 'admin',
    linkId: newBill.id
  });

  writeDbFile(db);
  return { success: true, bill: newBill };
}

export function updateBillPayment(billId: string, paymentMethod: import('./types').PaymentMethod): Bill | null {
  const db = ensureDbFile();
  const bill = db.bills.find(b => b.id === billId);
  if (!bill) return null;

  bill.status = 'Paid';
  bill.paidAmount = bill.totalAmount;
  bill.paymentMethod = paymentMethod;
  bill.paymentReference = `TXN-${Date.now()}`;

  addNotification({
    title: 'Payment Received',
    message: `Payment of $${bill.totalAmount} received for ${bill.id} via ${paymentMethod}.`,
    category: 'billing',
    targetRole: 'all',
    linkId: bill.id
  });

  writeDbFile(db);
  return bill;
}

// ==================== NOTIFICATIONS ====================
export function getNotifications(): HospitalNotification[] {
  return ensureDbFile().notifications;
}

export function addNotification(params: {
  title: string;
  message: string;
  category: 'appointment' | 'prescription' | 'billing' | 'system';
  targetRole?: import('./types').UserRole | 'all';
  linkId?: string;
}): HospitalNotification {
  const db = ensureDbFile();
  const newNotif: HospitalNotification = {
    id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    title: params.title,
    message: params.message,
    category: params.category,
    targetRole: params.targetRole || 'all',
    timestamp: new Date().toISOString(),
    read: false,
    linkId: params.linkId
  };

  db.notifications.unshift(newNotif);
  if (db.notifications.length > 50) {
    db.notifications = db.notifications.slice(0, 50);
  }
  return newNotif;
}

export function markNotificationRead(id: string): boolean {
  const db = ensureDbFile();
  const notif = db.notifications.find(n => n.id === id);
  if (!notif) return false;
  notif.read = true;
  writeDbFile(db);
  return true;
}

export function markAllNotificationsRead(): void {
  const db = ensureDbFile();
  db.notifications.forEach(n => { n.read = true; });
  writeDbFile(db);
}

// ==================== HOSPITAL STATS & REPORTS ====================
export function getHospitalStats(): HospitalStats {
  const db = ensureDbFile();
  const todayStr = new Date().toISOString().split('T')[0];

  const totalPatients = db.patients.length;
  const totalDoctors = db.doctors.length;
  const totalAppointments = db.appointments.length;
  const todayAppointments = db.appointments.filter(a => a.date === todayStr).length;
  const completedAppointments = db.appointments.filter(a => a.status === 'Completed').length;
  const totalPrescriptions = db.prescriptions.length;

  const totalRevenue = db.bills
    .filter(b => b.status === 'Paid')
    .reduce((acc, curr) => acc + curr.paidAmount, 0);

  const pendingRevenue = db.bills
    .filter(b => b.status === 'Pending')
    .reduce((acc, curr) => acc + (curr.totalAmount - curr.paidAmount), 0);

  return {
    totalPatients,
    totalDoctors,
    totalAppointments,
    todayAppointments,
    completedAppointments,
    totalPrescriptions,
    totalRevenue: Number(totalRevenue.toFixed(2)),
    pendingRevenue: Number(pendingRevenue.toFixed(2))
  };
}

export function resetHospitalDatabase(): HospitalDatabaseSchema {
  const initial: HospitalDatabaseSchema = {
    users: [...INITIAL_USERS],
    patients: [...INITIAL_PATIENTS],
    doctors: [...INITIAL_DOCTORS],
    departments: [...INITIAL_DEPARTMENTS],
    appointments: [...INITIAL_APPOINTMENTS],
    prescriptions: [...INITIAL_PRESCRIPTIONS],
    bills: [...INITIAL_BILLS],
    notifications: [...INITIAL_NOTIFICATIONS]
  };
  writeDbFile(initial);
  return initial;
}
