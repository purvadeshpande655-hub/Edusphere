import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Plus,
  SquareArrowOutUpRight,
  Save,
  Search,
  Users,
} from 'lucide-react';
import FacultyAssistantChatbot from './FacultyAssistantChatbot';
import AcademicDashboard from '../student/AcademicDashboard';
import SmartAttendanceTracker from '../student/SmartAttendanceTracker';
import AssignmentCourseModule from '../student/AssignmentCourseModule';
import CertificatePortfolio from '../student/CertificatePortfolio';
import AIPerformanceAnalysis from '../student/AIPerformanceAnalysis';
import LeaveApplications from '../student/LeaveApplications';
import CampusAIChatbot from '../student/CampusAIChatbot';
import AcademicReportModal from '../reports/AcademicReportModal';

const today = () => new Date().toISOString().slice(0, 10);
const nextWeek = () => {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  return date.toISOString().slice(0, 10);
};

const attendanceCountsAsPresent = (status) => status === 'present' || status === 'on_duty';
const assignmentKey = (assignment) => `${assignment.id}|${assignment.subjectCode}|${assignment.title}`;
const FEATURED_STUDENT_NAMES = new Set([
  'Sagarika Korde',
  'Mansi Wadhai',
  'Kaveri Funde',
  'Purva Deshpande',
  'Avanti Upsani',
]);

export default function FacultyWorkspace({
  students,
  faculty,
  onUpdateStudents,
  leaveApplications,
  leaveStorageError,
  onSubmitLeaveApplication,
}) {
  const [activeView, setActiveView] = useState('overview');
  const [selectedPortalStudentId, setSelectedPortalStudentId] = useState(null);
  const [studentPortalTab, setStudentPortalTab] = useState('dashboard');
  const [isStudentReportOpen, setIsStudentReportOpen] = useState(false);
  const facultyStudents = students.filter((student) => (
    student.subjects?.some((subject) => subject.code === faculty.subjectCode)
  ));
  const featuredStudent = facultyStudents.find((student) => FEATURED_STUDENT_NAMES.has(student.name));
  const initialFacultyStudent = featuredStudent || facultyStudents[0];
  const [semester, setSemester] = useState(String(initialFacultyStudent?.semester ?? 6));
  const [section, setSection] = useState(initialFacultyStudent?.section || 'A');
  const [subjectCodeSelection, setSubjectCodeSelection] = useState('');
  const [attendanceDate, setAttendanceDate] = useState(today);
  const [attendanceDraft, setAttendanceDraft] = useState({});
  const [search, setSearch] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    description: '',
    dueDate: nextWeek(),
    maxMarks: '10',
  });
  const [selectedAssignmentId, setSelectedAssignmentId] = useState('');
  const [gradeDraft, setGradeDraft] = useState({});
  const [feedbackDraft, setFeedbackDraft] = useState({});

  const semesters = [...new Set(facultyStudents.map((student) => String(student.semester)))].sort();
  const sections = [...new Set(facultyStudents
    .filter((student) => String(student.semester) === semester)
    .map((student) => student.section || 'A'))].sort();
  const cohortStudents = facultyStudents.filter(
    (student) => String(student.semester) === semester && (student.section || 'A') === section
  );
  const selectedPortalStudent = students.find((student) => student.id === selectedPortalStudentId);
  const selectedPortalSubject = selectedPortalStudent?.subjects?.find(
    (subject) => subject.code === faculty.subjectCode
  );
  const selectedPortalAssignments = (selectedPortalStudent?.assignments || []).filter(
    (assignment) => assignment.subjectCode === faculty.subjectCode
  );
  const selectedPortalAttendanceStudent = selectedPortalStudent && selectedPortalSubject
    ? {
      ...selectedPortalStudent,
      classesAttended: selectedPortalSubject.attended ?? selectedPortalStudent.classesAttended,
      totalClassesHeld: selectedPortalSubject.total ?? selectedPortalStudent.totalClassesHeld,
      overallAttendance: selectedPortalSubject.attendance ?? selectedPortalStudent.overallAttendance,
    }
    : selectedPortalStudent;
  const updatePortalStudent = (update) => {
    const updatedStudents = students.map((student) => (
      student.id === selectedPortalStudentId ? update(student) : student
    ));
    onUpdateStudents(updatedStudents);
  };
  const updatePortalAssignments = (assignments) => {
    const otherSubjectAssignments = (selectedPortalStudent?.assignments || []).filter(
      (assignment) => assignment.subjectCode !== faculty.subjectCode
    );
    updatePortalStudent((student) => ({
      ...student,
      assignments: [...otherSubjectAssignments, ...assignments],
    }));
  };
  const updatePortalCertificates = (certificate) => {
    updatePortalStudent((student) => ({
      ...student,
      certificates: [certificate, ...(student.certificates || [])],
    }));
  };
  const visibleStudents = cohortStudents.filter((student) => {
    const query = search.trim().toLowerCase();
    return !query
      || student.name.toLowerCase().includes(query)
      || student.rollNumber.toLowerCase().includes(query)
      || student.email.toLowerCase().includes(query);
  });
  const availableSubjects = (() => {
    const subjectsByCode = new Map();
    cohortStudents.forEach((student) => {
      (student.subjects || []).forEach((subject) => {
        if (!subjectsByCode.has(subject.code)) subjectsByCode.set(subject.code, subject);
      });
    });
    return [...subjectsByCode.values()].filter((subject) => subject.code === faculty.subjectCode);
  })();
  const subjectCode = availableSubjects.some((subject) => subject.code === subjectCodeSelection)
    ? subjectCodeSelection
    : availableSubjects[0]?.code || '';
  const selectedSubject = availableSubjects.find((subject) => subject.code === subjectCode);
  const assignments = (() => {
    const assignmentByKey = new Map();
    cohortStudents.forEach((student) => {
      (student.assignments || [])
        .filter((assignment) => assignment.subjectCode === faculty.subjectCode)
        .forEach((assignment) => {
          const key = assignmentKey(assignment);
          if (!assignmentByKey.has(key)) assignmentByKey.set(key, assignment);
        });
    });
    return [...assignmentByKey.values()];
  })();
  const selectedAssignment = assignments.find(
    (assignment) => assignmentKey(assignment) === String(selectedAssignmentId)
  ) || assignments[0];
  const assignmentSubmissions = selectedAssignment
    ? cohortStudents.flatMap((student) => {
      const assignment = (student.assignments || []).find(
        (item) => item.subjectCode === faculty.subjectCode
          && assignmentKey(item) === assignmentKey(selectedAssignment)
      );
      return assignment ? [{ student, assignment }] : [];
    })
    : [];
  const pendingCount = cohortStudents.reduce(
    (count, student) => count + (student.assignments || []).filter(
      (assignment) => assignment.subjectCode === faculty.subjectCode
        && assignment.status === 'NOT SUBMITTED'
    ).length,
    0
  );
  const toGradeCount = cohortStudents.reduce(
    (count, student) => count + (student.assignments || []).filter(
      (assignment) => assignment.subjectCode === faculty.subjectCode
        && assignment.status === 'SUBMITTED'
    ).length,
    0
  );
  const atRiskCount = cohortStudents.filter(
    (student) => (student.overallAttendance ?? 0) < (student.requiredAttendancePct ?? 75)
  ).length;
  const presentCount = visibleStudents.filter((student) => {
    const savedStatus = student.attendanceRecords?.find(
      (record) => record.date === attendanceDate && record.subjectCode === subjectCode
    )?.status;
    return attendanceCountsAsPresent(attendanceDraft[student.id] ?? savedStatus);
  }).length;
  const facultyAssistantStudents = cohortStudents.map((student) => ({
    name: student.name,
    rollNumber: student.rollNumber,
    overallAttendance: student.overallAttendance,
    requiredAttendancePct: student.requiredAttendancePct,
    currentSGPA: student.currentSGPA,
    assignments: (student.assignments || []).filter(
      (assignment) => assignment.subjectCode === faculty.subjectCode
    ),
  }));

  const updateView = (view) => {
    setActiveView(view);
    setStatusMessage('');
  };

  const updateAttendanceStatus = (studentId, status) => {
    setAttendanceDraft((previous) => ({ ...previous, [studentId]: status }));
  };

  const saveAttendance = () => {
    if (!subjectCode || cohortStudents.length === 0) {
      setStatusMessage('Choose a class with students and a subject before saving attendance.');
      return;
    }
    const hasUnmarkedStudent = cohortStudents.some((student) => {
      const savedStatus = student.attendanceRecords?.find(
        (record) => record.date === attendanceDate && record.subjectCode === subjectCode
      )?.status;
      return !(attendanceDraft[student.id] ?? savedStatus);
    });
    if (hasUnmarkedStudent) {
      setStatusMessage('Mark every student present or absent before saving the register.');
      return;
    }

    const updatedStudents = students.map((student) => {
      if (!cohortStudents.some((member) => member.id === student.id)) return student;

      const records = [...(student.attendanceRecords || [])];
      const recordIndex = records.findIndex(
        (record) => record.date === attendanceDate && record.subjectCode === subjectCode
      );
      const previousStatus = recordIndex >= 0 ? records[recordIndex].status : null;
      const status = attendanceDraft[student.id] ?? previousStatus;
      const oldPresent = attendanceCountsAsPresent(previousStatus) ? 1 : 0;
      const newPresent = attendanceCountsAsPresent(status) ? 1 : 0;
      const totalClassesHeld = Number(student.totalClassesHeld || 0) + (recordIndex < 0 ? 1 : 0);
      const classesAttended = Math.max(
        0,
        Number(student.classesAttended || 0) + (recordIndex < 0 ? newPresent : newPresent - oldPresent)
      );
      const attendanceRecord = { date: attendanceDate, subjectCode, status };
      if (recordIndex >= 0) records[recordIndex] = attendanceRecord;
      else records.push(attendanceRecord);

      const updatedSubjects = (student.subjects || []).map((subject) => {
        if (subject.code !== subjectCode) return subject;
        const total = Number(subject.total || 0) + (recordIndex < 0 ? 1 : 0);
        const attended = Math.max(
          0,
          Number(subject.attended || 0) + (recordIndex < 0 ? newPresent : newPresent - oldPresent)
        );
        return {
          ...subject,
          total,
          attended,
          attendance: total > 0 ? Number(((attended / total) * 100).toFixed(1)) : 100,
        };
      });

      return {
        ...student,
        attendanceRecords: records,
        classesAttended,
        totalClassesHeld,
        overallAttendance: totalClassesHeld > 0
          ? Number(((classesAttended / totalClassesHeld) * 100).toFixed(1))
          : 100,
        subjects: updatedSubjects,
      };
    });

    onUpdateStudents(updatedStudents);
    setStatusMessage(`Attendance saved for ${cohortStudents.length} students in ${subjectCode}.`);
  };

  const publishAssignment = (event) => {
    event.preventDefault();
    if (!selectedSubject || cohortStudents.length === 0) {
      setStatusMessage('Choose a class with students and a subject before publishing an assignment.');
      return;
    }

    const maxMarks = Number(newAssignment.maxMarks);
    if (!Number.isFinite(maxMarks) || maxMarks <= 0) {
      setStatusMessage('Maximum marks must be greater than zero.');
      return;
    }

    const assignmentSequence = cohortStudents
      .flatMap((student) => (student.assignments || []).filter(
        (existingAssignment) => existingAssignment.subjectCode === faculty.subjectCode
      ))
      .map((assignment) => new RegExp(`^faculty-${semester}-${section}-(\\d+)$`).exec(String(assignment.id)))
      .filter(Boolean)
      .reduce((maximum, match) => Math.max(maximum, Number(match[1])), 0) + 1;
    const id = `faculty-${semester}-${section}-${assignmentSequence}`;
    const assignment = {
      id,
      subjectCode: selectedSubject.code,
      subjectName: selectedSubject.name,
      title: newAssignment.title.trim(),
      description: newAssignment.description.trim(),
      faculty: faculty.name,
      dueDate: new Date(`${newAssignment.dueDate}T23:59:00`).toLocaleString(),
      dueTimestamp: newAssignment.dueDate,
      maxMarks,
      status: 'NOT SUBMITTED',
      marks: null,
      feedback: null,
    };
    const cohortIds = new Set(cohortStudents.map((student) => student.id));
    const updatedStudents = students.map((student) => (
      cohortIds.has(student.id)
        ? { ...student, assignments: [assignment, ...(student.assignments || [])] }
        : student
    ));

    onUpdateStudents(updatedStudents);
    setSelectedAssignmentId(assignmentKey(assignment));
    setNewAssignment({ title: '', description: '', dueDate: nextWeek(), maxMarks: '10' });
    setStatusMessage(`Assignment published to ${cohortStudents.length} students.`);
  };

  const saveGrade = (studentId) => {
    const submission = assignmentSubmissions.find((item) => item.student.id === studentId);
    if (!submission || !['SUBMITTED', 'GRADED'].includes(submission.assignment.status)) {
      setStatusMessage('A grade can be entered after the student submits the assignment.');
      return;
    }

    const rawMarks = gradeDraft[studentId] ?? submission.assignment.marks;
    const marks = Number(rawMarks);
    if (!Number.isFinite(marks) || marks < 0 || marks > selectedAssignment.maxMarks) {
      setStatusMessage(`Enter a grade between 0 and ${selectedAssignment.maxMarks}.`);
      return;
    }

    const updatedStudents = students.map((student) => ({
      ...student,
      assignments: (student.assignments || []).map((assignment) => (
        student.id === studentId && assignmentKey(assignment) === assignmentKey(selectedAssignment)
          ? {
            ...assignment,
            status: 'GRADED',
            marks,
            feedback: (feedbackDraft[studentId] ?? assignment.feedback ?? '').trim(),
            faculty: faculty.name,
            gradedAt: new Date().toISOString(),
          }
          : assignment
      )),
    }));
    onUpdateStudents(updatedStudents);
    setStatusMessage(`Grade saved for ${submission.student.name}.`);
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: GraduationCap },
    { id: 'attendance', label: 'Attendance register', icon: CalendarCheck },
    { id: 'assignments', label: 'Assignments and grading', icon: ClipboardCheck },
    { id: 'students', label: 'Student roster', icon: Users },
  ];

  if (selectedPortalStudent) {
    const portalTabs = [
      { id: 'dashboard', label: 'Overview' },
      { id: 'attendance', label: 'Attendance' },
      { id: 'assignments', label: 'Assignments' },
      { id: 'certificates', label: 'Certificates' },
      { id: 'leave', label: 'Leave applications' },
      { id: 'ai-analytics', label: 'Progress analysis' },
    ];

    return (
      <>
        <section className="space-y-5">
          <header className="flex flex-col gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-indigo-700">Faculty read-only student portal</p>
              <h1 className="mt-1 text-lg font-black text-slate-900">{selectedPortalStudent.name} · {selectedPortalStudent.rollNumber}</h1>
              <p className="text-xs text-slate-600">Read-only view of the same records available in the student's portal.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setIsStudentReportOpen(true)}
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                Academic report
              </button>
              <button
                onClick={() => { setSelectedPortalStudentId(null); setIsStudentReportOpen(false); setActiveView('students'); }}
                className="rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100"
              >
                Back to faculty roster
              </button>
            </div>
          </header>

          <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-xs">
            {portalTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStudentPortalTab(tab.id)}
                className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${
                  studentPortalTab === tab.id ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-indigo-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {studentPortalTab === 'dashboard' && (
            <AcademicDashboard
              student={selectedPortalStudent}
              subjects={selectedPortalStudent.subjects || []}
              assignments={selectedPortalAssignments}
              onNavigateTab={setStudentPortalTab}
            />
          )}
          {studentPortalTab === 'attendance' && (
            <SmartAttendanceTracker
              key={selectedPortalStudent.id}
              student={selectedPortalAttendanceStudent}
              subjects={selectedPortalSubject ? [selectedPortalSubject] : []}
              onNavigateTab={setStudentPortalTab}
            />
          )}
          {studentPortalTab === 'assignments' && (
            <AssignmentCourseModule
              key={selectedPortalStudent.id}
              assignments={selectedPortalAssignments}
              onUpdateAssignments={updatePortalAssignments}
              readOnly
            />
          )}
          {studentPortalTab === 'certificates' && (
            <CertificatePortfolio
              key={selectedPortalStudent.id}
              certificates={selectedPortalStudent.certificates || []}
              onAddCertificate={updatePortalCertificates}
              readOnly
            />
          )}
          {studentPortalTab === 'leave' && (
            <LeaveApplications
              key={selectedPortalStudent.id}
              student={selectedPortalStudent}
              applications={leaveApplications}
              storageError={leaveStorageError}
              onSubmitApplication={onSubmitLeaveApplication}
              readOnly
            />
          )}
          {studentPortalTab === 'ai-analytics' && (
            <AIPerformanceAnalysis
              key={selectedPortalStudent.id}
              student={selectedPortalStudent}
              subjects={selectedPortalStudent.subjects || []}
              facultyView
            />
          )}
        </section>
        <CampusAIChatbot
          key={selectedPortalStudent.id}
          student={selectedPortalStudent}
          subjects={selectedPortalStudent.subjects || []}
          assignments={selectedPortalAssignments}
          onNavigateTab={setStudentPortalTab}
        />
        <AcademicReportModal
          student={selectedPortalStudent}
          subjects={selectedPortalStudent.subjects || []}
          isOpen={isStudentReportOpen}
          onClose={() => setIsStudentReportOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="space-y-6">
      <header className="rounded-2xl bg-gradient-to-r from-indigo-950 via-indigo-900 to-violet-900 p-6 text-white shadow-lg">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-200">Faculty module</p>
            <h1 className="mt-1 text-2xl font-black">Welcome, {faculty.name}</h1>
            <p className="mt-1 text-sm text-indigo-100">
              Manage attendance, assignments, grades and student progress.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm">
            <BookOpen className="h-4 w-4 text-amber-300" />
            <span>{cohortStudents.length} students in selected class</span>
          </div>
        </div>
        <div className="mt-5 border-t border-white/15 pt-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-indigo-200">Faculty by subject</p>
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {availableSubjects.filter((subject) => subject.faculty).map((subject) => (
              <div key={subject.code} className="rounded-xl border border-white/15 bg-white/10 px-3 py-2">
                <p className="text-[11px] text-indigo-100">{subject.name}</p>
                <p className="mt-0.5 text-sm font-bold text-white">{subject.faculty}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-xs">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => updateView(item.id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                activeView === item.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {statusMessage && (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-sm font-semibold text-indigo-800" role="status">
          {statusMessage}
        </div>
      )}

      {activeView === 'overview' && (
        <section className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: 'Students in class', value: cohortStudents.length, icon: Users, iconClass: 'bg-indigo-50 text-indigo-700' },
              { label: 'Below attendance threshold', value: atRiskCount, icon: AlertTriangle, iconClass: 'bg-rose-50 text-rose-700' },
              { label: 'Assignments to grade', value: toGradeCount, icon: ClipboardCheck, iconClass: 'bg-amber-50 text-amber-700' },
              { label: 'Pending submissions', value: pendingCount, icon: BookOpen, iconClass: 'bg-violet-50 text-violet-700' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">{item.label}</p>
                    <p className="mt-1 text-2xl font-black text-slate-900">{item.value}</p>
                  </div>
                  <span className={`rounded-xl p-3 ${item.iconClass}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
              );
            })}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="font-bold text-slate-900">Class selection</h2>
              <p className="mt-1 text-xs text-slate-500">The same student profiles used by the student portal appear here.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <label className="text-xs font-bold text-slate-600">
                  Semester
                  <select value={semester} onChange={(event) => { setSemester(event.target.value); setSearch(''); }} className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-2.5 text-slate-800">
                    {semesters.map((value) => <option key={value} value={value}>Semester {value}</option>)}
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-600">
                  Section
                  <select value={section} onChange={(event) => { setSection(event.target.value); setSearch(''); }} className="mt-1 w-full rounded-xl border border-slate-300 bg-white p-2.5 text-slate-800">
                    {sections.map((value) => <option key={value} value={value}>Section {value}</option>)}
                  </select>
                </label>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                Student records: {cohortStudents.map((student) => student.name).join(', ') || 'No students in this class yet.'}
              </p>
              <button onClick={() => updateView('attendance')} className="mt-4 w-full rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white hover:bg-indigo-700">
                Take attendance
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-bold text-slate-900">Students needing attention</h2>
                  <p className="mt-1 text-xs text-slate-500">Based on their current attendance in the student profiles.</p>
                </div>
                <button onClick={() => updateView('students')} className="text-xs font-bold text-indigo-700 hover:underline">View roster</button>
              </div>
              <div className="mt-4 space-y-2">
                {cohortStudents
                  .filter((student) => (student.overallAttendance ?? 0) < (student.requiredAttendancePct ?? 75))
                  .slice(0, 4)
                  .map((student) => (
                    <div key={student.id} className="flex items-center justify-between rounded-xl bg-rose-50 px-3 py-2.5">
                      <div>
                        <p className="text-sm font-bold text-slate-800">{student.name}</p>
                        <p className="text-[11px] text-slate-500">{student.rollNumber}</p>
                      </div>
                      <span className="text-sm font-black text-rose-700">{student.overallAttendance}%</span>
                    </div>
                  ))}
                {atRiskCount === 0 && <p className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">No students are below the attendance threshold.</p>}
              </div>
            </div>
          </div>
        </section>
      )}

      {activeView === 'attendance' && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-900">Attendance register</h2>
                <p className="mt-1 text-xs text-slate-500">                Mark each student present or absent. Saving updates their student portal attendance.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <label className="text-xs font-bold text-slate-600">
                  Semester and section
                  <select value={`${semester}|${section}`} onChange={(event) => {
                    const [nextSemester, nextSection] = event.target.value.split('|');
                    setSemester(nextSemester);
                    setSection(nextSection);
                  }} className="mt-1 w-full rounded-xl border border-slate-300 p-2.5">
                    {facultyStudents.map((student) => `${student.semester}|${student.section || 'A'}`)
                      .filter((value, index, list) => list.indexOf(value) === index)
                      .sort()
                      .map((value) => <option key={value} value={value}>Semester {value.split('|')[0]} · Section {value.split('|')[1]}</option>)}
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-600">
                  Subject
                  <select value={subjectCode} onChange={(event) => setSubjectCodeSelection(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-2.5">
                    {availableSubjects.map((subject) => <option key={subject.code} value={subject.code}>{subject.code} · {subject.name}</option>)}
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-600">
                  Class date
                  <input type="date" value={attendanceDate} onChange={(event) => setAttendanceDate(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-2.5" />
                </label>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                {presentCount} of {visibleStudents.length} marked present
              </div>
              <div className="flex gap-2">
                <button onClick={() => visibleStudents.forEach((student) => updateAttendanceStatus(student.id, 'present'))} className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">Mark all present</button>
                <button onClick={() => visibleStudents.forEach((student) => updateAttendanceStatus(student.id, 'absent'))} className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">Mark all absent</button>
                <button onClick={saveAttendance} className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"><Save className="h-4 w-4" /> Save register</button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 p-4">
              <h3 className="font-bold text-slate-900">Class list · {cohortStudents.length} students</h3>
              <label className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name or roll no." className="rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs" />
              </label>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-xs">
                <thead className="bg-slate-50 text-slate-500">
                  <tr><th className="p-3">Roll number</th><th className="p-3">Student</th><th className="p-3">Current attendance</th><th className="p-3">Mark for today</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleStudents.map((student) => {
                    const savedStatus = student.attendanceRecords?.find(
                      (record) => record.date === attendanceDate && record.subjectCode === subjectCode
                    )?.status;
                    const status = attendanceDraft[student.id] ?? savedStatus ?? 'unmarked';
                    return (
                      <tr key={student.id}>
                        <td className="p-3 font-mono font-bold">{student.rollNumber}</td>
                        <td className="p-3 font-semibold">{student.name}</td>
                        <td className="p-3"><span className={(student.overallAttendance ?? 0) < 75 ? 'font-bold text-rose-700' : 'font-bold text-emerald-700'}>{student.overallAttendance ?? 0}%</span></td>
                        <td className="p-3">
                          <div className="flex gap-1">
                            {['present', 'absent'].map((value) => (
                              <button key={value} onClick={() => updateAttendanceStatus(student.id, value)} className={`rounded-lg px-3 py-1.5 font-bold capitalize ${status === value ? value === 'absent' ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                {value}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {activeView === 'assignments' && (
        <section className="space-y-5">
          <form onSubmit={publishAssignment} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-700"><Plus className="h-5 w-5" /></span>
              <div>
                <h2 className="font-black text-slate-900">Create and publish an assignment</h2>
                <p className="mt-1 text-xs text-slate-500">Published work appears in each selected student’s Assignments & courses page.</p>
              </div>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <label className="text-xs font-bold text-slate-600 md:col-span-2">Assignment title
                <input required value={newAssignment.title} onChange={(event) => setNewAssignment({ ...newAssignment, title: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 font-normal" placeholder="e.g. Database normalization exercise" />
              </label>
              <label className="text-xs font-bold text-slate-600 md:col-span-2">Instructions
                <textarea value={newAssignment.description} onChange={(event) => setNewAssignment({ ...newAssignment, description: event.target.value })} rows="2" className="mt-1 w-full rounded-xl border border-slate-300 p-2.5 font-normal" placeholder="Describe the work and submission requirements." />
              </label>
              <label className="text-xs font-bold text-slate-600">Subject
                <select value={subjectCode} onChange={(event) => setSubjectCodeSelection(event.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 p-2.5">
                  {availableSubjects.map((subject) => <option key={subject.code} value={subject.code}>{subject.code} · {subject.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-bold text-slate-600">Due date
                <input required type="date" min={today()} value={newAssignment.dueDate} onChange={(event) => setNewAssignment({ ...newAssignment, dueDate: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-2.5" />
              </label>
              <label className="text-xs font-bold text-slate-600">Maximum marks
                <input required type="number" min="1" step="0.5" value={newAssignment.maxMarks} onChange={(event) => setNewAssignment({ ...newAssignment, maxMarks: event.target.value })} className="mt-1 w-full rounded-xl border border-slate-300 p-2.5" />
              </label>
              <div className="flex items-end">
                <button type="submit" className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white hover:bg-indigo-700">Publish to {cohortStudents.length} students</button>
              </div>
            </div>
          </form>

          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="font-bold text-slate-900">Class assignments</h2>
              <div className="mt-3 space-y-2">
                {assignments.map((assignment) => {
                  const submitted = cohortStudents.filter((student) => (
                    (student.assignments || []).some((item) => assignmentKey(item) === assignmentKey(assignment) && ['SUBMITTED', 'GRADED'].includes(item.status))
                  )).length;
                  return (
                    <button key={assignmentKey(assignment)} onClick={() => setSelectedAssignmentId(assignmentKey(assignment))} className={`w-full rounded-xl border p-3 text-left ${selectedAssignment && assignmentKey(selectedAssignment) === assignmentKey(assignment) ? 'border-indigo-300 bg-indigo-50' : 'border-slate-200 hover:bg-slate-50'}`}>
                      <span className="text-[10px] font-bold text-indigo-700">{assignment.subjectCode}</span>
                      <span className="mt-1 block text-sm font-bold text-slate-900">{assignment.title}</span>
                      <span className="mt-1 block text-[11px] text-slate-500">{submitted}/{cohortStudents.length} submitted or graded · {assignment.maxMarks} marks</span>
                    </button>
                  );
                })}
                {assignments.length === 0 && <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">No assignments for this class yet.</p>}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-slate-900">Submission review and grades</h2>
                  <p className="mt-1 text-xs text-slate-500">{selectedAssignment?.title || 'Select an assignment to review submissions.'}</p>
                </div>
                {selectedAssignment && <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">Max {selectedAssignment.maxMarks}</span>}
              </div>
              <div className="mt-4 space-y-3">
                {assignmentSubmissions.map(({ student, assignment }) => (
                  <div key={student.id} className="rounded-xl border border-slate-200 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{student.name}</p>
                        <p className="text-[11px] text-slate-500">{student.rollNumber} · {assignment.status}</p>
                        {assignment.submittedFile && <p className="mt-1 text-[11px] text-indigo-700">Submission: {assignment.submittedFile}</p>}
                      </div>
                      {assignment.status === 'NOT SUBMITTED' && <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-800">Awaiting submission</span>}
                    </div>
                    {['SUBMITTED', 'GRADED'].includes(assignment.status) && (
                      <div className="mt-3 grid gap-2 sm:grid-cols-[100px_1fr_auto]">
                        <label className="text-[10px] font-bold text-slate-500">Grade
                          <input type="number" min="0" max={selectedAssignment.maxMarks} step="0.5" value={gradeDraft[student.id] ?? assignment.marks ?? ''} onChange={(event) => setGradeDraft({ ...gradeDraft, [student.id]: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs" />
                        </label>
                        <label className="text-[10px] font-bold text-slate-500">Feedback for student
                          <input value={feedbackDraft[student.id] ?? assignment.feedback ?? ''} onChange={(event) => setFeedbackDraft({ ...feedbackDraft, [student.id]: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs" placeholder="Add feedback" />
                        </label>
                        <button onClick={() => saveGrade(student.id)} className="self-end rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700">Save grade</button>
                      </div>
                    )}
                  </div>
                ))}
                {selectedAssignment && assignmentSubmissions.length === 0 && <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">No student records are linked to this assignment.</p>}
              </div>
            </div>
          </div>
        </section>
      )}

      {activeView === 'students' && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-black text-slate-900">Student roster and progress</h2>
              <p className="mt-1 text-xs text-slate-500">Attendance and assignment status come from the shared student profiles.</p>
            </div>
            <label className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name or roll no." className="rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs" />
            </label>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead className="bg-slate-50 text-slate-500">
                <tr><th className="p-3">Student</th><th className="p-3">Roll number</th><th className="p-3">Attendance</th><th className="p-3">Assignments due</th><th className="p-3">Submitted</th><th className="p-3">Current SGPA</th><th className="p-3">Portal</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleStudents.map((student) => {
                  const studentAssignments = (student.assignments || []).filter(
                    (assignment) => assignment.subjectCode === faculty.subjectCode
                  );
                  return (
                    <tr key={student.id}>
                      <td className="p-3 font-bold text-slate-900">{student.name}</td>
                      <td className="p-3 font-mono">{student.rollNumber}</td>
                      <td className={`p-3 font-bold ${(student.overallAttendance ?? 0) < 75 ? 'text-rose-700' : 'text-emerald-700'}`}>{student.overallAttendance ?? 0}%</td>
                      <td className="p-3">{studentAssignments.filter((assignment) => assignment.status === 'NOT SUBMITTED').length}</td>
                      <td className="p-3">{studentAssignments.filter((assignment) => ['SUBMITTED', 'GRADED'].includes(assignment.status)).length}</td>
                      <td className="p-3 font-semibold">{student.currentSGPA ?? 'N/A'}</td>
                      <td className="p-3">
                        <button
                          onClick={() => { setSelectedPortalStudentId(student.id); setStudentPortalTab('dashboard'); }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-2 font-bold text-indigo-700 hover:bg-indigo-100"
                        >
                          Open portal <SquareArrowOutUpRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {visibleStudents.length === 0 && <tr><td colSpan="7" className="p-6 text-center text-slate-500">No students match this search.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <FacultyAssistantChatbot students={facultyAssistantStudents} facultyName={faculty.name} />
    </div>
  );
}
