import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  ExternalLink, 
  Calendar, 
  MessageSquare, 
  Download,
  Send,
  Sparkles,
  Paperclip
} from 'lucide-react';

export default function AssignmentCourseModule({ 
  assignments, 
  onUpdateAssignments,
  readOnly = false,
}) {
  const [assignmentList, setAssignmentList] = useState(assignments);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionModalOpen, setSubmissionModalOpen] = useState(false);
  const [uploadFileName, setUploadFileName] = useState('');
  const [submissionComments, setSubmissionComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pendingAssignments = assignmentList.filter(a => a.status === 'NOT SUBMITTED');
  const completedAssignments = assignmentList.filter(a => a.status !== 'NOT SUBMITTED');

  const handleOpenSubmission = (assignment) => {
    setSelectedAssignment(assignment);
    setUploadFileName(`Lina_Joe_${assignment.subjectCode}_Assignment_Solution.pdf`);
    setSubmissionModalOpen(true);
  };

  const handleConfirmSubmission = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const updated = assignmentList.map(item => {
        if (item.id === selectedAssignment.id) {
          return {
            ...item,
            status: 'SUBMITTED',
            submittedFile: uploadFileName,
            submittedTimestamp: new Date().toISOString(),
          };
        }
        return item;
      });
      setAssignmentList(updated);
      if (onUpdateAssignments) onUpdateAssignments(updated);
      setIsSubmitting(false);
      setSubmissionModalOpen(false);
    }, 1000);
  };

  if (assignmentList.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <BookOpen className="mx-auto h-8 w-8 text-indigo-500" />
        <h2 className="mt-3 text-lg font-bold text-slate-900">No assignments yet</h2>
        <p className="mt-1 text-sm text-slate-500">
          Assignment data has not been added to this student profile.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Smart Deadline Reminder Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-red-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-full bg-white/5 skew-x-12 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-200 text-xs font-bold border border-rose-400/30">
              <Clock className="w-3.5 h-3.5 animate-pulse" />
              ⏰ Smart Deadline Reminder
            </div>

            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Software Engineering Assignment
            </h2>
            <p className="text-xs text-rose-200/90 max-w-lg">
              Software Requirement Specification (SRS) & Agile Sprint Plan with IEEE 830 use-case diagrams.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
              <div>
                <span className="text-rose-300 block text-[10px] uppercase font-bold">Due Deadline</span>
                <span className="font-extrabold text-white text-sm">Tomorrow, 11:59 PM</span>
              </div>
              <div className="h-6 w-px bg-rose-700/60 hidden sm:block"></div>
              <div>
                <span className="text-rose-300 block text-[10px] uppercase font-bold">Submission Status</span>
                <span className="inline-block px-2.5 py-0.5 rounded-full font-black text-[11px] bg-rose-500/30 text-rose-200 border border-rose-400/40">
                  NOT SUBMITTED
                </span>
              </div>
              <div className="h-6 w-px bg-rose-700/60 hidden sm:block"></div>
              <div>
                <span className="text-rose-300 block text-[10px] uppercase font-bold">Faculty Evaluator</span>
                <span className="font-semibold text-white">Prof. Sneha Verma</span>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:items-end gap-2">
            <span className="text-xs bg-rose-950/60 px-3 py-1 rounded-lg border border-rose-700/50 text-rose-300 font-bold">
              ⚠ You have {pendingAssignments.length} assignments due this week.
            </span>
            {!readOnly && <button
              onClick={() => handleOpenSubmission(assignmentList[0])}
              className="px-5 py-3 rounded-xl bg-white text-rose-900 font-black text-xs hover:bg-rose-50 transition shadow-md flex items-center gap-2"
            >
              <Upload className="w-4 h-4 text-rose-600" />
              Submit SRS Assignment Now
            </button>}
          </div>
        </div>
      </div>

      {/* Google Classroom Style Grid of Assignments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Assignments Stream */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Active Course Work & Assignments
            </h3>
            <span className="text-xs text-slate-500">
              Showing {assignmentList.length} assignments
            </span>
          </div>

          <div className="space-y-4">
            {assignmentList.map((assignment) => {
              const isPending = assignment.status === 'NOT SUBMITTED';
              const isGraded = assignment.status === 'GRADED';
              const isSubmitted = assignment.status === 'SUBMITTED';

              return (
                <div 
                  key={assignment.id}
                  className={`bg-white rounded-2xl border p-5 shadow-xs transition hover:shadow-md ${
                    isPending ? 'border-rose-200 ring-1 ring-rose-50' : 'border-slate-200/80'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                          {assignment.subjectCode}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {assignment.subjectName}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base mt-1">
                        {assignment.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {assignment.description}
                      </p>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      {isPending && (
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-rose-50 text-rose-700 border border-rose-200">
                          Due: {assignment.dueDate}
                        </span>
                      )}
                      {isSubmitted && (
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-blue-50 text-blue-700 border border-blue-200">
                          Submitted (Awaiting Grading)
                        </span>
                      )}
                      {isGraded && (
                        <div className="inline-block px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-right">
                          <span className="text-[10px] uppercase font-bold text-emerald-600 block">Graded</span>
                          <span className="text-sm font-black">{assignment.marks} / {assignment.maxMarks}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Faculty Attachment Download */}
                  {assignment.attachmentUrl && (
                    <div className="mt-4 flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 text-xs">
                      <Paperclip className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span className="text-slate-600">Course Reference Material:</span>
                      <a href="#download" onClick={(e) => e.preventDefault()} className="font-bold text-indigo-600 hover:underline flex items-center gap-1">
                        {assignment.attachmentUrl}
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  {/* Graded Feedback Box */}
                  {isGraded && assignment.feedback && (
                    <div className="mt-4 bg-emerald-50/70 border border-emerald-100 rounded-xl p-3 text-xs text-emerald-950 flex items-start gap-2.5">
                      <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-emerald-900 block">Faculty Evaluation Feedback ({assignment.faculty}):</span>
                        <p className="mt-0.5 text-emerald-800 leading-relaxed italic">"{assignment.feedback}"</p>
                      </div>
                    </div>
                  )}

                  {/* Submission Action Bar */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      Instructor: <strong className="text-slate-700">{assignment.faculty}</strong>
                    </span>

                    {isPending && readOnly ? (
                      <span className="text-slate-500 font-medium">Not submitted</span>
                    ) : isPending ? (
                      <button
                        onClick={() => handleOpenSubmission(assignment)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition flex items-center gap-1.5 shadow-xs"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Turn In Submission
                      </button>
                    ) : (
                      <span className="text-slate-500 font-medium flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        {assignment.submittedFile || 'Submission Recorded'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Course Materials & Study Repository */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-indigo-600" />
              Course Study Materials & Notes
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Direct access to lecture notes, question banks, and syllabus copies.
            </p>

            <div className="space-y-2 text-xs">
              {[
                { title: "CS601: Dynamic Programming Problem Set & Solutions", size: "3.4 MB", ext: "PDF" },
                { title: "CS602: SQL Query Execution Plan & Indexing Slides", size: "5.1 MB", ext: "PPTX" },
                { title: "CS603: Subnetting & CIDR Cheat Sheet v2", size: "1.2 MB", ext: "PDF" },
                { title: "CS604: Agile Scrum & Kanban Framework Guide", size: "2.8 MB", ext: "PDF" },
                { title: "CS605: Ethereum Smart Contract Development Tutorial", size: "4.2 MB", ext: "PDF" },
              ].map((mat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 hover:bg-indigo-50/50 transition flex items-center justify-between group">
                  <div className="pr-2">
                    <p className="font-semibold text-slate-800 line-clamp-1 group-hover:text-indigo-700">{mat.title}</p>
                    <span className="text-[10px] text-slate-400">{mat.ext} • {mat.size}</span>
                  </div>
                  <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Classroom Guidelines */}
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-5 border border-indigo-100 text-xs text-indigo-950 space-y-2">
            <div className="flex items-center gap-2 font-bold text-indigo-900">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              How your course marks are counted
            </div>
            <p className="text-indigo-800 leading-relaxed text-[11px]">
              Assignments can add up to 10 marks. Late work may lose 20% for each day after the deadline, based on the sample course rule.
            </p>
          </div>
        </div>

      </div>

      {/* Submission Modal */}
      {!readOnly && submissionModalOpen && selectedAssignment && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                  {selectedAssignment.subjectCode}
                </span>
                <h3 className="font-bold text-slate-900 text-base mt-1">
                  Turn in: {selectedAssignment.title}
                </h3>
              </div>
              <button 
                onClick={() => setSubmissionModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmSubmission} className="mt-4 space-y-4 text-xs">
              <div className="border-2 border-dashed border-indigo-200 rounded-2xl p-6 bg-indigo-50/30 text-center">
                <Upload className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                <span className="font-bold text-slate-800 block text-sm">
                  {uploadFileName}
                </span>
                <span className="text-[11px] text-slate-400 block mt-1">
                  Ready for upload • PDF / ZIP format (Max 25 MB)
                </span>
                <button 
                  type="button" 
                  onClick={() => setUploadFileName(`Lina_Joe_${selectedAssignment.subjectCode}_v2_final.pdf`)}
                  className="mt-3 text-xs font-bold text-indigo-600 hover:underline"
                >
                  Change File
                </button>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Private Comments to Instructor ({selectedAssignment.faculty})
                </label>
                <textarea 
                  rows="3"
                  value={submissionComments}
                  onChange={(e) => setSubmissionComments(e.target.value)}
                  placeholder="Optional notes regarding your implementation or answers..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSubmissionModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Confirm & Turn In
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
