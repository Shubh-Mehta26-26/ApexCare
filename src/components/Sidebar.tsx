'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  FileText, 
  CreditCard, 
  BarChart3, 
  Database,
  Stethoscope,
  HeartPulse
} from 'lucide-react';
import { UserRole } from '@/lib/types';

export type ActiveTab = 'dashboard' | 'patients' | 'appointments' | 'prescriptions' | 'billing' | 'reports';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userRole: UserRole;
  counts: {
    patients: number;
    appointments: number;
    prescriptions: number;
    bills: number;
  };
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  userRole,
  counts
}: SidebarProps) {
  const navItems = [
    {
      id: 'dashboard' as ActiveTab,
      label: 'Overview & KPIs',
      icon: LayoutDashboard,
      badge: null,
      visible: true
    },
    {
      id: 'patients' as ActiveTab,
      label: 'Patients Directory',
      icon: Users,
      badge: counts.patients,
      visible: true
    },
    {
      id: 'appointments' as ActiveTab,
      label: 'Appointments',
      icon: CalendarCheck,
      badge: counts.appointments,
      visible: true
    },
    {
      id: 'prescriptions' as ActiveTab,
      label: 'Prescriptions (Rx)',
      icon: FileText,
      badge: counts.prescriptions,
      visible: true
    },
    {
      id: 'billing' as ActiveTab,
      label: 'Billing & Invoices',
      icon: CreditCard,
      badge: counts.bills,
      visible: userRole !== 'doctor' // Doctors don't handle billing directly
    },
    {
      id: 'reports' as ActiveTab,
      label: 'Clinical Reports',
      icon: BarChart3,
      badge: null,
      visible: userRole === 'admin' || userRole === 'receptionist'
    }
  ];

  return (
    <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-gray-200 shrink-0 p-4">
      <div className="space-y-1">
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-3 mb-2 block">
          Clinical Management
        </span>

        {navItems
          .filter(item => item.visible)
          .map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
      </div>

      {/* Hospital Quick Status Card */}
      <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 text-xs hidden lg:block">
        <div className="flex items-center gap-2 text-blue-900 font-bold mb-1">
          <HeartPulse className="w-4 h-4 text-blue-600" />
          <span>ApexCare OPD Status</span>
        </div>
        <p className="text-gray-600 text-[11px] leading-relaxed">
          Trauma & emergency facilities open 24/7. OPD doctor consultations active.
        </p>
        <div className="mt-3 pt-2.5 border-t border-blue-200/50 flex items-center justify-between text-[11px] text-gray-500">
          <span>Active Doctors:</span>
          <span className="font-bold text-blue-700">5 On Duty</span>
        </div>
      </div>
    </aside>
  );
}
