import React, { useState } from 'react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Mail, 
  Phone, 
  Calendar, 
  Filter, 
  CheckCircle2, 
  UserX, 
  TrendingDown, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { AT_RISK_STUDENTS } from '../../data/mockData';

export default function AtRiskStudentsWatchlist() {
  const [students, setStudents] = useState(AT_RISK_STUDENTS);
  const [filter, setFilter] = useState('all');
  const [actionNotif, setActionNotif] = useState(null);

  const filteredStudents = students.filter(s => {
    if (filter === 'attendance') return s.attendance < 75.0;
    if (filter === 'internal') return s.predictedInternal < 15.0;
    if (filter === 'assignments') return s.pendingAssignments >= 2;
    return true;
  });

  const handleTakeAction = (studentName, actionType) => {
    setActionNotif(`Action "${actionType}" dispatched successfully for ${studentName}.`);
    setTimeout(() => setActionNotif(null), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Stats */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-rose-100 text-rose-700 rounded-xl">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900">
                  Autonomous Academic At-Risk Student Watchlist
                </h1>
                <p className="text-xs text-slate-500">
                  AI rule-based detection flagging: Attendance &lt; 75% • Predicted Internal &lt; 15/30 • Multiple Pending Assignments
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold">
              {students.length} Students Require Intervention
            </span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter By:
          </span>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl font-bold transition ${
              filter === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All At-Risk ({students.length})
          </button>
          <button
            onClick={() => setFilter('attendance')}
            className={`px-3 py-1.5 rounded-xl font-bold transition ${
              filter === 'attendance' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
            }`}
          >
            Attendance &lt; 75%
          </button>
          <button
            onClick={() => setFilter('internal')}
            className={`px-3 py-1.5 rounded-xl font-bold transition ${
              filter === 'internal' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            Internal &lt; 15/30
          </button>
          <button
            onClick={() => setFilter('assignments')}
            className={`px-3 py-1.5 rounded-xl font-bold transition ${
              filter === 'assignments' ? 'bg-purple-600 text-white' : 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200'
            }`}
          >
            Overdue Assignments (≥2)
          </button>
        </div>
      </div>

      {actionNotif && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in duration-150">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          {actionNotif}
        </div>
      )}

      {/* Student Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredStudents.map((st) => (
          <div 
            key={st.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                      {st.rollNumber}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                      st.riskLevel === 'Critical' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {st.riskLevel} Risk
                    </span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base mt-1.5">
                    {st.name}
                  </h3>
                  <span className="text-xs text-slate-500">{st.contact}</span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Status</span>
                  <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                    {st.counselingStatus}
                  </span>
                </div>
              </div>

              {/* Metrics strip */}
              <div className="grid grid-cols-3 gap-2 my-4 text-xs">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 block font-semibold">Attendance</span>
                  <span className={`text-base font-black ${st.attendance < 75 ? 'text-rose-600' : 'text-slate-800'}`}>
                    {st.attendance}%
                  </span>
                  <span className="text-[9px] text-rose-600 block font-bold">Need {st.classesNeededFor75} classes</span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 block font-semibold">Internal Score</span>
                  <span className={`text-base font-black ${st.predictedInternal < 15 ? 'text-rose-600' : 'text-slate-800'}`}>
                    {st.predictedInternal}
                  </span>
                  <span className="text-[9px] text-slate-400 block">out of 30</span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <span className="text-[10px] text-slate-400 block font-semibold">Pending Assign.</span>
                  <span className={`text-base font-black ${st.pendingAssignments >= 2 ? 'text-amber-600' : 'text-slate-800'}`}>
                    {st.pendingAssignments}
                  </span>
                  <span className="text-[9px] text-slate-400 block">Submissions</span>
                </div>
              </div>

              {/* Risk Reasons Badges */}
              <div className="space-y-1.5 mb-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Identified Red Flags:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {st.reasons.map((r, i) => (
                    <span key={i} className="text-[11px] font-semibold bg-rose-50 text-rose-800 border border-rose-100 px-2 py-0.5 rounded-md">
                      • {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interventions Action Buttons */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
              <button
                onClick={() => handleTakeAction(st.name, 'Dean Warning Notice Sent')}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition flex items-center gap-1"
              >
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                Send Notice
              </button>
              <button
                onClick={() => handleTakeAction(st.name, 'Tutorial Remedial Slot Booked')}
                className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition flex items-center gap-1 shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Remedial Counseling
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
