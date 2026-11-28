'use client';

import React, { useState } from 'react';
import { User, UserRole, HospitalNotification } from '@/lib/types';
import { 
  Building2, 
  Bell, 
  Shield, 
  Stethoscope, 
  UserCheck, 
  User as UserIcon, 
  Zap, 
  RefreshCw, 
  Database,
  CheckCircle2,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface NavbarProps {
  currentUser: User;
  onSwitchUser: (user: User) => void;
  availableUsers: User[];
  notifications: HospitalNotification[];
  onOpenNotifications: () => void;
  onOpenSchema: () => void;
  onSimulateUrgentBooking: () => void;
  onResetData: () => void;
  isResetting?: boolean;
}

export default function Navbar({
  currentUser,
  onSwitchUser,
  availableUsers,
  notifications,
  onOpenNotifications,
  onOpenSchema,
  onSimulateUrgentBooking,
  onResetData,
  isResetting
}: NavbarProps) {
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return <span className="bg-purple-100 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase">Admin</span>;
      case 'doctor':
        return <span className="bg-blue-100 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase">Doctor</span>;
      case 'receptionist':
        return <span className="bg-emerald-100 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase">Receptionist</span>;
      case 'patient':
        return <span className="bg-amber-100 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase">Patient</span>;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Hospital Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-200">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black bg-gradient-to-r from-gray-900 via-blue-950 to-blue-800 bg-clip-text text-transparent">
                  ApexCare
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                  HEALTH SYSTEM
                </span>
              </div>
              <p className="text-[11px] text-gray-500 hidden sm:block">
                Regional Medical Center & Clinical Operations
              </p>
            </div>
          </div>

          {/* Center Action: Live Simulation & Schema */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={onSimulateUrgentBooking}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 flex items-center gap-1.5 transition-colors shadow-2xs"
              title="Trigger a real-time urgent appointment notification event"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              <span>Simulate Real-Time Booking</span>
            </button>

            <button
              onClick={onOpenSchema}
              className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100 flex items-center gap-1.5 transition-colors"
              title="View database schema & relationships"
            >
              <Database className="w-3.5 h-3.5 text-blue-600" />
              <span>DB Relationships</span>
            </button>
          </div>

          {/* Right Controls: Notifications, Reset, Role Switcher */}
          <div className="flex items-center gap-2.5">
            {/* Real-time Notifications Bell */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl border border-gray-200 transition-colors"
              title="Real-time appointment notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Reset Seed Data */}
            <button
              onClick={onResetData}
              disabled={isResetting}
              className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-xl border border-gray-200 transition-colors text-xs flex items-center gap-1"
              title="Reset hospital clinical database to initial records"
            >
              <RefreshCw className={`w-4 h-4 ${isResetting ? 'animate-spin text-blue-600' : ''}`} />
              <span className="hidden xl:inline text-[11px] font-medium">Reset Demo</span>
            </button>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 bg-white transition-all text-left shadow-2xs"
              >
                <img
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-xl object-cover border border-gray-200"
                />
                <div className="hidden sm:block">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-gray-900 leading-none">
                      {currentUser.name}
                    </span>
                  </div>
                  <div className="mt-0.5">
                    {getRoleBadge(currentUser.role)}
                  </div>
                </div>
              </button>

              {/* Dropdown Menu */}
              {isRoleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-200 p-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-2 border-b border-gray-100 text-xs">
                    <span className="font-bold text-gray-800 block">Switch User Role</span>
                    <span className="text-gray-400 text-[11px]">Experience system from different clinical perspectives</span>
                  </div>

                  <div className="py-1 space-y-1">
                    {availableUsers.map((user) => (
                      <button
                        key={user.id}
                        onClick={() => {
                          onSwitchUser(user);
                          setIsRoleDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-left transition-colors ${
                          currentUser.id === user.id ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                        }`}
                      >
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-8 h-8 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold text-gray-900 truncate block">
                            {user.name}
                          </span>
                          <span className="text-[10px] text-gray-500 block truncate">
                            {user.email}
                          </span>
                        </div>
                        {getRoleBadge(user.role)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
