import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Hash, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { getStudentsDatabase, registerNewStudent } from '../../data/studentsDatabase';
import EmailConfirmationModal from './EmailConfirmationModal';

const DEMO_FACULTY_ACCOUNTS = [
  {
    id: 'faculty-sharayu',
    name: 'Dr. Sharayu Deote',
    email: 'sharayu.deote@edusphere.edu',
    password: 'Sharayu@2026',
    subjectCode: '7ACE701',
    subjectName: 'Cryptography and Network Security',
  },
  {
    id: 'faculty-sakshi',
    name: 'Er. Sakshi Khamankar',
    email: 'sakshi.khamankar@edusphere.edu',
    password: 'Sakshi@2026',
    subjectCode: '7ACE702',
    subjectName: 'Introduction to Software Testing',
  },
  {
    id: 'faculty-avantika',
    name: 'Er. Avantika Wadaskar',
    email: 'avantika.wadaskar@edusphere.edu',
    password: 'Avantika@2026',
    subjectCode: '7ACE703',
    subjectName: 'Blockchain Technology',
  },
  {
    id: 'faculty-vikrant',
    name: 'Dr. Vikrant Katekar',
    email: 'vikrant.katekar@edusphere.edu',
    password: 'Vikrant@2026',
    subjectCode: '7ACE704',
    subjectName: 'Introduction to Renewable Energy',
  },
];

const normalizeEmail = (email) => email.trim().toLowerCase()
  .replace(/@edushpere\.edu$/i, '@edusphere.edu');

export default function AuthPage({ onLoginSuccess }) {
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [authRole, setAuthRole] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Email confirmation state
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [newlyRegisteredStudent, setNewlyRegisteredStudent] = useState(null);

  // Get active student records from dummy database
  const studentsDb = getStudentsDatabase();

  // Form Fields State
  const [formData, setFormData] = useState({
    studentName: 'Lina Joe',
    rollNumber: '21CS042',
    studentEmail: 'lins@edusphere.edu',
    studentPassword: 'Lina@2026',
    department: 'Computer Science & Engineering',
    semester: '6',
    section: 'A'
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleRoleChange = (role) => {
    setAuthRole(role);
    setAuthMode('login');
    setErrorMessage('');
    setSuccessMessage('');
    const firstFacultyAccount = DEMO_FACULTY_ACCOUNTS[0];
    setFormData((previous) => ({
      ...previous,
      studentEmail: role === 'faculty' ? firstFacultyAccount.email : 'lins@edusphere.edu',
      studentPassword: role === 'faculty' ? firstFacultyAccount.password : 'Lina@2026',
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (authMode === 'login') {
      if (authRole === 'faculty') {
        const enteredEmail = normalizeEmail(formData.studentEmail);
        const enteredPass = formData.studentPassword.trim();
        const matchedFaculty = DEMO_FACULTY_ACCOUNTS.find(
          (account) => account.email === enteredEmail && account.password === enteredPass
        );
        if (!matchedFaculty) {
          setErrorMessage('Incorrect faculty email or password.');
          return;
        }

        onLoginSuccess({
          ...matchedFaculty,
          role: 'faculty',
          department: 'Computer Science & Engineering',
        });
        return;
      }

      const enteredRoll = formData.rollNumber.trim().toUpperCase();
      const enteredEmail = normalizeEmail(formData.studentEmail);
      const enteredPass = formData.studentPassword.trim();

      // Find matching student in database
      const matchedStudent =
        studentsDb.find(s => s.rollNumber.toUpperCase() === enteredRoll) ||
        studentsDb.find(s => s.email.toLowerCase() === enteredEmail);

      if (!matchedStudent) {
        setErrorMessage(`No student account found for "${enteredRoll || enteredEmail}". Please check your Roll Number or Sign Up.`);
        return;
      }

      if (matchedStudent.password !== enteredPass) {
        setErrorMessage(`Incorrect password. Please enter the correct password for this account.`);
        return;
      }

      // Success: pass full student profile object from database
      onLoginSuccess(matchedStudent);

    } else {
      // Sign Up: Register new student into database & send confirmation email
      if (!formData.studentName.trim() || !formData.rollNumber.trim() || !formData.studentEmail.trim() || !formData.studentPassword.trim()) {
        setErrorMessage('All fields are required to register a new student account.');
        return;
      }

      // Check if roll number already exists
      const existing = studentsDb.find(s => s.rollNumber.toUpperCase() === formData.rollNumber.trim().toUpperCase());
      if (existing) {
        setErrorMessage(`Roll number ${formData.rollNumber.toUpperCase()} is already registered in the system.`);
        return;
      }

      // Register new student
      const created = registerNewStudent(formData);
      setNewlyRegisteredStudent(created);
      
      // Dispatch and display confirmation email modal
      setShowEmailModal(true);
    }
  };

  const handleProceedAfterEmail = () => {
    setShowEmailModal(false);
    if (newlyRegisteredStudent) {
      onLoginSuccess(newlyRegisteredStudent);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900 flex items-center justify-center px-4 py-8 sm:px-6 lg:px-10 relative overflow-hidden font-sans">
      
      <div className="absolute -top-32 -left-24 w-96 h-96 bg-cyan-200/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 right-0 w-[30rem] h-[30rem] bg-rose-100/70 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-6xl grid lg:grid-cols-[1fr_0.9fr] gap-8 lg:gap-14 items-center">
        <section className="max-w-xl mx-auto lg:mx-0">
          <div className="mb-6 rounded-2xl border border-white bg-white p-2 shadow-[0_20px_60px_-30px_rgba(44,62,112,0.4)]">
            <img
              src="/cummins-college-logo.jpg"
              alt="Cummins College of Engineering for Women, Nagpur logo"
              className="w-full rounded-xl object-cover"
            />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-[11px] font-bold text-indigo-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            EDUSPHERE <span className="text-slate-300">/</span> {authRole === 'faculty' ? 'Faculty portal' : 'Student portal'}
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl font-black leading-[1.05] tracking-tight text-slate-950">
            Your academic journey
            <span className="block text-indigo-600">starts here.</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm sm:text-base leading-7 text-slate-600">
            Keep up with your courses, attendance, assignments, and progress in one place.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/75 p-3.5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-slate-800">Stay on top of your studies</p>
                <p className="mt-0.5 text-[10px] text-slate-500">See your courses and assignments</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/75 p-3.5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800">
                <BookOpen className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-slate-800">Make every semester count</p>
                <p className="mt-0.5 text-[10px] text-slate-500">Follow your marks and attendance</p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[11px] leading-5 text-slate-500">
            Cummins College of Engineering for Women, Nagpur
            <span className="mx-1.5 text-slate-300">·</span>
            Autonomous institute
            <span className="mx-1.5 text-slate-300">·</span>
            Hingna
          </p>
        </section>

      {/* Main Authentication Box */}
      <div className="w-full max-w-lg mx-auto">
        <div className="bg-white py-7 px-5 sm:px-8 shadow-[0_24px_80px_-35px_rgba(27,44,90,0.35)] rounded-[1.75rem] border border-white">
          <div className="mb-6">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-indigo-600">
              {authMode === 'login' ? 'Welcome back' : 'Get started'}
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900">
              {authMode === 'login'
                ? `Sign in to your ${authRole} portal`
                : 'Create your student account'}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {authMode === 'login' ? 'Your academic space is ready when you are.' : 'A few details and you are all set.'}
            </p>
          </div>
          
          <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200 mb-4">
            {['student', 'faculty'].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleChange(role)}
                className={`flex-1 py-2 text-xs font-bold rounded-lg capitalize transition ${
                  authRole === role
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {role} sign in
              </button>
            ))}
          </div>

          {/* Student mode supports registration; faculty accounts are provisioned by the institution. */}
          {authRole === 'student' && <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200 mb-5">
            <button
              type="button"
              onClick={() => { setAuthMode('login'); setErrorMessage(''); setSuccessMessage(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition duration-200 ${
                authMode === 'login'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Sign In with Student Credentials
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode('signup'); setErrorMessage(''); setSuccessMessage(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition duration-200 ${
                authMode === 'signup'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Register New Student Account
            </button>
          </div>}

          {/* Email Confirmation Notice (Sign Up Mode) */}
          {authMode === 'signup' && (
            <div className="mb-4 p-3 rounded-2xl bg-cyan-50 border border-cyan-100 text-[11px] text-cyan-900 flex items-center gap-2">
              <Mail className="w-4 h-4 text-cyan-700 shrink-0" />
              <span>
                <strong>Preview:</strong> Registration opens a sample confirmation screen; no email is sent.
              </span>
            </div>
          )}

          {authMode === 'login' && authRole === 'student' && (
            <p className="mb-4 rounded-xl bg-indigo-50 px-3 py-2.5 text-center text-[11px] text-indigo-800">
              Sample accounts: enter a roll number and use password <strong>Demo@2026</strong>.
            </p>
          )}
          {authMode === 'login' && authRole === 'faculty' && (
            <div className="mb-4 rounded-xl bg-indigo-50 px-3 py-2.5 text-[11px] text-indigo-800">
              <p className="mb-2 text-center font-bold">Demo faculty accounts · subject-specific access</p>
              <div className="space-y-1">
                {DEMO_FACULTY_ACCOUNTS.map((account) => (
                  <p key={account.id}>
                    <strong>{account.name}</strong> · {account.subjectCode}
                    <br />
                    {account.email} / <strong>{account.password}</strong>
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Error & Success Alerts */}
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2 animate-in fade-in duration-150">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in duration-150">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {authMode === 'signup' && <div>
              <label className="block font-bold text-slate-700 mb-1">
                Full Name <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleInputChange}
                  placeholder="e.g. Lina Joe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 font-semibold transition"
                  required
                />
              </div>
            </div>}

            <div className={`grid grid-cols-1 ${authRole === 'student' ? 'sm:grid-cols-2' : ''} gap-3`}>
              {authRole === 'student' && (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Roll Number / USN <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    name="rollNumber"
                    value={formData.rollNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. 21CS042"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 font-mono font-bold uppercase transition"
                    required
                  />
                </div>
              </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {authRole === 'faculty' ? 'Faculty' : 'Student'} Email Address <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    name="studentEmail"
                    value={formData.studentEmail}
                    onChange={handleInputChange}
                    placeholder="e.g. lins@edusphere.edu"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 font-medium transition"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-bold text-slate-700">
                  Password <span className="text-rose-400">*</span>
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="studentPassword"
                  value={formData.studentPassword}
                  onChange={handleInputChange}
                  placeholder="Enter password..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-10 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 font-mono transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-indigo-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authMode === 'signup' && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Semester</label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs text-slate-900"
                  >
                    <option value="6">Semester 6</option>
                    <option value="7">Semester 7</option>
                    <option value="4">Semester 4</option>
                    <option value="8">Semester 8</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Section</label>
                  <input
                    type="text"
                    name="section"
                    value={formData.section}
                    onChange={handleInputChange}
                    placeholder="A"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs text-slate-900 font-bold text-center"
                  />
                </div>
              </div>
            )}

            {/* Security Guarantee Callout */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600 leading-relaxed flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-800">Sample records:</strong> These student records are not connected to the college's official systems.
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl font-extrabold text-xs text-white shadow-lg bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-indigo-500/25 transition-all duration-200 flex items-center justify-center gap-2 mt-3 hover:-translate-y-0.5"
            >
              <span>
                {authMode === 'login'
                  ? `Sign In to ${authRole === 'faculty' ? 'Faculty' : 'Student'} Account`
                  : 'Register Student Account'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

        </div>

        {/* Footer info */}
        <p className="text-center text-[11px] text-slate-500 mt-4">
          EDUSPHERE · Sample student records
        </p>
      </div>

      </div>

      {/* Confirmation Email Modal */}
      <EmailConfirmationModal
        student={newlyRegisteredStudent}
        isOpen={showEmailModal}
        onProceed={handleProceedAfterEmail}
      />

    </div>
  );
}
