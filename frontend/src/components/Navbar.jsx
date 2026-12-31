import React, { useState } from 'react';
import { 
  Bell, 
  ShieldAlert, 
  FileText, 
  Sparkles, 
  LogOut, 
  AlertTriangle,
  CheckCircle2,
  Lock
} from 'lucide-react';

export default function Navbar({ 
  currentUser, 
  onLogout, 
  onOpenReport 
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "Assignment Reminder",
      text: "Check your profile for assignments that need attention.",
      type: "urgent",
      time: "2 hours ago",
    },
    {
      id: 2,
      title: "Attendance Summary",
      text: "Review your attendance by course.",
      type: "warning",
      time: "Today, 9:00 AM",
    },
    {
      id: 3,
      title: "Course Progress Update",
      text: "Review your course progress and identify subjects to focus on.",
      type: "info",
      time: "Yesterday",
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_-18px_rgba(31,41,55,0.35)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[4.5rem]">
          
          {/* Logo & Platform Title */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl overflow-hidden border border-slate-100 shrink-0 bg-white shadow-sm">
              <img
                src="/cummins-college-logo.jpg"
                alt="Cummins College of Engineering for Women, Nagpur logo"
                className="w-full h-full object-cover object-[88%_center]"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-700 to-violet-600 bg-clip-text text-transparent">
                  EDUSPHERE
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium hidden sm:block">
                Cummins College · Nagpur
              </p>
            </div>
          </div>

          {/* Center Badge: Student Session */}
          <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-indigo-50/80 border border-indigo-100 text-xs">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span className="font-semibold text-slate-700">
              {currentUser?.role === 'faculty' ? 'Faculty Session:' : 'Student Session:'}
            </span>
            <span className="font-mono font-bold text-indigo-700">
              {currentUser?.role === 'faculty' ? currentUser?.department : currentUser?.rollNumber || '21CS042'}
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-600 font-medium">
              {currentUser?.role === 'faculty'
                ? 'Instructor'
                : `Sem ${currentUser?.semester || 6}-${currentUser?.section || 'A'}`}
            </span>
          </div>

          {/* Action Tools & User Profile */}
          <div className="flex items-center gap-3">
            
            {/* Quick Export / Transcript Button */}
            {currentUser?.role !== 'faculty' && <button 
              onClick={onOpenReport}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition shadow-sm shadow-indigo-200"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Academic Report</span>
            </button>}

            {/* Notification Dropdown Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse"></span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-84 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      Active Student Notifications
                    </span>
                    <span className="text-[11px] bg-rose-50 text-rose-600 font-semibold px-2 py-0.5 rounded-full border border-rose-100">
                      3 Alerts
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-3.5 hover:bg-slate-50/80 transition flex gap-3 text-left">
                        {n.type === 'urgent' && <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />}
                        {n.type === 'warning' && <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />}
                        {n.type === 'info' && <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />}
                        <div>
                          <p className="text-xs font-bold text-slate-800">{n.title}</p>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{n.text}</p>
                          <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Authenticated Student Profile Badge */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-800 leading-tight">
                  {currentUser?.name || 'Lina Joe'}
                </p>
                <p className="text-[10px] text-slate-500 font-mono">
                  {currentUser?.role === 'faculty'
                    ? currentUser?.email
                    : `${currentUser?.rollNumber || '21CS042'} • CSE`}
                </p>
              </div>

              <div className="w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center text-white shadow-xs bg-gradient-to-br from-indigo-600 to-emerald-600">
                {(currentUser?.name || 'Lina Joe').split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>

              {/* Secure Log Out Button */}
              <button
                onClick={onLogout}
                title={`Log Out of ${currentUser?.role === 'faculty' ? 'Faculty' : 'Student'} Account`}
                className="ml-1 p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition flex items-center"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
