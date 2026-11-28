'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Sidebar, { ActiveTab } from '@/components/Sidebar';
import DashboardView from '@/components/DashboardView';
import PatientsView from '@/components/PatientsView';
import AppointmentsView from '@/components/AppointmentsView';
import PrescriptionsView from '@/components/PrescriptionsView';
import BillingView from '@/components/BillingView';
import ReportsView from '@/components/ReportsView';
import NotificationsDrawer from '@/components/NotificationsDrawer';
import DatabaseSchemaModal from '@/components/DatabaseSchemaModal';
import { 
  User, 
  Patient, 
  Doctor, 
  Department, 
  Appointment, 
  Prescription, 
  Bill, 
  HospitalNotification, 
  HospitalStats,
  AppointmentStatus,
  PaymentMethod 
} from '@/lib/types';
import { INITIAL_USERS } from '@/lib/seed-data';
import { CheckCircle2, AlertCircle, BellRing, HeartPulse } from 'lucide-react';

export default function HospitalPortal() {
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]); // Default Admin
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  // Backend Data
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [notifications, setNotifications] = useState<HospitalNotification[]>([]);
  const [stats, setStats] = useState<HospitalStats>({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    todayAppointments: 0,
    completedAppointments: 0,
    totalPrescriptions: 0,
    totalRevenue: 0,
    pendingRevenue: 0
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isResetting, setIsResetting] = useState(false);

  // Modals & Drawers
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSchemaOpen, setIsSchemaOpen] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [preSelectedApptForRx, setPreSelectedApptForRx] = useState<Appointment | null>(null);

  // Live Toast
  const [toastAlert, setToastAlert] = useState<{ message: string; type?: 'info' | 'success' | 'alert' } | null>(null);

  const showToast = (message: string, type: 'info' | 'success' | 'alert' = 'success') => {
    setToastAlert({ message, type });
    setTimeout(() => {
      setToastAlert(null);
    }, 4500);
  };

  // Fetch all data
  const fetchAllData = useCallback(async () => {
    try {
      const [ptsRes, docRes, apptRes, rxRes, billRes, notifRes, statsRes] = await Promise.all([
        fetch('/api/patients'),
        fetch('/api/doctors'),
        fetch('/api/appointments'),
        fetch('/api/prescriptions'),
        fetch('/api/billing'),
        fetch('/api/notifications'),
        fetch('/api/reports')
      ]);

      const [pts, doc, appt, rx, bill, notif, rep] = await Promise.all([
        ptsRes.json(),
        docRes.json(),
        apptRes.json(),
        rxRes.json(),
        billRes.json(),
        notifRes.json(),
        statsRes.json()
      ]);

      if (pts.success) setPatients(pts.patients);
      if (doc.success) {
        setDoctors(doc.doctors);
        setDepartments(doc.departments);
      }
      if (appt.success) setAppointments(appt.appointments);
      if (rx.success) setPrescriptions(rx.prescriptions);
      if (bill.success) setBills(bill.bills);
      if (notif.success) setNotifications(notif.notifications);
      if (rep.success) setStats(rep.stats);
    } catch (err) {
      console.error('Error loading hospital data:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
    // Live polling for notification updates every 6 seconds
    const interval = setInterval(fetchAllData, 6000);
    return () => clearInterval(interval);
  }, [fetchAllData]);

  // Handle Register Patient
  const handleRegisterPatient = async (patientData: any) => {
    const res = await fetch('/api/patients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patientData)
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to register patient');
    }
    showToast(`Patient ${data.patient.name} registered (ID: ${data.patient.id})`);
    fetchAllData();
  };

  // Handle Schedule Appointment
  const handleScheduleAppointment = async (apptData: any) => {
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(apptData)
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to schedule appointment');
    }
    showToast(`Appointment ${data.appointment.id} scheduled for ${data.appointment.patientName}`);
    fetchAllData();
  };

  // Handle Update Appointment Status
  const handleUpdateAppointmentStatus = async (id: string, status: AppointmentStatus) => {
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Appointment status updated to ${status}`);
        fetchAllData();
      }
    } catch {
      showToast('Error updating status', 'alert');
    }
  };

  // Handle Create Prescription
  const handleCreatePrescription = async (rxData: any) => {
    const res = await fetch('/api/prescriptions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rxData)
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to issue prescription');
    }
    showToast(`Prescription ${data.prescription.id} generated for ${data.prescription.patientName}`);
    fetchAllData();
  };

  // Handle Create Bill
  const handleCreateBill = async (billData: any) => {
    const res = await fetch('/api/billing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(billData)
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to generate invoice');
    }
    showToast(`Invoice ${data.bill.id} created (₹${data.bill.totalAmount})`);
    fetchAllData();
  };

  // Handle Record Payment
  const handleRecordPayment = async (billId: string, paymentMethod: PaymentMethod) => {
    const res = await fetch(`/api/billing/${billId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentMethod })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to record payment');
    }
    showToast(`Payment of ₹${data.bill.totalAmount} collected via ${paymentMethod}!`);
    fetchAllData();
  };

  // Mark notification read
  const handleMarkNotificationRead = async (id: string) => {
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchAllData();
  };

  const handleMarkAllNotificationsRead = async () => {
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ all: true })
    });
    fetchAllData();
  };

  // Simulate Urgent Real-Time Booking
  const handleSimulateUrgentBooking = async () => {
    try {
      const randomPatient = patients[Math.floor(Math.random() * patients.length)] || patients[0];
      const randomDoctor = doctors[Math.floor(Math.random() * doctors.length)] || doctors[0];
      const urgentSlots = ['02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM'];
      const slot = urgentSlots[Math.floor(Math.random() * urgentSlots.length)];

      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: randomPatient.id,
          doctorId: randomDoctor.id,
          date: new Date().toISOString().split('T')[0],
          timeSlot: slot,
          reason: 'Emergency Referral: Acute thoracic discomfort & elevated blood pressure',
          notes: 'Urgent priority booking from trauma hotline'
        })
      });

      const data = await res.json();
      if (data.success) {
        showToast(
          `🔴 REAL-TIME NOTIFICATION: Urgent booking for ${randomPatient.name} with ${randomDoctor.name} at ${slot}!`,
          'alert'
        );
        fetchAllData();
      } else {
        // Post direct notification
        await fetch('/api/notifications', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: 'Urgent OPD Consultation Alert',
            message: `Priority appointment requested for ${randomPatient.name} with ${randomDoctor.name}.`,
            category: 'appointment'
          })
        });
        showToast(`Emergency alert broadcasted for ${randomPatient.name}`, 'alert');
        fetchAllData();
      }
    } catch {
      showToast('Error during live simulation', 'alert');
    }
  };

  // Handle Reset DB
  const handleResetData = async () => {
    if (!confirm('Restore hospital database back to clean clinical demo state?')) return;
    try {
      setIsResetting(true);
      const res = await fetch('/api/reset', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Hospital database reset to original seed data!');
        fetchAllData();
      }
    } catch {
      showToast('Error resetting database', 'alert');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-gray-900 flex flex-col font-sans">
      {/* Toast Alert */}
      {toastAlert && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border animate-in slide-in-from-bottom-5 duration-300 ${
          toastAlert.type === 'alert'
            ? 'bg-rose-950 text-white border-rose-800'
            : 'bg-gray-900 text-white border-gray-700'
        }`}>
          {toastAlert.type === 'alert' ? (
            <HeartPulse className="w-5 h-5 text-rose-400 shrink-0 animate-bounce" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-semibold">{toastAlert.message}</span>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        currentUser={currentUser}
        onSwitchUser={(user) => {
          setCurrentUser(user);
          showToast(`Logged in as ${user.name} (${user.role.toUpperCase()})`);
          if (user.role === 'doctor' && activeTab === 'billing') {
            setActiveTab('appointments');
          }
        }}
        availableUsers={INITIAL_USERS}
        notifications={notifications}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenSchema={() => setIsSchemaOpen(true)}
        onSimulateUrgentBooking={handleSimulateUrgentBooking}
        onResetData={handleResetData}
        isResetting={isResetting}
      />

      {/* Main Body */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setSelectedPatientId(null);
            setPreSelectedApptForRx(null);
          }}
          userRole={currentUser.role}
          counts={{
            patients: patients.length,
            appointments: appointments.length,
            prescriptions: prescriptions.length,
            bills: bills.length
          }}
        />

        {/* Dynamic Content Panel */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center py-24 space-y-3 flex-col">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-gray-500 font-medium">Connecting to hospital clinical repository...</p>
            </div>
          ) : activeTab === 'dashboard' ? (
            <DashboardView
              stats={stats}
              patients={patients}
              doctors={doctors}
              appointments={appointments}
              prescriptions={prescriptions}
              bills={bills}
              onOpenPatientModal={() => setActiveTab('patients')}
              onOpenAppointmentModal={() => setActiveTab('appointments')}
              onOpenBillingModal={() => setActiveTab('billing')}
              onOpenPrescriptionModal={() => setActiveTab('prescriptions')}
              onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
              onSelectPatient={(pid) => {
                setSelectedPatientId(pid);
                setActiveTab('patients');
              }}
            />
          ) : activeTab === 'patients' ? (
            <PatientsView
              patients={patients}
              appointments={appointments}
              prescriptions={prescriptions}
              bills={bills}
              onRegisterPatient={handleRegisterPatient}
              onOpenAppointmentModalWithPatient={(pid) => {
                setSelectedPatientId(pid);
                setActiveTab('appointments');
              }}
              selectedPatientId={selectedPatientId}
              onClosePatientDrawer={() => setSelectedPatientId(null)}
            />
          ) : activeTab === 'appointments' ? (
            <AppointmentsView
              appointments={appointments}
              patients={patients}
              doctors={doctors}
              departments={departments}
              onScheduleAppointment={handleScheduleAppointment}
              onUpdateStatus={handleUpdateAppointmentStatus}
              onOpenPrescriptionWithAppointment={(appt) => {
                setPreSelectedApptForRx(appt);
                setActiveTab('prescriptions');
              }}
              preSelectedPatientId={selectedPatientId}
            />
          ) : activeTab === 'prescriptions' ? (
            <PrescriptionsView
              prescriptions={prescriptions}
              appointments={appointments}
              patients={patients}
              doctors={doctors}
              onCreatePrescription={handleCreatePrescription}
              preSelectedAppointment={preSelectedApptForRx}
            />
          ) : activeTab === 'billing' ? (
            <BillingView
              bills={bills}
              patients={patients}
              onCreateBill={handleCreateBill}
              onRecordPayment={handleRecordPayment}
            />
          ) : (
            <ReportsView
              stats={stats}
              departments={departments}
              doctors={doctors}
              appointments={appointments}
              bills={bills}
              patients={patients}
            />
          )}
        </main>
      </div>

      {/* Notifications Drawer */}
      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkRead={handleMarkNotificationRead}
        onMarkAllRead={handleMarkAllNotificationsRead}
      />

      {/* Database Schema & Relational Modal */}
      <DatabaseSchemaModal
        isOpen={isSchemaOpen}
        onClose={() => setIsSchemaOpen(false)}
        recordCounts={{
          patients: patients.length,
          doctors: doctors.length,
          departments: departments.length,
          appointments: appointments.length,
          prescriptions: prescriptions.length,
          bills: bills.length,
          notifications: notifications.length
        }}
      />
    </div>
  );
}
