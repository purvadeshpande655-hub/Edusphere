import React, { useState } from 'react';
import { 
  BookOpen, 
  PlusCircle, 
  CheckCircle2, 
  Clock, 
  Upload, 
  FileText, 
  MessageSquare,
  Sparkles
} from 'lucide-react';

export default function FacultyAssignments({ assignments }) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createdList, setCreatedList] = useState(assignments);
  const [newTitle, setNewTitle] = useState('');
  const [newCourse, setNewCourse] = useState('CS601');
  const [newMaxMarks, setNewMaxMarks] = useState(10);
  const [newDueDate, setNewDueDate] = useState('2026-11-05T23:59');

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    const created = {
      id: Date.now(),
      subjectCode: newCourse,
      subjectName: newCourse === 'CS601' ? 'Data Structures & Algorithms' : 'Computer Networks',
      title: newTitle || 'Binary Search Tree & AVL Balancing Assessment',
      description: 'Implement self-balancing AVL trees with rotations benchmark.',
      faculty: 'Prof. Rajesh Sharma',
      dueDate: 'Nov 05, 11:59 PM',
      dueTimestamp: newDueDate,
      maxMarks: Number(newMaxMarks),
      status: 'NOT SUBMITTED',
      urgency: 'medium',
      attachmentUrl: 'AVL_Assignment_Spec.pdf'
    };
    setCreatedList([created, ...createdList]);
    setShowCreateModal(false);
    setNewTitle('');
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-xl font-black text-slate-900">
            Course Assignments & Student Submissions Review
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Create continuous evaluation assignments, upload problem sheets, and grade student submissions.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition flex items-center gap-2 shadow-xs shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          Create New Assignment
        </button>
      </div>

      <div className="space-y-4">
        {createdList.map((a) => (
          <div key={a.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                    {a.subjectCode}
                  </span>
                  <span className="text-xs text-slate-500">{a.subjectName}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base mt-1">{a.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{a.description}</p>
              </div>

              <div className="text-right shrink-0">
                <span className="text-xs font-semibold text-slate-500 block">Due Date: {a.dueDate}</span>
                <span className="text-xs font-black text-indigo-700 block mt-1">Max Marks: {a.maxMarks}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400">Class Submissions: <strong>64 / 68 Turn-ins</strong></span>
              <button 
                onClick={() => alert(`Opening submissions roster for "${a.title}".`)}
                className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
              >
                Evaluate Submissions
              </button>
            </div>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Create Course Assignment</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 text-lg font-bold">✕</button>
            </div>

            <form onSubmit={handleCreateAssignment} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Subject</label>
                <select 
                  value={newCourse} 
                  onChange={(e) => setNewCourse(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                >
                  <option value="CS601">CS601 - Data Structures & Algorithms</option>
                  <option value="CS603">CS603 - Computer Networks</option>
                  <option value="CS604">CS604 - Software Engineering</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Assignment Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Dynamic Programming & Memoization Lab" 
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Max Marks (CIE)</label>
                  <input 
                    type="number" 
                    value={newMaxMarks}
                    onChange={(e) => setNewMaxMarks(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Deadline Date</label>
                  <input 
                    type="datetime-local" 
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 text-slate-600 font-bold">Cancel</button>
                <button type="submit" className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl">Publish Assignment</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
