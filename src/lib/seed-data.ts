import { 
  Department, 
  Doctor, 
  Patient, 
  Appointment, 
  Prescription, 
  Bill, 
  HospitalNotification, 
  User 
} from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Dr. Sarah Jenkins (Admin)',
    email: 'admin@apexhealth.org',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'usr-2',
    name: 'Dr. Robert Chen',
    email: 'dr.chen@apexhealth.org',
    role: 'doctor',
    doctorId: 'DOC-201',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'usr-3',
    name: 'Emily Watson (Receptionist)',
    email: 'reception@apexhealth.org',
    role: 'receptionist',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'usr-4',
    name: 'Johnathan Doe (Patient)',
    email: 'john.doe@example.com',
    role: 'patient',
    patientId: 'PAT-1001',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
  }
];

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'DEP-1',
    name: 'Cardiology',
    icon: 'HeartPulse',
    description: 'Comprehensive coronary care, echocardiograms, and cardiovascular surgery.',
    headDoctorId: 'DOC-201'
  },
  {
    id: 'DEP-2',
    name: 'Neurology',
    icon: 'Brain',
    description: 'Brain, spinal cord disorders, EEG diagnostics, and stroke management.',
    headDoctorId: 'DOC-202'
  },
  {
    id: 'DEP-3',
    name: 'Pediatrics',
    icon: 'Baby',
    description: 'Child health, neonatal critical care, and developmental diagnostics.',
    headDoctorId: 'DOC-203'
  },
  {
    id: 'DEP-4',
    name: 'Orthopedics',
    icon: 'Bone',
    description: 'Joint replacement, spine rehabilitation, fractures, and sports trauma.',
    headDoctorId: 'DOC-204'
  },
  {
    id: 'DEP-5',
    name: 'General Medicine',
    icon: 'Stethoscope',
    description: 'Primary clinical care, chronic illness control, and preventative wellness.',
    headDoctorId: 'DOC-205'
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'DOC-201',
    name: 'Dr. Robert Chen',
    specialization: 'Senior Cardiologist',
    departmentId: 'DEP-1',
    qualification: 'MD, FACC (Harvard Medical)',
    experienceYears: 16,
    consultationFee: 150,
    roomNumber: 'OPD-302',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    availableHours: '09:00 AM - 02:00 PM',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80',
    phone: '+1 (555) 301-4422',
    email: 'dr.chen@apexhealth.org'
  },
  {
    id: 'DOC-202',
    name: 'Dr. Maya Patel',
    specialization: 'Neurosurgeon & Specialist',
    departmentId: 'DEP-2',
    qualification: 'MS, MCh (Johns Hopkins)',
    experienceYears: 14,
    consultationFee: 180,
    roomNumber: 'OPD-405',
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    availableHours: '10:00 AM - 03:00 PM',
    avatar: 'https://images.unsplash.com/photo-1594824813590-48245582f074?auto=format&fit=crop&w=200&q=80',
    phone: '+1 (555) 301-8841',
    email: 'dr.patel@apexhealth.org'
  },
  {
    id: 'DOC-203',
    name: 'Dr. James Wilson',
    specialization: 'Lead Pediatrician',
    departmentId: 'DEP-3',
    qualification: 'MD Pediatrics, DCH (Oxford)',
    experienceYears: 11,
    consultationFee: 120,
    roomNumber: 'OPD-108',
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
    availableHours: '08:30 AM - 01:30 PM',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=200&q=80',
    phone: '+1 (555) 301-7729',
    email: 'dr.wilson@apexhealth.org'
  },
  {
    id: 'DOC-204',
    name: 'Dr. Lisa Ray',
    specialization: 'Orthopedic Surgeon',
    departmentId: 'DEP-4',
    qualification: 'MS Ortho, FRCS (Stanford)',
    experienceYears: 12,
    consultationFee: 140,
    roomNumber: 'OPD-215',
    availableDays: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
    availableHours: '01:00 PM - 06:00 PM',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
    phone: '+1 (555) 301-9954',
    email: 'dr.ray@apexhealth.org'
  },
  {
    id: 'DOC-205',
    name: 'Dr. Anthony Edwards',
    specialization: 'Internal Medicine Physician',
    departmentId: 'DEP-5',
    qualification: 'MBBS, MD Internal Med',
    experienceYears: 9,
    consultationFee: 100,
    roomNumber: 'OPD-102',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    availableHours: '09:00 AM - 05:00 PM',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    phone: '+1 (555) 301-1200',
    email: 'dr.edwards@apexhealth.org'
  }
];

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'PAT-1001',
    name: 'Johnathan Doe',
    age: 42,
    gender: 'Male',
    bloodGroup: 'O+',
    phone: '+1 (555) 234-8765',
    email: 'john.doe@example.com',
    address: '742 Evergreen Terrace, Springfield, OR',
    emergencyContact: {
      name: 'Mary Doe',
      relationship: 'Spouse',
      phone: '+1 (555) 234-8766'
    },
    medicalHistory: ['Hypertension', 'Mild Asthma'],
    allergies: ['Penicillin', 'Sulfa Drugs'],
    insuranceProvider: 'BlueShield Medicare Plus',
    insurancePolicyNumber: 'BSM-9923841',
    registeredAt: '2026-08-10T10:00:00Z'
  },
  {
    id: 'PAT-1002',
    name: 'Eleanor Vance',
    age: 34,
    gender: 'Female',
    bloodGroup: 'A+',
    phone: '+1 (555) 876-1234',
    email: 'eleanor.v@network.com',
    address: '124 Lakeview Ave, Austin, TX',
    emergencyContact: {
      name: 'Thomas Vance',
      relationship: 'Brother',
      phone: '+1 (555) 876-1235'
    },
    medicalHistory: ['Migraine with Aura'],
    allergies: ['None Reported'],
    insuranceProvider: 'Aetna Global Health',
    insurancePolicyNumber: 'AET-4439120',
    registeredAt: '2026-09-02T14:30:00Z'
  },
  {
    id: 'PAT-1003',
    name: 'Samuel K. Jackson',
    age: 58,
    gender: 'Male',
    bloodGroup: 'B+',
    phone: '+1 (555) 345-9876',
    email: 'sam.jackson@workplace.org',
    address: '89 Willow Creek Lane, Seattle, WA',
    emergencyContact: {
      name: 'Angela Jackson',
      relationship: 'Wife',
      phone: '+1 (555) 345-9877'
    },
    medicalHistory: ['Type 2 Diabetes', 'Coronary Artery Stent (2023)'],
    allergies: ['Aspirin'],
    insuranceProvider: 'United Healthcare Premium',
    insurancePolicyNumber: 'UHC-1008234',
    registeredAt: '2026-09-18T11:15:00Z'
  },
  {
    id: 'PAT-1004',
    name: 'Priya Nair',
    age: 27,
    gender: 'Female',
    bloodGroup: 'AB-',
    phone: '+1 (555) 456-1122',
    email: 'priya.nair@techhub.io',
    address: '305 Silicon Loop, San Jose, CA',
    emergencyContact: {
      name: 'Rohan Nair',
      relationship: 'Father',
      phone: '+1 (555) 456-1123'
    },
    medicalHistory: ['Knee Ligament Strain'],
    allergies: ['Latex'],
    insuranceProvider: 'Cigna HealthGuard',
    insurancePolicyNumber: 'CIG-8830192',
    registeredAt: '2026-10-05T09:45:00Z'
  },
  {
    id: 'PAT-1005',
    name: 'David Miller',
    age: 65,
    gender: 'Male',
    bloodGroup: 'O-',
    phone: '+1 (555) 567-3344',
    email: 'david.miller@valley.com',
    address: '422 Pine Street, Denver, CO',
    emergencyContact: {
      name: 'Karen Miller',
      relationship: 'Daughter',
      phone: '+1 (555) 567-3345'
    },
    medicalHistory: ['Osteoarthritis', 'Acid Reflux'],
    allergies: ['Ibuprofen'],
    insuranceProvider: 'Medicare Part B',
    insurancePolicyNumber: 'MED-7712390',
    registeredAt: '2026-10-20T16:20:00Z'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-5001',
    patientId: 'PAT-1001',
    patientName: 'Johnathan Doe',
    doctorId: 'DOC-201',
    doctorName: 'Dr. Robert Chen',
    departmentName: 'Cardiology',
    date: '2026-11-28', // Today!
    timeSlot: '10:00 AM',
    reason: 'Routine quarterly cardiac evaluation and ECG review',
    status: 'In-Progress',
    notes: 'Patient reports occasional shortness of breath on exertion.',
    createdAt: '2026-11-20T08:00:00Z'
  },
  {
    id: 'APT-5002',
    patientId: 'PAT-1002',
    patientName: 'Eleanor Vance',
    doctorId: 'DOC-202',
    doctorName: 'Dr. Maya Patel',
    departmentName: 'Neurology',
    date: '2026-11-28', // Today!
    timeSlot: '11:30 AM',
    reason: 'Follow-up on episodic migraines and visual aura symptoms',
    status: 'Confirmed',
    notes: 'Check response to prophylactic beta-blocker regimen.',
    createdAt: '2026-11-22T10:30:00Z'
  },
  {
    id: 'APT-5003',
    patientId: 'PAT-1003',
    patientName: 'Samuel K. Jackson',
    doctorId: 'DOC-201',
    doctorName: 'Dr. Robert Chen',
    departmentName: 'Cardiology',
    date: '2026-11-28', // Today!
    timeSlot: '01:00 PM',
    reason: 'Post-stent 3-year angiogram consultation & lipid profile review',
    status: 'Scheduled',
    notes: 'Recent fasting blood sugar elevated.',
    createdAt: '2026-11-24T14:00:00Z'
  },
  {
    id: 'APT-5004',
    patientId: 'PAT-1004',
    patientName: 'Priya Nair',
    doctorId: 'DOC-204',
    doctorName: 'Dr. Lisa Ray',
    departmentName: 'Orthopedics',
    date: '2026-12-02',
    timeSlot: '02:30 PM',
    reason: 'Left knee MRI review and physical therapy planning',
    status: 'Scheduled',
    notes: 'Check for meniscal tear signs.',
    createdAt: '2026-11-25T11:20:00Z'
  },
  {
    id: 'APT-5005',
    patientId: 'PAT-1005',
    patientName: 'David Miller',
    doctorId: 'DOC-205',
    doctorName: 'Dr. Anthony Edwards',
    departmentName: 'General Medicine',
    date: '2026-11-15',
    timeSlot: '09:30 AM',
    reason: 'Annual full geriatric health assessment & blood pressure check',
    status: 'Completed',
    notes: 'Routine labs normal. Continued joint supplements.',
    createdAt: '2026-11-01T09:00:00Z'
  }
];

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'RX-8001',
    appointmentId: 'APT-5005',
    patientId: 'PAT-1005',
    patientName: 'David Miller',
    patientAge: 65,
    patientGender: 'Male',
    doctorId: 'DOC-205',
    doctorName: 'Dr. Anthony Edwards',
    doctorSpecialization: 'Internal Medicine Physician',
    doctorQualification: 'MBBS, MD Internal Med',
    diagnosis: 'Mild Osteoarthritis of knees & Grade-1 Essential Hypertension',
    symptoms: ['Bilateral knee morning stiffness', 'Fatigue on long walks'],
    medicines: [
      {
        id: 'med-1',
        name: 'Amlodipine Besylate',
        dosage: '5mg',
        frequency: '1-0-0 (Morning after breakfast)',
        duration: '30 Days',
        instructions: 'Monitor blood pressure weekly'
      },
      {
        id: 'med-2',
        name: 'Glucosamine + Chondroitin Complex',
        dosage: '750mg',
        frequency: '0-1-0 (Lunch time)',
        duration: '60 Days',
        instructions: 'Take with plenty of water'
      },
      {
        id: 'med-3',
        name: 'Pantoprazole Sodium',
        dosage: '40mg',
        frequency: '1-0-0 (Empty stomach 30 mins before breakfast)',
        duration: '14 Days',
        instructions: 'Do not crush or chew'
      }
    ],
    labTestsRecommended: ['Complete Blood Count (CBC)', 'Serum Creatinine', 'Knee AP/Lateral X-Ray'],
    generalAdvice: 'Low-impact aquatic exercises recommended. Reduce sodium intake below 2g daily. Avoid high impact stair climbing.',
    issuedAt: '2026-11-15T10:15:00Z'
  }
];

export const INITIAL_BILLS: Bill[] = [
  {
    id: 'INV-9001',
    patientId: 'PAT-1005',
    patientName: 'David Miller',
    appointmentId: 'APT-5005',
    prescriptionId: 'RX-8001',
    items: [
      {
        id: 'bi-1',
        description: 'Specialist Consultation Fee (Dr. Anthony Edwards)',
        category: 'Consultation',
        quantity: 1,
        unitPrice: 100,
        total: 100
      },
      {
        id: 'bi-2',
        description: 'Complete Blood Count & Comprehensive Metabolic Panel',
        category: 'Lab Test',
        quantity: 1,
        unitPrice: 65,
        total: 65
      },
      {
        id: 'bi-3',
        description: 'Digital Knee X-Ray (Bilateral Views)',
        category: 'Procedure',
        quantity: 1,
        unitPrice: 110,
        total: 110
      },
      {
        id: 'bi-4',
        description: 'Pharmacy: Amlodipine 5mg & Pantoprazole 40mg',
        category: 'Medication',
        quantity: 1,
        unitPrice: 45,
        total: 45
      }
    ],
    subtotal: 320,
    discountPercentage: 10, // Senior citizen discount
    taxPercentage: 5,
    totalAmount: 302.40,
    paidAmount: 302.40,
    status: 'Paid',
    paymentMethod: 'Insurance',
    paymentReference: 'MED-7712390-CLM-01',
    issuedAt: '2026-11-15T11:00:00Z',
    dueDate: '2026-11-22T00:00:00Z'
  },
  {
    id: 'INV-9002',
    patientId: 'PAT-1001',
    patientName: 'Johnathan Doe',
    appointmentId: 'APT-5001',
    items: [
      {
        id: 'bi-5',
        description: 'Advanced Cardiology Consultation (Dr. Robert Chen)',
        category: 'Consultation',
        quantity: 1,
        unitPrice: 150,
        total: 150
      },
      {
        id: 'bi-6',
        description: '12-Lead Rest Electrocardiogram (ECG)',
        category: 'Procedure',
        quantity: 1,
        unitPrice: 85,
        total: 85
      }
    ],
    subtotal: 235,
    discountPercentage: 0,
    taxPercentage: 5,
    totalAmount: 246.75,
    paidAmount: 0,
    status: 'Pending',
    issuedAt: '2026-11-28T10:15:00Z',
    dueDate: '2026-12-05T00:00:00Z'
  }
];

export const INITIAL_NOTIFICATIONS: HospitalNotification[] = [
  {
    id: 'notif-1',
    title: 'New Appointment Scheduled',
    message: 'Johnathan Doe booked an appointment with Dr. Robert Chen (Cardiology) for 10:00 AM.',
    category: 'appointment',
    targetRole: 'all',
    timestamp: '2026-11-28T08:00:00Z',
    read: false,
    linkId: 'APT-5001'
  },
  {
    id: 'notif-2',
    title: 'Invoice Generated',
    message: 'Invoice #INV-9002 generated for Johnathan Doe ($246.75) pending payment.',
    category: 'billing',
    targetRole: 'admin',
    timestamp: '2026-11-28T10:15:00Z',
    read: false,
    linkId: 'INV-9002'
  },
  {
    id: 'notif-3',
    title: 'Consultation in Progress',
    message: 'Dr. Robert Chen has initiated the consultation for Johnathan Doe in OPD-302.',
    category: 'appointment',
    targetRole: 'receptionist',
    timestamp: '2026-11-28T10:05:00Z',
    read: true,
    linkId: 'APT-5001'
  }
];
