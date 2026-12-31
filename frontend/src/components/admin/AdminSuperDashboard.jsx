import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  GraduationCap, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  ShieldCheck, 
  FileSpreadsheet, 
  FileText,
  Clock,
  Layers,
  ArrowUpRight
} from 'lucide-react';

export default function AdminSuperDashboard({ onOpenExport, onOpenReport }) {
  const [clearanceSearch, setClearanceSearch] = useState('');
  
  const clearanceList = [
    { usn: "21CS042", name: "Lina Joe", dept: "CSE", library: true, lab: true, accounts: true, hostel: true, status: "Cleared" },
    { usn: "21CS019", name: "Rohan Verma", dept: "CSE", library: false, lab: true, accounts: false, hostel: true, status: "Dues Pending" },
    { usn: "21CS054", name: "Ankit Kulkarni", dept: "CSE", library: true, lab: false, accounts: true, hostel: true, status: "Lab Dues" },
    { usn: "21CS001", name: "Aarav Sharma", dept: "CSE", library: true, lab: true, accounts: true, hostel: true, status: "Cleared" },
    { usn: "21CS002", name: "Aditi Rao", dept: "CSE", library: true, lab: true, accounts: true, hostel: true, status: "Cleared" },
  ];

  return (
    <div className="space-y-6">
      
      {/* Super Dashboard Header */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 text-xs font-bold border border-purple-400/30">
              <Building2 className="w-3.5 h-3.5 text-purple-300" />
              Autonomous Institution Governance
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              EDUSPHERE Super Admin Dashboard
            </h1>
            <p className="text-xs text-purple-200/90 max-w-xl leading-relaxed">
              Centralized institutional monitoring of academic progress, NBA/NAAC outcome attainments, faculty workflows, and student clearance registers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenExport}
              className="px-5 py-3 rounded-xl bg-white text-purple-950 font-black text-xs hover:bg-purple-50 transition shadow-md flex items-center gap-2 shrink-0"
            >
              <FileSpreadsheet className="w-4 h-4 text-purple-700" />
              Download NAAC / NBA SAR Report
            </button>
          </div>
        </div>
      </div>

      {/* Institutional KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-slate-400 font-semibold block">Total Enrolled Students</span>
          <span className="text-2xl font-black text-slate-900 mt-1 block">3,420</span>
          <span className="text-[10px] text-emerald-600 font-bold block mt-1">Across 8 Engineering Depts</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-slate-400 font-semibold block">Active Faculty Members</span>
          <span className="text-2xl font-black text-slate-900 mt-1 block">184</span>
          <span className="text-[10px] text-indigo-600 font-bold block mt-1">1:18 Faculty-Student Ratio</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-slate-400 font-semibold block">Institution Attendance Avg</span>
          <span className="text-2xl font-black text-emerald-600 mt-1 block">79.4%</span>
          <span className="text-[10px] text-slate-500 block mt-1">Compliance: 84% &gt; 75% Rule</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-slate-400 font-semibold block">OBE Attainment Index</span>
          <span className="text-2xl font-black text-indigo-600 mt-1 block">81.2%</span>
          <span className="text-[10px] text-purple-600 font-bold block mt-1">Tier-1 NBA Accreditation Ready</span>
        </div>
      </div>

      {/* Department Wise Outcome Performance */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Departmental Outcome & Compliance Matrices
            </h3>
            <p className="text-xs text-slate-500">Autonomous performance ranking across undergraduate programs</p>
          </div>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
            Academic Year 2025-2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {[
            { dept: "Computer Science & Engineering", att: "83.5%", coAtt: "84.2%", atRisk: "4 students", head: "Dr. S. K. Kulkarni" },
            { dept: "Information Science & Engineering", att: "80.2%", coAtt: "79.8%", atRisk: "6 students", head: "Dr. Preeti Hegde" },
            { dept: "Electronics & Communication", att: "76.4%", coAtt: "74.1%", atRisk: "11 students", head: "Dr. M. V. Joshi" },
          ].map((d, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between items-start">
                <span className="font-extrabold text-slate-900 text-sm block">{d.dept}</span>
              </div>
              <p className="text-[11px] text-slate-500">HOD: {d.head}</p>

              <div className="pt-2 border-t border-slate-200/60 grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-slate-400 block text-[10px]">Avg Attendance</span>
                  <span className="font-black text-slate-800">{d.att}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">CO Attainment</span>
                  <span className="font-black text-indigo-700">{d.coAtt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Administrative Clearance & No-Dues Workflow */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              End-Semester Administrative Clearance (No-Dues Register)
            </h3>
            <p className="text-xs text-slate-500">
              Cross-departmental verification required before Hall Ticket generation.
            </p>
          </div>
          <span className="text-xs font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-xl">
            Auto-Sync with ERP
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">USN</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-3">Dept</th>
                <th className="py-3 px-3">Central Library</th>
                <th className="py-3 px-3">Department Lab</th>
                <th className="py-3 px-3">Accounts / Fees</th>
                <th className="py-3 px-3">Hostel Office</th>
                <th className="py-3 px-4 text-right">Hall Ticket Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {clearanceList.map((c, i) => (
                <tr key={i} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">{c.usn}</td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{c.name}</td>
                  <td className="py-3 px-3">{c.dept}</td>
                  <td className="py-3 px-3">
                    {c.library ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-500" />}
                  </td>
                  <td className="py-3 px-3">
                    {c.lab ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-500" />}
                  </td>
                  <td className="py-3 px-3">
                    {c.accounts ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-500" />}
                  </td>
                  <td className="py-3 px-3">
                    {c.hostel ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-500" />}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                      c.status === 'Cleared' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-rose-100 text-rose-800'
                    }`}>
                      {c.status === 'Cleared' ? '✓ Eligible / Issued' : '⛔ On Hold'}
                    </span>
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
