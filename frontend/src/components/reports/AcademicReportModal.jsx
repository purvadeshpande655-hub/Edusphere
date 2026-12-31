import React, { useEffect } from 'react';
import { 
  FileText, 
  Printer
} from 'lucide-react';

export default function AcademicReportModal({ 
  student, 
  subjects, 
  isOpen, 
  onClose 
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="academic-report-title"
        className="bg-white rounded-2xl max-h-[calc(100vh-2rem)] overflow-y-auto max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-auto animate-in fade-in zoom-in-95 duration-150"
        onClick={(event) => event.stopPropagation()}
      >
        
        {/* Modal Controls */}
        <div className="sticky top-0 z-10 flex items-center justify-between pb-4 border-b border-slate-200 bg-white print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <span id="academic-report-title" className="font-bold text-slate-800 text-sm">Sample Academic Report</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              aria-label="Back to student portal"
              className="px-3.5 py-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl text-xs font-bold"
            >
              Back to portal
            </button>
          </div>
        </div>

        {/* Official Printable Academic Grade Sheet */}
        <div className="mt-4 p-6 border-2 border-slate-300 rounded-xl space-y-6 bg-white text-slate-900 text-xs">
          
          {/* Institution Header */}
          <div className="text-center border-b-2 border-slate-900 pb-4">
            <img
              src="/cummins-college-logo.jpg"
              alt="Cummins College of Engineering for Women, Nagpur logo"
              className="w-full max-w-xl mx-auto mb-3"
            />
            <h1 className="text-lg font-black uppercase tracking-wider text-slate-900">
              Cummins College of Engineering for Women, Nagpur
            </h1>
            <p className="text-[11px] font-semibold text-slate-600">
              Autonomous institute · Affiliated to Rashtrasant Tukadoji Maharaj Nagpur University
            </p>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
              Sample academic report · Not an official college transcript
            </p>
          </div>

          {/* Student Profile Block */}
          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs">
            <div>
              <p><strong className="text-slate-600">Student Name:</strong> {student.name}</p>
              <p><strong className="text-slate-600">University Seat No (USN):</strong> <span className="font-mono font-bold">{student.rollNumber}</span></p>
              <p><strong className="text-slate-600">Program:</strong> Bachelor of Engineering (B.E.)</p>
            </div>
            <div>
              <p><strong className="text-slate-600">Department:</strong> {student.department}</p>
              <p><strong className="text-slate-600">Semester & Section:</strong> Semester {student.semester} - Section {student.section}</p>
              <p><strong className="text-slate-600">Academic Session:</strong> {student.academicYear}</p>
            </div>
          </div>

          {/* Marks & Outcomes Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border border-slate-300 text-xs">
              <thead className="bg-slate-100 border-b border-slate-300 font-bold uppercase text-slate-700">
                <tr>
                  <th className="p-2 border-r border-slate-300">Course Code</th>
                  <th className="p-2 border-r border-slate-300">Course Title</th>
                  <th className="p-2 border-r border-slate-300 text-center">Credits</th>
                  <th className="p-2 border-r border-slate-300 text-center">CIE (30)</th>
                  <th className="p-2 border-r border-slate-300 text-center">SEE (70)</th>
                  <th className="p-2 border-r border-slate-300 text-center">Total (100)</th>
                  <th className="p-2 border-r border-slate-300 text-center">Grade</th>
                  <th className="p-2 text-center">Attainment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {subjects.map((s) => (
                  <tr key={s.id}>
                    <td className="p-2 font-mono font-semibold border-r border-slate-200">{s.code}</td>
                    <td className="p-2 border-r border-slate-200 font-medium">{s.name}</td>
                    <td className="p-2 text-center border-r border-slate-200">{s.credits}</td>
                    <td className="p-2 text-center border-r border-slate-200 font-semibold">{s.internalMarks}</td>
                    <td className="p-2 text-center border-r border-slate-200">{s.endSemMarks}</td>
                    <td className="p-2 text-center border-r border-slate-200 font-bold">{s.internalMarks + s.endSemMarks}</td>
                    <td className="p-2 text-center border-r border-slate-200 font-bold">{s.grade}</td>
                    <td className="p-2 text-center font-semibold text-emerald-700">Achieved</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary KPIs */}
          <div className="grid grid-cols-3 gap-3 p-3 bg-slate-100/70 rounded-lg border border-slate-200 text-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Semester SGPA</span>
              <span className="text-xl font-black text-slate-900">{student.currentSGPA}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Cumulative CGPA</span>
              <span className="text-xl font-black text-slate-900">{student.cgpa}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Attendance Compliance</span>
              <span className="text-xl font-black text-slate-900">{student.overallAttendance}% (Eligible)</span>
            </div>
          </div>

          {/* Institutional Signatures */}
          <div className="pt-8 grid grid-cols-3 gap-6 text-center text-xs">
            <div>
              <div className="h-10 border-b border-dashed border-slate-400"></div>
              <span className="font-bold text-slate-700 block mt-1">Faculty Advisor</span>
              <span className="text-[10px] text-slate-400">Dept. of Computer Science</span>
            </div>
            <div>
              <div className="h-10 border-b border-dashed border-slate-400"></div>
              <span className="font-bold text-slate-700 block mt-1">Head of Department</span>
              <span className="text-[10px] text-slate-400">Academic Affairs</span>
            </div>
            <div>
              <div className="h-10 border-b border-dashed border-slate-400"></div>
              <span className="font-bold text-slate-700 block mt-1">Controller of Examinations</span>
              <span className="text-[10px] text-slate-400">Autonomous Institute Seal</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
