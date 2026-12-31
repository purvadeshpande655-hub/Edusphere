import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Download, 
  CheckCircle2, 
  Table, 
  Building2 
} from 'lucide-react';

export default function AccreditationExportModal({ isOpen, onClose }) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 animate-in fade-in zoom-in-95 duration-150">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
              <FileSpreadsheet className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                NBA / NAAC Self-Assessment Report (SAR) Data Export
              </h3>
              <p className="text-xs text-slate-500">Autonomous Criterion 3: Course & Program Outcome Attainment Matrices</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg text-lg font-bold"
          >
            ✕
          </button>
        </div>

        {/* Excel Spreadsheet Preview */}
        <div className="mt-5 space-y-4 text-xs">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <span className="font-semibold text-slate-700">Workbook: EDUSPHERE_OBE_Attainment_Batch_2022_2026.xlsx</span>
            <span className="text-[11px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
              Format: OpenPyXL / Pandas
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-300 rounded-xl">
            <table className="w-full text-center text-xs">
              <thead className="bg-emerald-800 text-white font-bold uppercase">
                <tr>
                  <th className="p-2.5 text-left">Course Code</th>
                  <th className="p-2.5">CO1</th>
                  <th className="p-2.5">CO2</th>
                  <th className="p-2.5">CO3</th>
                  <th className="p-2.5">CO4</th>
                  <th className="p-2.5">Avg CO</th>
                  <th className="p-2.5">Target Met?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 text-left font-mono font-bold">CS601 (DSA)</td>
                  <td className="p-2.5">90%</td>
                  <td className="p-2.5">84%</td>
                  <td className="p-2.5">88%</td>
                  <td className="p-2.5">82%</td>
                  <td className="p-2.5 font-bold">86.0%</td>
                  <td className="p-2.5 font-bold text-emerald-700">YES (≥60%)</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 text-left font-mono font-bold">CS602 (DBMS)</td>
                  <td className="p-2.5">94%</td>
                  <td className="p-2.5">92%</td>
                  <td className="p-2.5">89%</td>
                  <td className="p-2.5">90%</td>
                  <td className="p-2.5 font-bold">91.2%</td>
                  <td className="p-2.5 font-bold text-emerald-700">YES (≥60%)</td>
                </tr>
                <tr className="hover:bg-rose-50/50">
                  <td className="p-2.5 text-left font-mono font-bold">CS603 (Networks)</td>
                  <td className="p-2.5">82%</td>
                  <td className="p-2.5">76%</td>
                  <td className="p-2.5 text-rose-600 font-black">55% ⚠</td>
                  <td className="p-2.5">88%</td>
                  <td className="p-2.5 font-bold text-amber-700">75.2%</td>
                  <td className="p-2.5 font-bold text-amber-700">REMEDIAL (CO3)</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-2.5 text-left font-mono font-bold">CS604 (Software Engg)</td>
                  <td className="p-2.5">85%</td>
                  <td className="p-2.5">80%</td>
                  <td className="p-2.5">76%</td>
                  <td className="p-2.5">82%</td>
                  <td className="p-2.5 font-bold">80.7%</td>
                  <td className="p-2.5 font-bold text-emerald-700">YES (≥60%)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {downloadSuccess ? (
            <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl font-bold flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              Spreadsheet file downloaded to local machine!
            </div>
          ) : (
            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold text-xs"
              >
                Close Preview
              </button>
              <button
                onClick={handleDownload}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Export OpenPyXL Workbook (.xlsx)
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
