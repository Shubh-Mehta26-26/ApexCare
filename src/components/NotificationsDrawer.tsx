'use client';

import React from 'react';
import { HospitalNotification } from '@/lib/types';
import { Bell, X, Calendar, FileText, DollarSign, CheckCheck, Info, CheckCircle2 } from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: HospitalNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export default function NotificationsDrawer({
  isOpen,
  onClose,
  notifications,
  onMarkRead,
  onMarkAllRead
}: NotificationsDrawerProps) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => !n.read).length;

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'appointment':
        return <Calendar className="w-4 h-4 text-blue-600" />;
      case 'prescription':
        return <FileText className="w-4 h-4 text-purple-600" />;
      case 'billing':
        return <DollarSign className="w-4 h-4 text-emerald-600" />;
      default:
        return <Info className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl border-l border-gray-200 overflow-y-auto flex flex-col animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-gray-900 to-blue-950 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-400" />
            <div>
              <h2 className="text-base font-bold text-white">Live Notifications</h2>
              <span className="text-[11px] text-blue-200">
                {unreadCount > 0 ? `${unreadCount} unread alert(s)` : 'All caught up'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllRead}
                className="text-[11px] font-bold text-blue-300 hover:text-white flex items-center gap-1"
                title="Mark all notifications as read"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Mark All Read</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1 bg-gray-50/50">
          {notifications.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-xs">
              No notifications recorded yet.
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => onMarkRead(notif.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  !notif.read 
                    ? 'bg-white border-blue-200 shadow-xs' 
                    : 'bg-gray-50/70 border-gray-200 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="p-2 rounded-xl bg-gray-100 shrink-0">
                    {getCategoryIcon(notif.category)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-gray-900 truncate block">
                        {notif.title}
                      </span>
                      <span className="text-[10px] text-gray-400 shrink-0 ml-2">
                        {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                      {notif.message}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-gray-400">
                      <span className="capitalize font-mono">#{notif.category}</span>
                      {!notif.read && (
                        <span className="text-blue-600 font-bold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                          New
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
