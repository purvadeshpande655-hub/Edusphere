import React from 'react';
import { 
  Award, 
  TrendingUp, 
  BookOpen, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  Calculator,
  BrainCircuit,
  FileCheck2
} from 'lucide-react';

export default function AcademicDashboard({ 
  student, 
  subjects, 
  assignments = [],
  onNavigateTab 
}) {
  const pendingAssignmentCount = assignments.filter(
    (assignment) => assignment.status === 'NOT SUBMITTED'
  ).length;
  const attendanceMinimum = student.requiredAttendancePct ?? 75;
  const attendanceIsLow = student.overallAttendance < attendanceMinimum;
  const classesNeededForAttendance = attendanceIsLow
    ? Math.max(0, Math.ceil(
      (attendanceMinimum / 100 * student.totalClassesHeld - student.classesAttended)
      / (1 - attendanceMinimum / 100)
    ))
    : 0;
  const classesCanMiss = !attendanceIsLow && attendanceMinimum < 100
    ? Math.max(0, Math.floor(
      student.classesAttended / (attendanceMinimum / 100) - student.totalClassesHeld
    ))
    : 0;

  return (
    <div className="space-y-6">
      
      {/* Welcome & High-Level Metrics Banner */}
      <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-indigo-700 via-indigo-700 to-violet-700 text-white p-6 sm:p-8 shadow-xl shadow-indigo-200/60">
        {/* Decorative background glow */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute left-1/3 -top-10 w-48 h-48 bg-fuchsia-400/20 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute right-20 top-8 h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_24px_8px_rgba(253,224,71,0.25)]"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-indigo-100 mb-3 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              YOUR SEMESTER AT A GLANCE
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {student.name} 👋
            </h1>
            <p className="text-indigo-200/90 text-sm mt-1 max-w-xl">
              USN: <span className="text-white font-mono font-bold">{student.rollNumber}</span> • {student.department} • Semester {student.semester}-{student.section}
            </p>
          </div>

          {/* Quick Metrics Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center shadow-sm">
              <span className="text-[11px] font-medium text-indigo-200 block uppercase tracking-wider">Semester average (SGPA)</span>
              <span className="text-2xl font-black text-white">{student.currentSGPA}</span>
              <span className="text-[10px] text-emerald-200 block font-medium">Current semester</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center shadow-sm">
              <span className="text-[11px] font-medium text-indigo-200 block uppercase tracking-wider">Overall average (CGPA)</span>
              <span className="text-2xl font-black text-white">{student.cgpa}</span>
              <span className="text-[10px] text-indigo-200 block">Through semester {student.semester}</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center shadow-sm">
              <span className="text-[11px] font-medium text-indigo-200 block uppercase tracking-wider">Attendance</span>
              <span className={`text-2xl font-black ${student.overallAttendance >= 75 ? 'text-emerald-300' : 'text-amber-300'}`}>
                {student.overallAttendance}%
              </span>
              <span className="text-[10px] text-indigo-200 block">{student.classesAttended}/{student.totalClassesHeld} Classes</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center shadow-sm">
              <span className="text-[11px] font-medium text-indigo-200 block uppercase tracking-wider">Class Rank</span>
              <span className="text-2xl font-black text-amber-300">#{student.classRank}</span>
              <span className="text-[10px] text-indigo-200 block">sample rank · {student.totalStudentsInClass} students</span>
            </div>
          </div>
        </div>

        {/* Action Shortcuts Bar */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
          <button 
            onClick={() => onNavigateTab('attendance')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white text-indigo-900 text-xs font-bold hover:bg-indigo-50 transition shadow-sm"
          >
            <Calculator className="w-3.5 h-3.5 text-indigo-600" />
            Plan my attendance
          </button>

          <button 
            onClick={() => onNavigateTab('ai-analytics')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold backdrop-blur-md transition border border-white/15"
          >
            <BrainCircuit className="w-3.5 h-3.5 text-indigo-300" />
            Progress & score estimate
          </button>

          <button 
            onClick={() => onNavigateTab('assignments')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold backdrop-blur-md transition border border-white/15"
          >
            <Clock className="w-3.5 h-3.5 text-indigo-300" />
            {pendingAssignmentCount} Pending Tasks
          </button>
        </div>
      </div>

      {/* Personalized attendance status, shown for every student */}
      <div className={`bg-gradient-to-r rounded-r-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 ${
        attendanceIsLow
          ? 'from-amber-50 to-orange-50 border-amber-500'
          : 'from-emerald-50 to-teal-50 border-emerald-500'
      }`}>
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-xl shrink-0 ${
              attendanceIsLow ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
            }`}>
              {attendanceIsLow
                ? <AlertTriangle className="w-5 h-5" />
                : <CheckCircle2 className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                  attendanceIsLow
                    ? 'text-amber-800 bg-amber-200/60'
                    : 'text-emerald-800 bg-emerald-200/60'
                }`}>
                  {attendanceIsLow ? 'Below required attendance' : 'Attendance on track'}
                </span>
                <span className={`text-xs font-semibold ${
                  attendanceIsLow ? 'text-amber-700' : 'text-emerald-700'
                }`}>
                  Required: {attendanceMinimum}% · Current: {student.overallAttendance}%
                </span>
              </div>
              <p className={`text-xs mt-1 leading-relaxed ${
                attendanceIsLow ? 'text-amber-900' : 'text-emerald-900'
              }`}>
                You have attended <span className="font-bold">{student.classesAttended}</span> out of <span className="font-bold">{student.totalClassesHeld}</span> classes.{' '}
                {attendanceIsLow
                  ? <>Attend the next <span className="font-black underline decoration-2">{classesNeededForAttendance} classes</span> to reach the {attendanceMinimum}% minimum.</>
                  : <>You could miss up to <span className="font-black">{classesCanMiss} more {classesCanMiss === 1 ? 'class' : 'classes'}</span> and stay at or above the minimum.</>}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('attendance')}
            className={`shrink-0 px-4 py-2 text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5 ${
              attendanceIsLow
                ? 'bg-amber-600 hover:bg-amber-700'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            View attendance details
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      {/* Grid: Course-Wise Academic Cards & Detailed Marks Matrix */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Course Performance & Internal Marks Card
            </h2>
            <p className="text-xs text-slate-500">Autonomous Evaluation Breakdown: Internal Assessment, Unit Tests, Assignments, Practicals & End-Sem</p>
          </div>
          <button 
            onClick={() => onNavigateTab('ai-analytics')}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            View CO-Attainment Diagnostics
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 ${subjects.length === 4 ? 'xl:grid-cols-2' : 'lg:grid-cols-3'} gap-4`}>
          {subjects.map((sub) => (
            <div 
              key={sub.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-[0_8px_30px_-24px_rgba(15,23,42,0.35)] hover:-translate-y-0.5 hover:shadow-lg transition duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Subject Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                      {sub.code}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mt-1 line-clamp-1">
                      {sub.name}
                    </h3>
                    <p className="text-[11px] text-slate-500">Faculty: {sub.faculty}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2.5 py-1 rounded-lg text-xs font-extrabold shadow-2xs ${
                      sub.grade.startsWith('A') 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      {sub.grade} Grade
                    </span>
                    <span className="block text-[11px] font-semibold text-slate-500 mt-1">
                      {sub.percentage}%
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-4">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      sub.percentage >= 85 ? 'bg-emerald-500' : sub.percentage >= 75 ? 'bg-indigo-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${sub.percentage}%` }}
                  ></div>
                </div>

                {/* Assessment Components Breakdown */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50/70 p-3 rounded-xl border border-slate-100 mb-3">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Internal marks</span>
                    <p className="font-bold text-slate-800">{sub.internalMarks} <span className="text-slate-400 text-[10px]">/ 30</span></p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Unit Tests (20)</span>
                    <p className="font-bold text-slate-800">{sub.unitTestMarks} <span className="text-slate-400 text-[10px]">/ 20</span></p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Assignments (10)</span>
                    <p className="font-bold text-slate-800">{sub.assignmentMarks} <span className="text-slate-400 text-[10px]">/ 10</span></p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Practical / lab</span>
                    <p className="font-bold text-slate-800">{sub.practicalMarks} <span className="text-slate-400 text-[10px]">/ 25</span></p>
                  </div>
                </div>
              </div>

              {/* Card Footer: Attendance & Diagnostics alert */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${sub.attendance >= 75 ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                  <span className="text-slate-600 font-medium">Att: <strong className={sub.attendance < 75 ? 'text-rose-600' : 'text-slate-800'}>{sub.attendance}%</strong></span>
                </div>
                {sub.weakReason ? (
                  <span className="text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Needs attention
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    On Track
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comprehensive Academic Marks Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Your semester grades</h3>
            <p className="text-xs text-slate-500">Sample grades · Not an official transcript</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-100">
              Semester average: {student.currentSGPA}
            </span>
            <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-100">
              Credits: 21 / 21
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200/60">
              <tr>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-3">Faculty</th>
                <th className="py-3 px-3">Credits</th>
                <th className="py-3 px-3">Internal marks (30)</th>
                <th className="py-3 px-3">Unit Test (20)</th>
                <th className="py-3 px-3">Assignments (10)</th>
                <th className="py-3 px-3">End Sem (70)</th>
                <th className="py-3 px-3">Overall %</th>
                <th className="py-3 px-3">Grade</th>
                <th className="py-3 px-4">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {subjects.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/60 transition">
                  <td className="py-3.5 px-4 font-semibold text-slate-900">
                    <span className="text-[10px] text-slate-400 block font-mono">{s.code}</span>
                    {s.name}
                  </td>
                  <td className="py-3.5 px-3">{s.faculty || 'Not assigned'}</td>
                  <td className="py-3.5 px-3 font-medium">{s.credits}</td>
                  <td className="py-3.5 px-3 font-semibold text-slate-900">{s.internalMarks}/30</td>
                  <td className="py-3.5 px-3">{s.unitTestMarks}/20</td>
                  <td className="py-3.5 px-3">{s.assignmentMarks}/10</td>
                  <td className="py-3.5 px-3 font-semibold">{s.endSemMarks}/70</td>
                  <td className="py-3.5 px-3 font-bold text-slate-900">{s.percentage}%</td>
                  <td className="py-3.5 px-3">
                    <span className={`px-2 py-0.5 rounded font-bold text-xs ${
                      s.grade.startsWith('A') ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {s.grade}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`font-semibold ${s.attendance >= 75 ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {s.attendance}%
                    </span>
                    <span className="text-[10px] text-slate-400 block">({s.attended}/{s.total})</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
