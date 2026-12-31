import React, { useState } from 'react';
import { FileText, Upload } from 'lucide-react';

const MAX_FILE_SIZE = 1024 * 1024;

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error('The selected file could not be read.'));
        return;
      }
      resolve(reader.result);
    };
    reader.onerror = () => reject(new Error('The selected file could not be read.'));
    reader.readAsDataURL(file);
  });
}

function getStatusStyles(status) {
  if (status === 'approved') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (status === 'declined') return 'bg-rose-50 text-rose-700 border-rose-200';
  return 'bg-amber-50 text-amber-800 border-amber-200';
}

export default function LeaveApplications({
  student,
  applications,
  storageError,
  onSubmitApplication,
  readOnly = false,
}) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const myApplications = applications.filter(
    (application) => application.rollNumber === student.rollNumber
  );

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0] || null;
    setError('');

    if (selectedFile && selectedFile.size > MAX_FILE_SIZE) {
      setFile(null);
      event.target.value = '';
      setError('Please choose a file smaller than 1 MB.');
      return;
    }

    setFile(selectedFile);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (endDate < startDate) {
      setError('The last day must be the same as or after the first day.');
      return;
    }
    if (!file) {
      setError('Please attach your leave application before sending it.');
      return;
    }

    setIsSubmitting(true);
    try {
      const attachmentData = await readFile(file);
      onSubmitApplication({
        id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
        studentId: student.id,
        studentName: student.name,
        rollNumber: student.rollNumber,
        department: student.department,
        semester: student.semester,
        startDate,
        endDate,
        reason: reason.trim(),
        attachmentName: file.name,
        attachmentType: file.type || 'application/octet-stream',
        attachmentData,
        status: 'pending',
        submittedAt: new Date().toISOString(),
        reviewNote: '',
      });
      setStartDate('');
      setEndDate('');
      setReason('');
      setFile(null);
      event.target.reset();
    } catch (submitError) {
      console.error('Could not save leave application:', submitError);
      setError('We could not save this application in this browser. Try a smaller file or try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderApplication = (application) => (
    <article key={application.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900">Leave application</h3>
          <p className="mt-2 text-sm text-slate-700">
            {application.startDate} to {application.endDate}
          </p>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-bold capitalize ${getStatusStyles(application.status)}`}>
          {application.status === 'pending' ? 'Waiting for review' : application.status}
        </span>
      </div>

      <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{application.reason}</p>
      <a
        href={application.attachmentData}
        download={application.attachmentName}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
      >
        <FileText className="h-4 w-4" />
        Open {application.attachmentName}
      </a>
      {application.reviewNote && (
        <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
          <strong>HOD note:</strong> {application.reviewNote}
        </p>
      )}
    </article>
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="rounded-3xl bg-gradient-to-br from-indigo-700 to-violet-700 p-6 text-white shadow-lg shadow-indigo-200/60 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-100">Time away from class</p>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Leave applications</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-indigo-100">
          {readOnly
            ? `Faculty read-only view of ${student.name}'s leave applications.`
            : 'Send your application for the HOD to review. You can check its status here.'}
        </p>
      </header>

      {storageError && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-800">
          {storageError}
        </p>
      )}

      {!readOnly && error && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-800">
          {error}
        </p>
      )}

      <div className={`grid gap-6 ${readOnly ? '' : 'lg:grid-cols-[0.9fr_1.1fr]'}`}>
          {!readOnly && <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Start a new application</h2>
              <p className="mt-1 text-xs leading-5 text-slate-500">Fill in the dates and reason, then attach your signed application.</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold text-slate-700">
                First day
                <input
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  required
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm"
                />
              </label>
              <label className="text-xs font-semibold text-slate-700">
                Last day
                <input
                  type="date"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                  required
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm"
                />
              </label>
            </div>

            <label className="block text-xs font-semibold text-slate-700">
              Why do you need leave?
              <textarea
                rows="4"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                required
                minLength={5}
                maxLength={1000}
                placeholder="Briefly explain the reason for your leave."
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-6 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </label>

            <label className="block cursor-pointer rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/60 p-4 text-sm text-slate-700 hover:bg-indigo-50">
              <span className="flex items-center gap-2 font-bold text-indigo-800">
                <Upload className="h-4 w-4" />
                Attach your application
              </span>
              <span className="mt-1 block text-xs text-slate-500">PDF, JPG, or PNG · up to 1 MB</span>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                onChange={handleFileChange}
                required
                className="mt-3 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-bold file:text-indigo-700"
              />
              {file && <span className="mt-2 block text-xs font-semibold text-emerald-700">{file.name}</span>}
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? 'Sending…' : 'Send application'}
            </button>
          </form>}

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">Your applications</h2>
            {myApplications.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                <FileText className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-3 font-semibold text-slate-800">No applications yet</p>
                <p className="mt-1 text-sm text-slate-500">Applications you send will appear here.</p>
              </div>
            ) : myApplications.map((application) => renderApplication(application))}
          </section>
        </div>
    </div>
  );
}
