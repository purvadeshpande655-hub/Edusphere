import React, { useState } from 'react';
import AuthPage from './components/auth/AuthPage';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import AcademicDashboard from './components/student/AcademicDashboard';
import SmartAttendanceTracker from './components/student/SmartAttendanceTracker';
import AssignmentCourseModule from './components/student/AssignmentCourseModule';
import CertificatePortfolio from './components/student/CertificatePortfolio';
import AIPerformanceAnalysis from './components/student/AIPerformanceAnalysis';
import LeaveApplications from './components/student/LeaveApplications';
import CampusAIChatbot from './components/student/CampusAIChatbot';
import AcademicReportModal from './components/reports/AcademicReportModal';
import FacultyWorkspace from './components/faculty/FacultyWorkspace';

import {
  getStudentsDatabase,
  INITIAL_STUDENTS_DATABASE,
  saveStudentsDatabase,
} from './data/studentsDatabase';

const LEAVE_APPLICATIONS_STORAGE_KEY = 'EDUSPHERE_LEAVE_APPLICATIONS_V1';
const LEGACY_LEAVE_APPLICATIONS_STORAGE_KEY = 'EDUSHPERE_LEAVE_APPLICATIONS_V1';

function loadLeaveApplications() {
  try {
    const saved = localStorage.getItem(LEAVE_APPLICATIONS_STORAGE_KEY)
      || localStorage.getItem(LEGACY_LEAVE_APPLICATIONS_STORAGE_KEY);
    if (!saved) return { applications: [], error: '' };

    const applications = JSON.parse(saved);
    if (!Array.isArray(applications)) {
      throw new Error('Saved leave applications are not in the expected format.');
    }

    if (!localStorage.getItem(LEAVE_APPLICATIONS_STORAGE_KEY)) {
      try {
        localStorage.setItem(LEAVE_APPLICATIONS_STORAGE_KEY, saved);
      } catch (error) {
        console.error('Could not migrate leave applications to the Edusphere storage key:', error);
      }
    }

    return { applications, error: '' };
  } catch (error) {
    console.error('Could not load leave applications:', error);
    return {
      applications: [],
      error: 'Saved leave applications could not be loaded. New applications will be saved in this browser.',
    };
  }
}

export default function App() {
  // Authentication State: null when not logged in
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [allStudents, setAllStudents] = useState(() => getStudentsDatabase());
  
  // Dynamic Student Profile and Data States populated from the Dummy Database
  const [student, setStudent] = useState(INITIAL_STUDENTS_DATABASE[0]);
  const [subjects, setSubjects] = useState(INITIAL_STUDENTS_DATABASE[0].subjects);
  const [assignments, setAssignments] = useState(INITIAL_STUDENTS_DATABASE[0].assignments);
  const [certificates, setCertificates] = useState(INITIAL_STUDENTS_DATABASE[0].certificates);
  const [leaveState, setLeaveState] = useState(loadLeaveApplications);

  // Transcript Report Modal
  const [isReportOpen, setIsReportOpen] = useState(false);

  // Authentication Handler: Loads full student persona from dummy database
  const handleLoginSuccess = (studentProfile) => {
    setCurrentUser(studentProfile);
    if (studentProfile.role === 'faculty') {
      setAllStudents(getStudentsDatabase());
      setActiveTab('faculty-workspace');
      return;
    }

    const refreshedStudents = getStudentsDatabase();
    setAllStudents(refreshedStudents);
    const refreshedStudent = refreshedStudents.find((item) => item.id === studentProfile.id) || studentProfile;
    setStudent(refreshedStudent);
    setSubjects(refreshedStudent.subjects || INITIAL_STUDENTS_DATABASE[0].subjects);
    setAssignments(refreshedStudent.assignments || INITIAL_STUDENTS_DATABASE[0].assignments);
    setCertificates(refreshedStudent.certificates || INITIAL_STUDENTS_DATABASE[0].certificates);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  const handleUpdateStudents = (updatedStudents) => {
    setAllStudents(updatedStudents);
    saveStudentsDatabase(updatedStudents);
  };

  const handleAddCertificate = (newCert) => {
    setCertificates(prev => [newCert, ...prev]);
  };

  const handleUpdateAssignments = (newAssignments) => {
    setAssignments(newAssignments);
    const updatedStudents = allStudents.map((item) =>
      item.id === student.id ? { ...item, assignments: newAssignments } : item
    );
    handleUpdateStudents(updatedStudents);
    setStudent((previous) => ({ ...previous, assignments: newAssignments }));
  };

  const saveLeaveApplications = (applications) => {
    localStorage.setItem(LEAVE_APPLICATIONS_STORAGE_KEY, JSON.stringify(applications));
    setLeaveState({ applications, error: '' });
  };

  const handleSubmitLeaveApplication = (application) => {
    saveLeaveApplications([application, ...leaveState.applications]);
  };

  // If user is not authenticated, render the Multi-Student Database Auth Page
  if (!currentUser) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  // Once authenticated, render the Student Academic Management Module tailored to this student
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900 flex flex-col font-sans">
      
      {/* Top Global Navigation Bar */}
      <Navbar 
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenReport={() => setIsReportOpen(true)}
      />

      {/* Main Workspace Layout with Sidebar */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        
        {/* Sidebar for Student Navigation */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          student={student}
          assignments={assignments}
          userRole={currentUser.role}
          onOpenChatbot={() => {
            const chatBtn = document.querySelector('button[aria-label="Open Academic AI Chatbot"]');
            if (chatBtn) chatBtn.click();
          }}
        />

        {/* Dynamic Main View Area - Tailored strictly to logged-in student */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">

          {currentUser.role === 'faculty' && activeTab === 'faculty-workspace' && (
            <FacultyWorkspace
              students={allStudents}
              faculty={currentUser}
              onUpdateStudents={handleUpdateStudents}
              leaveApplications={leaveState.applications}
              leaveStorageError={leaveState.error}
              onSubmitLeaveApplication={handleSubmitLeaveApplication}
            />
          )}
          
          {currentUser.role !== 'faculty' && activeTab === 'dashboard' && (
            <AcademicDashboard 
              student={student} 
              subjects={subjects} 
              assignments={assignments}
              onNavigateTab={setActiveTab}
            />
          )}

          {currentUser.role !== 'faculty' && activeTab === 'attendance' && (
            <SmartAttendanceTracker 
              key={student.id} // forces clean re-render with new student attendance
              student={student} 
              subjects={subjects} 
              onNavigateTab={setActiveTab}
            />
          )}

          {currentUser.role !== 'faculty' && activeTab === 'leave' && (
            <LeaveApplications
              key={student.id}
              student={student}
              applications={leaveState.applications}
              storageError={leaveState.error}
              onSubmitApplication={handleSubmitLeaveApplication}
            />
          )}

          {currentUser.role !== 'faculty' && activeTab === 'assignments' && (
            <AssignmentCourseModule 
              key={student.id}
              assignments={assignments} 
              onUpdateAssignments={handleUpdateAssignments}
            />
          )}

          {currentUser.role !== 'faculty' && activeTab === 'certificates' && (
            <CertificatePortfolio 
              key={student.id}
              certificates={certificates} 
              onAddCertificate={handleAddCertificate}
            />
          )}

          {currentUser.role !== 'faculty' && activeTab === 'ai-analytics' && (
            <AIPerformanceAnalysis 
              key={student.id}
              student={student} 
              subjects={subjects} 
            />
          )}

        </main>
      </div>

      {/* 24/7 Academic AI Assistant Chatbot (Context-aware to the active student) */}
      {currentUser.role !== 'faculty' && <CampusAIChatbot 
        key={student.id}
        student={student}
        subjects={subjects}
        assignments={assignments}
        onNavigateTab={setActiveTab}
      />}

      {/* Academic report */}
      {currentUser.role !== 'faculty' && <AcademicReportModal 
        student={student}
        subjects={subjects}
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
      />}

    </div>
  );
}
