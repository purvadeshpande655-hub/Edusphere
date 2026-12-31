import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  Award, 
  BrainCircuit, 
  Bot,
  Sparkles,
  ShieldCheck,
  FileText,
  ClipboardCheck,
} from 'lucide-react';

export default function Sidebar({
  activeTab,
  setActiveTab,
  onOpenChatbot,
  student,
  assignments = [],
  userRole,
}) {
  
  const pendingAssignmentCount = assignments.filter(
    (assignment) => assignment.status === 'NOT SUBMITTED'
  ).length;
  const studentNav = [
    { id: 'dashboard', label: 'My semester', icon: LayoutDashboard },
    { id: 'attendance', label: 'Attendance', icon: Calendar, badge: `${student?.overallAttendance ?? 0}%` },
    { id: 'leave', label: 'Leave applications', icon: FileText },
    { id: 'assignments', label: 'Assignments & courses', icon: BookOpen, badge: `${pendingAssignmentCount} due` },
    { id: 'certificates', label: 'Certificates', icon: Award, highlight: true },
    { id: 'ai-analytics', label: 'Progress & score estimate', icon: BrainCircuit, highlight: true },
  ];
  const facultyNav = [
    { id: 'faculty-workspace', label: 'Faculty workspace', icon: ClipboardCheck },
  ];
  const navigation = userRole === 'faculty' ? facultyNav : studentNav;

  return (
    <aside className="w-64 bg-white/75 border-r border-slate-200/70 min-h-[calc(100vh-4.5rem)] p-4 flex flex-col justify-between shrink-0 hidden md:flex">
      <div className="space-y-6">
        
        {/* Account context card */}
        <div className="px-3.5 py-3.5 bg-gradient-to-br from-indigo-50 to-cyan-50/70 rounded-2xl border border-indigo-100/70">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              {userRole === 'faculty' ? 'Faculty workspace' : 'My student portal'}
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <p className="font-extrabold text-xs text-indigo-900 mt-1">
            {userRole === 'faculty' ? 'Teaching and class tools' : 'Your study space'}
          </p>
          <span className="text-[10px] text-slate-500 block mt-0.5">
            {userRole === 'faculty' ? 'Attendance, assignments and grading' : 'Classes, progress and requests'}
          </span>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1.5">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold transition duration-150 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200/70'
                    : 'text-slate-600 hover:text-indigo-800 hover:bg-indigo-50/80'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                    isActive 
                      ? 'bg-white/20 text-white' 
                      : item.badge.includes('%') && Number.parseFloat(item.badge) < 75
                        ? 'bg-rose-100 text-rose-700 border border-rose-200'
                      : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Launch Button for AI Chatbot */}
        {userRole !== 'faculty' && <div className="pt-2 border-t border-slate-100">
          <button
            onClick={onOpenChatbot}
            className="w-full p-3 rounded-2xl bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-100 hover:border-violet-300 text-left transition group shadow-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-black text-purple-950 block">CampusBot AI</span>
                <span className="text-[10px] text-purple-700 font-medium">Ask a study question</span>
              </div>
            </div>
            <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
          </button>
        </div>}

      </div>

      {/* College identity */}
      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-xs text-slate-600">
        <div className="flex items-center gap-1.5 text-slate-800 font-extrabold text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          Autonomous Institute
        </div>
        <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
          Cummins College of Engineering for Women, Nagpur
        </p>
        <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
          Affiliated to RTM Nagpur University
        </p>
      </div>
    </aside>
  );
}
