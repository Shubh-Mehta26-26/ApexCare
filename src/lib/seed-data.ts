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
    name: 'Dr. Sunita Kulkarni (Admin)',
    email: 'admin@apexhealth.org',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'usr-2',
    name: 'Dr. Rajesh Varma',
    email: 'dr.varma@apexhealth.org',
    role: 'doctor',
    doctorId: 'DOC-201',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'usr-3',
    name: 'Priya Sharma (Receptionist)',
    email: 'reception@apexhealth.org',
    role: 'receptionist',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'usr-4',
    name: 'Aarav Patel (Patient)',
    email: 'aarav.patel@example.com',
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
    name: 'Dr. Rajesh Varma',
    specialization: 'Senior Interventional Cardiologist',
    departmentId: 'DEP-1',
    qualification: 'MBBS, MD, DM Cardiology (AIIMS New Delhi)',
    experienceYears: 16,
    consultationFee: 1200,
    roomNumber: 'OPD-302',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    availableHours: '09:00 AM - 02:00 PM',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98201 44220',
    email: 'dr.varma@apexhealth.org'
  },
  {
    id: 'DOC-202',
    name: 'Dr. Maya Patel',
    specialization: 'Neurosurgeon & Specialist',
    departmentId: 'DEP-2',
    qualification: 'MBBS, MS, MCh Neurosurgery (NIMHANS)',
    experienceYears: 14,
    consultationFee: 1500,
    roomNumber: 'OPD-405',
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    availableHours: '10:00 AM - 03:00 PM',
    avatar: 'https://images.unsplash.com/photo-1594824813590-48245582f074?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98201 88410',
    email: 'dr.patel@apexhealth.org'
  },
  {
    id: 'DOC-203',
    name: 'Dr. Vikram Malhotra',
    specialization: 'Lead Pediatrician',
    departmentId: 'DEP-3',
    qualification: 'MBBS, MD Pediatrics, DCH (CMC Vellore)',
    experienceYears: 11,
    consultationFee: 900,
    roomNumber: 'OPD-108',
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
    availableHours: '08:30 AM - 01:30 PM',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98201 77290',
    email: 'dr.malhotra@apexhealth.org'
  },
  {
    id: 'DOC-204',
    name: 'Dr. Meera Nambiar',
    specialization: 'Orthopedic & Spine Surgeon',
    departmentId: 'DEP-4',
    qualification: 'MBBS, MS Ortho, DNB (PGIMER Chandigarh)',
    experienceYears: 12,
    consultationFee: 1000,
    roomNumber: 'OPD-215',
    availableDays: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
    availableHours: '01:00 PM - 06:00 PM',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98201 99540',
    email: 'dr.nambiar@apexhealth.org'
  },
  {
    id: 'DOC-205',
    name: 'Dr. Amit Joshi',
    specialization: 'Internal Medicine Consultant',
    departmentId: 'DEP-5',
    qualification: 'MBBS, MD General Medicine (KEM Hospital Mumbai)',
    experienceYears: 9,
    consultationFee: 800,
    roomNumber: 'OPD-102',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    availableHours: '09:00 AM - 05:00 PM',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98201 12000',
    email: 'dr.joshi@apexhealth.org'
  }
];

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'PAT-1001',
    name: 'Aarav Patel',
    age: 42,
    gender: 'Male',
    bloodGroup: 'O+',
    phone: '+91 98765 43210',
    email: 'aarav.patel@example.com',
    address: 'Flat 402, Shanti Heights, 100 Feet Road, Indiranagar, Bengaluru',
    emergencyContact: {
      name: 'Neha Patel',
      relationship: 'Spouse',
      phone: '+91 98765 43211'
    },
    medicalHistory: ['Hypertension', 'Mild Asthma'],
    allergies: ['Penicillin', 'Sulfa Drugs'],
    insuranceProvider: 'Star Health Comprehensive Shield',
    insurancePolicyNumber: 'STAR-IND-992384',
    registeredAt: '2026-08-10T10:00:00Z'
  },
  {
    id: 'PAT-1002',
    name: 'Ananya Iyer',
    age: 34,
    gender: 'Female',
    bloodGroup: 'A+',
    phone: '+91 98450 12345',
    email: 'ananya.iyer@network.in',
    address: 'Plot 18, 4th Avenue, Anna Nagar West, Chennai',
    emergencyContact: {
      name: 'Karthik Iyer',
      relationship: 'Brother',
      phone: '+91 98450 12346'
    },
    medicalHistory: ['Migraine with Aura'],
    allergies: ['None Reported'],
    insuranceProvider: 'HDFC ERGO Optima Secure',
    insurancePolicyNumber: 'HDFC-MED-443912',
    registeredAt: '2026-09-02T14:30:00Z'
  },
  {
    id: 'PAT-1003',
    name: 'Suresh Kumar',
    age: 58,
    gender: 'Male',
    bloodGroup: 'B+',
    phone: '+91 98110 34567',
    email: 'suresh.kumar@workplace.co.in',
    address: '89, Sector 14, Shanti Niketan, New Delhi',
    emergencyContact: {
      name: 'Sunita Kumar',
      relationship: 'Wife',
      phone: '+91 98110 34568'
    },
    medicalHistory: ['Type 2 Diabetes', 'Coronary Stent Implant (2023)'],
    allergies: ['Aspirin'],
    insuranceProvider: 'Care Health Super Mediclaim',
    insurancePolicyNumber: 'CARE-MED-100823',
    registeredAt: '2026-09-18T11:15:00Z'
  },
  {
    id: 'PAT-1004',
    name: 'Pooja Nair',
    age: 27,
    gender: 'Female',
    bloodGroup: 'AB-',
    phone: '+91 98950 45678',
    email: 'pooja.nair@techhub.in',
    address: '305, Coconut Grove, Marine Drive, Kochi',
    emergencyContact: {
      name: 'Rohan Nair',
      relationship: 'Father',
      phone: '+91 98950 45679'
    },
    medicalHistory: ['Knee Ligament Strain'],
    allergies: ['Latex'],
    insuranceProvider: 'Niva Bupa Health Companion',
    insurancePolicyNumber: 'NIVA-MED-883019',
    registeredAt: '2026-10-05T09:45:00Z'
  },
  {
    id: 'PAT-1005',
    name: 'Ramesh Chandran',
    age: 65,
    gender: 'Male',
    bloodGroup: 'O-',
    phone: '+91 98490 56789',
    email: 'ramesh.chandran@heritage.org',
    address: '12-4/A, Road No. 3, Banjara Hills, Hyderabad',
    emergencyContact: {
      name: 'Shweta Chandran',
      relationship: 'Daughter',
      phone: '+91 98490 56790'
    },
    medicalHistory: ['Osteoarthritis', 'Acid Reflux'],
    allergies: ['Ibuprofen'],
    insuranceProvider: 'New India Assurance Senior Citizen Health',
    insurancePolicyNumber: 'NIA-MED-771239',
    registeredAt: '2026-10-20T16:20:00Z'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-5001',
    patientId: 'PAT-1001',
    patientName: 'Aarav Patel',
    doctorId: 'DOC-201',
    doctorName: 'Dr. Rajesh Varma',
    departmentName: 'Cardiology',
    date: '2026-11-28', // Today!
    timeSlot: '10:00 AM',
    reason: 'Routine quarterly cardiac evaluation and ECG review',
    status: 'In-Progress',
    notes: 'Patient reports occasional shortness of breath on climbing stairs.',
    createdAt: '2026-11-20T08:00:00Z'
  },
  {
    id: 'APT-5002',
    patientId: 'PAT-1002',
    patientName: 'Ananya Iyer',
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
    patientName: 'Suresh Kumar',
    doctorId: 'DOC-201',
    doctorName: 'Dr. Rajesh Varma',
    departmentName: 'Cardiology',
    date: '2026-11-28', // Today!
    timeSlot: '01:00 PM',
    reason: 'Post-stent 3-year angiogram consultation & lipid profile review',
    status: 'Scheduled',
    notes: 'Recent fasting blood sugar slightly elevated.',
    createdAt: '2026-11-24T14:00:00Z'
  },
  {
    id: 'APT-5004',
    patientId: 'PAT-1004',
    patientName: 'Pooja Nair',
    doctorId: 'DOC-204',
    doctorName: 'Dr. Meera Nambiar',
    departmentName: 'Orthopedics',
    date: '2026-12-02',
    timeSlot: '02:30 PM',
    reason: 'Left knee MRI review and physiotherapy rehabilitation planning',
    status: 'Scheduled',
    notes: 'Check for signs of meniscal strain.',
    createdAt: '2026-11-25T11:20:00Z'
  },
  {
    id: 'APT-5005',
    patientId: 'PAT-1005',
    patientName: 'Ramesh Chandran',
    doctorId: 'DOC-205',
    doctorName: 'Dr. Amit Joshi',
    departmentName: 'General Medicine',
    date: '2026-11-15',
    timeSlot: '09:30 AM',
    reason: 'Annual full geriatric health assessment & blood pressure check',
    status: 'Completed',
    notes: 'Routine labs normal. Continue joint supplement regimen.',
    createdAt: '2026-11-01T09:00:00Z'
  }
];

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'RX-8001',
    appointmentId: 'APT-5005',
    patientId: 'PAT-1005',
    patientName: 'Ramesh Chandran',
    patientAge: 65,
    patientGender: 'Male',
    doctorId: 'DOC-205',
    doctorName: 'Dr. Amit Joshi',
    doctorSpecialization: 'Internal Medicine Consultant',
    doctorQualification: 'MBBS, MD General Medicine (KEM Hospital Mumbai)',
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
        instructions: 'Take with warm water'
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
    labTestsRecommended: ['Complete Blood Count (CBC)', 'Serum Creatinine', 'Knee AP/Lateral Digital X-Ray'],
    generalAdvice: 'Low-impact aquatic exercises or light morning walks recommended. Reduce dietary sodium intake. Avoid climbing steep stairs.',
    issuedAt: '2026-11-15T10:15:00Z'
  }
];

export const INITIAL_BILLS: Bill[] = [
  {
    id: 'INV-9001',
    patientId: 'PAT-1005',
    patientName: 'Ramesh Chandran',
    appointmentId: 'APT-5005',
    prescriptionId: 'RX-8001',
    items: [
      {
        id: 'bi-1',
        description: 'Specialist Consultation Fee (Dr. Amit Joshi)',
        category: 'Consultation',
        quantity: 1,
        unitPrice: 800,
        total: 800
      },
      {
        id: 'bi-2',
        description: 'Complete Blood Count & Comprehensive Metabolic Panel',
        category: 'Lab Test',
        quantity: 1,
        unitPrice: 650,
        total: 650
      },
      {
        id: 'bi-3',
        description: 'Digital Knee X-Ray (Bilateral Views)',
        category: 'Procedure',
        quantity: 1,
        unitPrice: 1100,
        total: 1100
      },
      {
        id: 'bi-4',
        description: 'Hospital Pharmacy: Amlodipine 5mg & Pantoprazole 40mg',
        category: 'Medication',
        quantity: 1,
        unitPrice: 450,
        total: 450
      }
    ],
    subtotal: 3000,
    discountPercentage: 10, // Senior citizen discount
    taxPercentage: 5,
    totalAmount: 2835.00,
    paidAmount: 2835.00,
    status: 'Paid',
    paymentMethod: 'Insurance',
    paymentReference: 'NIA-MED-771239-CLM-01',
    issuedAt: '2026-11-15T11:00:00Z',
    dueDate: '2026-11-22T00:00:00Z'
  },
  {
    id: 'INV-9002',
    patientId: 'PAT-1001',
    patientName: 'Aarav Patel',
    appointmentId: 'APT-5001',
    items: [
      {
        id: 'bi-5',
        description: 'Advanced Cardiology Consultation (Dr. Rajesh Varma)',
        category: 'Consultation',
        quantity: 1,
        unitPrice: 1200,
        total: 1200
      },
      {
        id: 'bi-6',
        description: '12-Lead Rest Electrocardiogram (ECG)',
        category: 'Procedure',
        quantity: 1,
        unitPrice: 850,
        total: 850
      }
    ],
    subtotal: 2050,
    discountPercentage: 0,
    taxPercentage: 5,
    totalAmount: 2152.50,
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
    message: 'Aarav Patel booked an appointment with Dr. Rajesh Varma (Cardiology) for 10:00 AM.',
    category: 'appointment',
    targetRole: 'all',
    timestamp: '2026-11-28T08:00:00Z',
    read: false,
    linkId: 'APT-5001'
  },
  {
    id: 'notif-2',
    title: 'Invoice Generated',
    message: 'Invoice #INV-9002 generated for Aarav Patel (₹2,152.50) pending payment.',
    category: 'billing',
    targetRole: 'admin',
    timestamp: '2026-11-28T10:15:00Z',
    read: false,
    linkId: 'INV-9002'
  },
  {
    id: 'notif-3',
    title: 'Consultation in Progress',
    message: 'Dr. Rajesh Varma has initiated the OPD consultation for Aarav Patel in OPD-302.',
    category: 'appointment',
    targetRole: 'receptionist',
    timestamp: '2026-11-28T10:05:00Z',
    read: true,
    linkId: 'APT-5001'
  }
];
