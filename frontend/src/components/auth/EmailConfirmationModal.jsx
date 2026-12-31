import React, { useState } from 'react';
import { 
  Mail, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Copy, 
} from 'lucide-react';

export default function EmailConfirmationModal({ 
  student, 
  isOpen, 
  onProceed 
}) {
  const [copied, setCopied] = useState(false);
  const [verificationCode] = useState(() => `CMP-${Math.floor(100000 + Math.random() * 900000)}`);

  if (!isOpen || !student) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(verificationCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 animate-in fade-in zoom-in-95 duration-200 text-slate-800">
        
        {/* Email Client Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm text-slate-900">Sample Registration Preview</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Preview
                </span>
              </div>
              <p className="text-[11px] text-slate-500">Sample registration preview. No email was sent.</p>
            </div>
          </div>

          <div className="text-right text-[11px] text-slate-400 flex items-center gap-1 font-mono">
            Preview
          </div>
        </div>

        {/* Email Metadata Envelope */}
        <div className="mt-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400">To:</span>
            <span className="font-bold text-slate-900">{student.name} &lt;{student.email}&gt;</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">From:</span>
            <span className="font-semibold text-slate-700">Edusphere</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-200/60">
            <span className="text-slate-400">Subject:</span>
            <span className="font-bold text-indigo-700">Welcome to EDUSPHERE: Registration</span>
          </div>
        </div>

        {/* Registration preview */}
        <div className="mt-5 p-5 border border-slate-200 rounded-2xl space-y-4 text-xs leading-relaxed bg-white shadow-2xs">
          
          {/* College branding */}
          <div className="border-b border-slate-100 pb-3">
            <img
              src="/cummins-college-logo.jpg"
              alt="Cummins College of Engineering for Women, Nagpur logo"
              className="w-full rounded bg-white"
            />
            <p className="mt-2 text-[10px] text-slate-500">
              Cummins College of Engineering for Women, Nagpur · Autonomous institute
            </p>
          </div>

          <div>
            <p className="font-bold text-slate-900 text-sm">Dear {student.name},</p>
            <p className="text-slate-600 mt-1 leading-relaxed">
              This sample account has been added to EDUSPHERE records in this browser. It is not connected to the college's student information system.
            </p>
          </div>

          {/* Sample profile summary */}
          <div className="bg-gradient-to-br from-indigo-50/70 to-blue-50/50 p-4 rounded-xl border border-indigo-100 space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-900 block">
              Registered Credentials & Profile Summary:
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block">Candidate USN</span>
                <strong className="text-slate-900 font-mono">{student.rollNumber}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Registered Email</span>
                <strong className="text-slate-900">{student.email}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Department</span>
                <strong className="text-slate-800">{student.department || 'Computer Science & Engineering'}</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Semester & Section</span>
                <strong className="text-slate-800">Sem {student.semester || 6} - Division {student.section || 'A'}</strong>
              </div>
            </div>
          </div>

          {/* Verification Code Box */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-semibold text-slate-500 block">Sample Activation Code</span>
              <span className="text-base font-mono font-black text-indigo-700 tracking-wider">{verificationCode}</span>
            </div>
            <button
              onClick={handleCopyCode}
              type="button"
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-xs flex items-center gap-1.5 transition"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy Token'}
            </button>
          </div>

          <p className="text-[11px] text-slate-500 italic">
            You can now log in anytime to view your continuous internal assessment marks, 75% attendance risk prediction, "Can I Skip This Class?" calculator, and Google Classroom course materials.
          </p>

          <div className="pt-2 text-[10px] text-slate-400 border-t border-slate-100 flex items-center justify-between">
            <span>Registration preview</span>
            <span className="flex items-center gap-1 font-semibold text-emerald-600">
              <ShieldCheck className="w-3.5 h-3.5" />
              Sample Account
            </span>
          </div>

        </div>

        {/* Action Button to Enter Dashboard */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs text-slate-400 font-medium">
            This preview does not send an email.
          </span>

          <button
            onClick={onProceed}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-500/25 transition flex items-center justify-center gap-2"
          >
            <span>Proceed to My Academic Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
