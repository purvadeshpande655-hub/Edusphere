import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Sparkles, 
  Bot,
  Filter
} from 'lucide-react';

export default function FacultyCertificatesVerify({ certificates }) {
  const [certs, setCerts] = useState(certificates);
  const [actionMessage, setActionMessage] = useState(null);

  const handleVerify = (id, title) => {
    setCerts(prev => prev.map(c => c.id === id ? { ...c, status: 'Verified', verifiedBy: 'Prof. Rajesh Sharma' } : c));
    setActionMessage(`Certificate "${title}" verified and accredited!`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleReject = (id, title) => {
    setCerts(prev => prev.map(c => c.id === id ? { ...c, status: 'Rejected' } : c));
    setActionMessage(`Certificate "${title}" marked as needing revision.`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-indigo-600" />
              <h1 className="text-xl font-black text-slate-900">
                Department Certificate OCR Verification Queue
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Verify credentials extracted via automated OCR for student portfolio credits.
            </p>
          </div>

          <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl border border-indigo-200">
            {certs.filter(c => c.status === 'Pending').length} Pending Reviews
          </span>
        </div>
      </div>

      {actionMessage && (
        <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl text-xs font-bold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {actionMessage}
        </div>
      )}

      <div className="space-y-4">
        {certs.map((cert) => {
          const isPending = cert.status === 'Pending';
          return (
            <div key={cert.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {cert.category}
                    </span>
                    <span className="text-xs text-slate-500">Candidate: Lina Joe (21CS042)</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mt-1">{cert.title}</h3>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-xs font-black ${
                  cert.status === 'Verified' 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                    : cert.status === 'Rejected'
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}>
                  {cert.status}
                </span>
              </div>

              {/* OCR Extracted Data Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100 my-3 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Detected Name</span>
                  <strong className="text-slate-800">{cert.extractedName}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Organization</span>
                  <strong className="text-slate-800 line-clamp-1">{cert.extractedOrg}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Completion Date</span>
                  <strong className="text-slate-800">{cert.extractedDate}</strong>
                </div>
              </div>

              {/* Faculty Decision Buttons */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <a 
                  href={cert.fileUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="font-bold text-indigo-600 hover:underline flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Inspect Document Image
                </a>

                {isPending && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleReject(cert.id, cert.title)}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 font-bold hover:bg-rose-100 border border-rose-200"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleVerify(cert.id, cert.title)}
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-xs flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verify & Approve
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
