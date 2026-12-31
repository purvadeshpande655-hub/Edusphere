import React, { useState } from 'react';
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Save, 
  CheckCheck, 
  Filter, 
  Search,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { CLASS_ROSTER } from '../../data/mockData';

export default function FacultyAttendanceManager() {
  const [semester, setSemester] = useState('6');
  const [section, setSection] = useState('A');
  const [subject, setSubject] = useState('CS601');
  const [date, setDate] = useState('2026-10-25');
  const [students, setStudents] = useState(CLASS_ROSTER);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleToggleStatus = (id, newStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  const handleMarkAll = (status) => {
    setStudents(prev => prev.map(s => ({ ...s, status })));
  };

  const handleSaveAttendance = () => {
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 2500);
  };

  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.filter(s => s.status === 'absent').length;
  const attendanceRate = Math.round((presentCount / students.length) * 100);

  return (
    <div className="space-y-6">
      
      {/* Header and Filter Selector */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900">
                Autonomous Course Attendance Register
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                Daily OBE Session Log
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Select Semester → Section → Subject → Date → Student List and mark real-time attendance.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleMarkAll('present')}
              className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition border border-emerald-200 flex items-center gap-1.5"
            >
              <CheckCheck className="w-4 h-4 text-emerald-600" />
              Mark All Present
            </button>
            <button
              onClick={() => handleMarkAll('absent')}
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold transition border border-rose-200 flex items-center gap-1.5"
            >
              <XCircle className="w-4 h-4 text-rose-600" />
              Clear
            </button>
          </div>
        </div>

        {/* 4-Step Selector Filter Ribbon */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">1. Semester</label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            >
              <option value="6">Semester 6 (Current)</option>
              <option value="4">Semester 4</option>
              <option value="8">Semester 8</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">2. Section / Division</label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            >
              <option value="A">Section A (CSE)</option>
              <option value="B">Section B (CSE)</option>
              <option value="C">Section C (AI/ML)</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">3. Subject Course</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            >
              <option value="CS601">CS601 - Data Structures & Algorithms</option>
              <option value="CS602">CS602 - Database Management Systems</option>
              <option value="CS603">CS603 - Computer Networks</option>
              <option value="CS604">CS604 - Software Engineering</option>
              <option value="CS605">CS605 - Blockchain & Distributed Ledger</option>
            </select>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">4. Session Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
          </div>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-slate-400 font-semibold block">Total Students</span>
            <span className="text-xl font-black text-slate-900">{students.length}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-emerald-700 font-semibold block">Present Count</span>
            <span className="text-xl font-black text-emerald-700">{presentCount}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-rose-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-rose-600 font-semibold block">Absent Count</span>
            <span className="text-xl font-black text-rose-600">{absentCount}</span>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-100 text-rose-600">
            <XCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-indigo-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-indigo-700 font-semibold block">Class Turnout %</span>
            <span className="text-xl font-black text-indigo-700">{attendanceRate}%</span>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-100 text-indigo-600">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Student List Table & Fast Marking Actions */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Roll List: Semester {semester}-{section} ({students.length} Candidates)
            </h3>
            <p className="text-xs text-slate-500">
              Click Present or Absent to mark each student. Changes recalculate individual percentages in real-time.
            </p>
          </div>

          <button
            onClick={handleSaveAttendance}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs transition flex items-center gap-2 shadow-xs shrink-0"
          >
            <Save className="w-4 h-4" />
            {savedSuccess ? 'Saved Successfully! ✓' : 'Save Attendance Session'}
          </button>
        </div>

        {savedSuccess && (
          <div className="bg-emerald-50 border-b border-emerald-200 p-3 text-xs text-emerald-800 font-bold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Attendance record successfully committed to institutional database and student dashboards!
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">USN / Roll No</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Cumulative Att. %</th>
                <th className="py-3 px-4">Risk Status</th>
                <th className="py-3 px-4 text-right">Attendance Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {students.map((student) => {
                const isBelow = student.attPct < 75.0;
                return (
                  <tr key={student.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">{student.roll}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900">{student.name}</td>
                    <td className="py-3.5 px-4">
                      <span className={`font-black ${isBelow ? 'text-rose-600' : 'text-emerald-700'}`}>
                        {student.attPct}%
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {isBelow ? (
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200">
                          ⚠ At Risk (&lt;75%)
                        </span>
                      ) : (
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          ✓ Normal
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 gap-1">
                        <button
                          onClick={() => handleToggleStatus(student.id, 'present')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                            student.status === 'present'
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => handleToggleStatus(student.id, 'absent')}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                            student.status === 'absent'
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
