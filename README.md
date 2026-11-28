# ApexCare — Hospital Management System

A full-stack, enterprise-grade **Hospital Management System** built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

---

## 🏥 Modules & Key Features

### 1. Patient Registration & Records
- Register patients with comprehensive demographics: Full Name, Age, Gender, Blood Group, Phone, Email, Address.
- Emergency contact details (Name, Relationship, Phone number).
- Clinical history & known allergies tracking (e.g. *Penicillin, Aspirin, Latex*).
- Insurance provider & policy number integration.
- Generates unique Patient IDs (`PAT-1001`, `PAT-1002`, ...).
- **Patient 360 Medical Record Drawer**: Unified view connecting patient personal details with their scheduled appointments, issued prescriptions, and billing invoices.

### 2. Doctor Appointment Scheduling
- Doctors catalog with departmental mapping (*Cardiology, Neurology, Pediatrics, Orthopedics, General Medicine*), consultation fees, room/chamber, and experience.
- Interactive booking scheduler with date and time-slot selectors.
- **Slot Conflict Detection**: Automatically intercepts and blocks double-booking attempts for the same doctor at the same date and time.
- Lifecycle Status Progression: `Scheduled` ➔ `Confirmed` ➔ `In-Progress` ➔ `Completed` / `Cancelled`.
- Direct shortcut to launch prescription writing for in-progress or completed appointments.

### 3. Prescription Management (Rx)
- Electronic prescription authoring directly linked to patient visits and appointments.
- Diagnosis & symptoms recorder.
- Itemized medication scheduler with Drug Name, Strength/Dosage (e.g. `500mg`), Regimen/Frequency (e.g. `1-0-1 After Food`), Duration, and instructions.
- Diagnostic lab tests recommendations (e.g. *CBC, ECG, MRI, Lipid Profile*).
- Dietary and lifestyle guidance.
- **Printable Clinical Prescription Pad**: Formatted hospital letterhead with doctor's registration number, patient age/gender, Rx emblem, medication schedule table, digital signature stamp, and one-click print feature.

### 4. Centralized Billing & Invoicing
- Itemized invoices for consultations, pharmacy medications, laboratory diagnostics, procedures, and room charges.
- Configurable discount percentage and tax calculation.
- Payment Status: `Paid`, `Pending`.
- Payment Methods: `Credit Card`, `Debit Card`, `Cash`, `Health Insurance`, `UPI / Online`.
- Payment collection modal with instant receipt generation and confetti confirmation.
- **Printable Official Hospital Invoice & Tax Receipt**: Professional statement itemizing line items, taxes, discounts, amount paid, and outstanding balance.

### 5. Clinical Reports & Operations Analytics
- Real-time KPIs: Registered Patients, Daily Appointments, Completed Consultations, Settled Revenue vs Pending Balances.
- Department appointment distribution and specialist workload ratio.
- Revenue stream breakdown (Consultation, Lab Tests, Pharmacy, Procedures).
- Patient blood group demographics inventory (`O+`, `A+`, `B+`, `AB+`, etc.).
- **CSV Data Export**: Download full clinical and financial metrics to a `.csv` spreadsheet with one click.

### 6. Relational Database Architecture
- Relational entities with primary keys and foreign keys:
  - `Department` (1:N) ➔ `Doctor`
  - `Doctor` (1:N) ➔ `Appointment`
  - `Patient` (1:N) ➔ `Appointment`
  - `Appointment` (1:1) ➔ `Prescription`
  - `Patient` (1:N) ➔ `Bill`
  - `Appointment` (1:1) ➔ `Bill`
- Interactive **Database Schema Viewer** modal in the UI displaying all table structures, foreign keys, cardinality, and live record counts.

### 7. Role-Based Authentication & Access Control (RBAC)
- Fast one-click Role Switcher in the top header:
  - **Admin** (`Dr. Sarah Jenkins`): Full access to dashboard, patients, appointments, billing, and reports.
  - **Doctor** (`Dr. Robert Chen`): View assigned appointments, author prescriptions, examine patient 360 histories.
  - **Receptionist** (`Emily Watson`): Patient registration, appointment scheduling, billing invoices.
  - **Patient** (`Johnathan Doe`): View appointments, prescriptions, and invoices.

### 8. Real-Time Appointment Notifications
- Live Notification Bell with unread counter badge.
- Slide-over notification panel with timestamped feeds.
- Toast notifications that appear dynamically when appointments are booked, statuses update, prescriptions are generated, or invoices are settled.
- **"Simulate Real-Time Booking"** button in the header to demonstrate live incoming notification events on demand.

---

## 🚀 Running the Project

### Prerequisites
- Node.js 18+ (tested with v22)
- npm or yarn

### Quick Start
1. Navigate to the project directory:
   ```bash
   cd hospital-management-system
   ```

2. Install dependencies (if needed):
   ```bash
   npm install
   ```

3. Start the dev server on port 3001:
   ```bash
   npx next dev -p 3001
   ```

4. Open your web browser at:
   **http://localhost:3001**

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/patients` | Retrieve list of patients (supports `?q=`) |
| `POST` | `/api/patients` | Register a new patient (generates `PAT-XXXX`) |
| `GET` | `/api/patients/:id` | Fetch patient with relational appointments, prescriptions & bills |
| `GET` | `/api/doctors` | List doctors and clinical departments |
| `GET` | `/api/appointments` | List appointments (supports `?doctorId=`, `?patientId=`, `?date=`) |
| `POST` | `/api/appointments` | Book appointment (with slot conflict detection) |
| `PATCH`| `/api/appointments/:id`| Update appointment status (`Confirmed`, `In-Progress`, `Completed`, `Cancelled`) |
| `GET` | `/api/prescriptions` | List prescriptions (supports `?patientId=`) |
| `POST` | `/api/prescriptions` | Issue new electronic prescription |
| `GET` | `/api/billing` | List billing invoices (supports `?patientId=`) |
| `POST` | `/api/billing` | Generate a new itemized invoice |
| `PATCH`| `/api/billing/:id` | Record payment settlement |
| `GET` | `/api/notifications` | List real-time clinical notifications |
| `PATCH`| `/api/notifications` | Mark notifications as read |
| `GET` | `/api/reports` | Get hospital KPI stats, department breakdowns, and revenue |
| `POST` | `/api/reset` | Restore clinical database to initial seed data |
