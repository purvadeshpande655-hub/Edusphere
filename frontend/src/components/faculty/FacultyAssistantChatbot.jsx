import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, UserRound, X } from 'lucide-react';

const QUICK_PROMPTS = [
  'Who is below 75% attendance?',
  'Which assignments need grading?',
  'Who has not submitted assignments?',
  'Summarize this class',
];

function answerFacultyQuestion(query, students) {
  const normalizedQuery = query.toLowerCase();
  const roster = students || [];
  const matchingStudent = roster.find((student) => {
    const nameParts = student.name.toLowerCase().split(' ');
    return normalizedQuery.includes(student.name.toLowerCase())
      || nameParts.some((part) => part.length > 2 && normalizedQuery.includes(part))
      || normalizedQuery.includes(student.rollNumber.toLowerCase());
  });

  if (matchingStudent) {
    const studentAssignments = matchingStudent.assignments || [];
    const pending = studentAssignments.filter((assignment) => assignment.status === 'NOT SUBMITTED');
    const toGrade = studentAssignments.filter((assignment) => assignment.status === 'SUBMITTED');
    if (normalizedQuery.includes('attendance') || normalizedQuery.includes('risk')) {
      return `${matchingStudent.name} has ${matchingStudent.overallAttendance}% attendance. The minimum required is ${matchingStudent.requiredAttendancePct ?? 75}%.`;
    }
    if (normalizedQuery.includes('grade') || normalizedQuery.includes('mark')) {
      return toGrade.length
        ? `${matchingStudent.name} has ${toGrade.length} submission(s) awaiting grading:\n${toGrade.map((assignment) => assignment.title).join('\n')}`
        : `${matchingStudent.name} has no submitted assignments awaiting grading.`;
    }
    if (normalizedQuery.includes('assignment') || normalizedQuery.includes('submit')) {
      return pending.length
        ? `${matchingStudent.name} has ${pending.length} assignment(s) not yet submitted:\n${pending.map((assignment) => assignment.title).join('\n')}`
        : `${matchingStudent.name} has no pending assignments.`;
    }
    return `${matchingStudent.name} (${matchingStudent.rollNumber}) has ${matchingStudent.overallAttendance}% attendance, SGPA ${matchingStudent.currentSGPA ?? 'not available'}, ${pending.length} pending assignment(s), and ${toGrade.length} submission(s) awaiting grading.`;
  }

  if (normalizedQuery.includes('attendance') || normalizedQuery.includes('risk')) {
    const atRisk = roster.filter(
      (student) => (student.overallAttendance ?? 0) < (student.requiredAttendancePct ?? 75)
    );
    return atRisk.length
      ? `Below the attendance threshold:\n${atRisk.map((student) => `${student.name} (${student.rollNumber}): ${student.overallAttendance}%`).join('\n')}`
      : 'No students in this class are currently below the attendance threshold.';
  }

  if (normalizedQuery.includes('grade') || normalizedQuery.includes('mark')) {
    const toGrade = roster.flatMap((student) => (student.assignments || [])
      .filter((assignment) => assignment.status === 'SUBMITTED')
      .map((assignment) => `${student.name}: ${assignment.title} (${assignment.subjectCode})`));
    return toGrade.length
      ? `Submitted work awaiting grading:\n${toGrade.join('\n')}`
      : 'There are no submitted assignments awaiting grading in this class.';
  }

  if (normalizedQuery.includes('assignment') || normalizedQuery.includes('submit')) {
    const pending = roster.flatMap((student) => (student.assignments || [])
      .filter((assignment) => assignment.status === 'NOT SUBMITTED')
      .map((assignment) => `${student.name}: ${assignment.title} (${assignment.subjectCode})`));
    return pending.length
      ? `Assignments not yet submitted:\n${pending.join('\n')}`
      : 'All assignments in this class have been submitted or graded.';
  }

  if (normalizedQuery.includes('summar') || normalizedQuery.includes('class') || normalizedQuery.includes('overview')) {
    const averageAttendance = roster.length
      ? (roster.reduce((sum, student) => sum + (student.overallAttendance ?? 0), 0) / roster.length).toFixed(1)
      : '0.0';
    const pending = roster.reduce((sum, student) => sum + (student.assignments || [])
      .filter((assignment) => assignment.status === 'NOT SUBMITTED').length, 0);
    const grading = roster.reduce((sum, student) => sum + (student.assignments || [])
      .filter((assignment) => assignment.status === 'SUBMITTED').length, 0);
    return `Class summary:\nStudents: ${roster.length}\nAverage attendance: ${averageAttendance}%\nPending submissions: ${pending}\nSubmitted work to grade: ${grading}`;
  }

  return 'I can help with attendance risks, pending submissions, grading queues, or a class summary. Try one of the suggested questions.';
}

export default function FacultyAssistantChatbot({ students, facultyName }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([
    {
      id: 0,
      sender: 'assistant',
      text: `Hello ${facultyName}. Ask me about attendance, submissions, grading, or the selected class.`,
    },
  ]);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen, messages]);

  const sendMessage = (message) => {
    const text = message.trim();
    if (!text) return;
    setMessages((previous) => [
      ...previous,
      { id: previous.length, sender: 'faculty', text },
      { id: previous.length + 1, sender: 'assistant', text: answerFacultyQuestion(text, students) },
    ]);
    setQuery('');
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open Faculty Chatbot"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 p-4 text-white shadow-2xl ring-4 ring-white/80 transition hover:scale-105 hover:shadow-indigo-500/50 active:scale-95"
        >
          <span className="relative">
            <Bot className="h-6 w-6 animate-pulse" />
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-indigo-700" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-xs font-black leading-tight">Faculty Assistant</span>
            <span className="block text-[10px] font-semibold text-indigo-200">Class insights</span>
          </span>
        </button>
      )}

      {isOpen && (
        <section className="fixed bottom-6 right-4 z-50 flex h-[580px] max-h-[85vh] w-[95vw] flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl sm:right-6 sm:w-[420px]">
          <header className="flex shrink-0 items-center justify-between border-b border-indigo-800/60 bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 p-4 text-white">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-indigo-400/40 bg-indigo-600/60">
                <Bot className="h-5 w-5 text-indigo-200" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold">Faculty Assistant</h2>
                <p className="text-[10px] font-medium text-indigo-200">Class attendance and submissions</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} aria-label="Close Faculty Chatbot" className="rounded-lg p-2 text-indigo-200 hover:bg-white/10 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-2 ${message.sender === 'faculty' ? 'justify-end' : 'justify-start'}`}>
                {message.sender === 'assistant' && <span className="mt-1 h-fit rounded-lg bg-indigo-100 p-2 text-indigo-700"><Bot className="h-4 w-4" /></span>}
                <p className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  message.sender === 'faculty'
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700'
                }`}>
                  {message.text}
                </p>
                {message.sender === 'faculty' && <span className="mt-1 h-fit rounded-lg bg-slate-200 p-2 text-slate-700"><UserRound className="h-4 w-4" /></span>}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="shrink-0 space-y-2 border-t border-slate-200 bg-white p-3">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {QUICK_PROMPTS.map((prompt) => (
                <button key={prompt} onClick={() => sendMessage(prompt)} className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[10px] font-semibold text-indigo-800 hover:bg-indigo-100">
                  {prompt}
                </button>
              ))}
            </div>
            <form onSubmit={(event) => { event.preventDefault(); sendMessage(query); }} className="flex gap-2">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Ask the faculty assistant"
                placeholder="Ask about your class..."
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2.5 text-xs outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              <button type="submit" disabled={!query.trim()} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50" aria-label="Send message">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </section>
      )}
    </>
  );
}
