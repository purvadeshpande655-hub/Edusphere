import React, { useState } from 'react';
import { 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert, 
  FilePlus,
  Sparkles
} from 'lucide-react';

export default function SmartAttendanceTracker({ 
  student, 
  subjects, 
  onNavigateTab
}) {
  // Example values let students explore how attendance changes.
  const [attendedClasses, setAttendedClasses] = useState(student.classesAttended || 36);
  const [totalClasses, setTotalClasses] = useState(student.totalClassesHeld || 50);
  const [skipSimCount, setSkipSimCount] = useState(2);

  const currentPct = Number(((attendedClasses / totalClasses) * 100).toFixed(1));
  const targetThreshold = 75.0;

  // Exact math: classes needed to reach 75%
  // (attended + x) / (total + x) >= 0.75
  // x >= (0.75 * total - attended) / 0.25
  let classesNeededToRecover = 0;
  if (currentPct < targetThreshold) {
    const diff = (0.75 * totalClasses) - attendedClasses;
    classesNeededToRecover = Math.ceil(diff / 0.25);
  }

  // Exact math: max classes can be skipped without dropping below 75%
  // attended / (total + s) >= 0.75
  // s <= (attended / 0.75) - total
  const maxSkippable = Math.max(0, Math.floor((attendedClasses / 0.75) - totalClasses));

  // Simulation table for skipping 1 to 5 classes
  const skipTable = [1, 2, 3, 4, 5].map((missed) => {
    const projectedTotal = totalClasses + missed;
    const projectedPct = Number(((attendedClasses / projectedTotal) * 100).toFixed(1));
    const isSafe = projectedPct >= targetThreshold;
    return {
      missed,
      projectedTotal,
      projectedPct,
      isSafe,
      delta: (projectedPct - currentPct).toFixed(1),
    };
  });

  const selectedSimulation = skipTable.find(item => item.missed === skipSimCount) || skipTable[1];

  const handleApplyPreset = (scenario) => {
    if (scenario === 'risk') {
      setAttendedClasses(36);
      setTotalClasses(50);
    } else {
      setAttendedClasses(41);
      setTotalClasses(50);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Quick Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">
              Attendance and class planner
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              75% minimum attendance
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            See your attendance, understand how absences affect it, and plan ahead.
          </p>
        </div>

        {/* Attendance examples */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200 self-start sm:self-auto">
          <span className="text-[11px] font-semibold text-slate-500 px-2">Examples:</span>
          <button
            onClick={() => handleApplyPreset('risk')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
              currentPct === 72
                ? 'bg-amber-500 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            72% (below minimum)
          </button>
          <button
            onClick={() => handleApplyPreset('safe')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
              currentPct === 82
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            82% (above minimum)
          </button>
        </div>
      </div>

      {/* Attendance status and overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Main Alert & Risk Formula */}
        <div className={`lg:col-span-2 rounded-2xl p-6 border shadow-xs transition-all ${
          currentPct < targetThreshold 
            ? 'bg-gradient-to-br from-amber-500/10 via-amber-50 to-orange-50/50 border-amber-300' 
            : 'bg-gradient-to-br from-emerald-500/10 via-emerald-50 to-teal-50/50 border-emerald-300'
        }`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-2xl text-white shadow-md ${
                currentPct < targetThreshold ? 'bg-amber-600 shadow-amber-200' : 'bg-emerald-600 shadow-emerald-200'
              }`}>
                {currentPct < targetThreshold ? <AlertTriangle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
              </div>
              <div>
                <span className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  currentPct < targetThreshold 
                    ? 'bg-amber-200 text-amber-900 border border-amber-300' 
                    : 'bg-emerald-200 text-emerald-900 border border-emerald-300'
                }`}>
                  {currentPct < targetThreshold ? 'Below the college minimum' : 'Above the college minimum'}
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1">
                  Your attendance: {currentPct}%
                </h2>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-500 block">College minimum</span>
              <span className="text-lg font-black text-slate-800">75%</span>
            </div>
          </div>

          {/* Core dynamic explanation text straight from user prompt */}
          <div className="mt-5 bg-white/80 backdrop-blur-xs rounded-xl p-4 border border-slate-200/80">
            {currentPct < targetThreshold ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-rose-700 font-extrabold text-sm">
                  <ShieldAlert className="w-4 h-4" />
                  ⚠ BELOW THE COLLEGE MINIMUM
                </div>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>• Classes attended: <strong className="text-slate-900">{attendedClasses}</strong></p>
                  <p>• Total classes held: <strong className="text-slate-900">{totalClasses}</strong></p>
                  <p className="pt-2 text-sm text-amber-900 font-bold bg-amber-100/70 p-2.5 rounded-lg border border-amber-200">
                    💡 Attend the next <span className="underline font-black text-amber-950 text-base">{classesNeededToRecover} classes</span> to reach the 75% minimum.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  YOUR ATTENDANCE IS ABOVE THE MINIMUM
                </div>
                <div className="text-xs text-slate-700 space-y-1">
                  <p>• Classes attended: <strong className="text-slate-900">{attendedClasses}</strong></p>
                  <p>• Total classes held: <strong className="text-slate-900">{totalClasses}</strong></p>
                  <p className="pt-2 text-sm text-emerald-900 font-bold bg-emerald-100/70 p-2.5 rounded-lg border border-emerald-200">
                    🎉 You could miss up to <span className="underline font-black text-emerald-950 text-base">{maxSkippable} more classes</span> and stay at or above 75%.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Quick stats row */}
          <div className="grid grid-cols-3 gap-3 mt-4 text-center">
            <div className="bg-white/70 rounded-xl p-2.5 border border-slate-200/60">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Attended</span>
              <span className="text-lg font-black text-slate-800">{attendedClasses}</span>
            </div>
            <div className="bg-white/70 rounded-xl p-2.5 border border-slate-200/60">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Missed</span>
              <span className="text-lg font-black text-slate-800">{totalClasses - attendedClasses}</span>
            </div>
            <div className="bg-white/70 rounded-xl p-2.5 border border-slate-200/60">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Status</span>
              <span className={`text-xs font-extrabold mt-1 inline-block ${
                currentPct >= 75 ? 'text-emerald-700' : 'text-amber-700'
              }`}>
                {currentPct >= 75 ? 'Above minimum' : 'Below minimum'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Col: Leave Request & Attendance Actions */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <h3 className="font-bold text-slate-900 text-sm">Need to request time off?</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Send your dates, reason and signed application, then check the review status.
            </p>
          </div>

          <button
            onClick={() => onNavigateTab('leave')}
            className="w-full mt-4 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-xs"
          >
            <FilePlus className="w-4 h-4" />
            Open leave applications
          </button>
        </div>
      </div>

      {/* UNIQUE FEATURE: "Can I Skip This Class?" CALCULATOR 💡 */}
      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-800/60 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Special Student Utility
              </div>
              <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
                🧮 Plan your attendance
              </h2>
              <p className="text-indigo-200/80 text-xs mt-1">
                See how missing classes may affect your attendance before making plans.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-indigo-900/60 p-2 rounded-xl border border-indigo-700/50 backdrop-blur-md">
              <span className="text-xs text-indigo-200">Current Attendance:</span>
              <span className={`text-base font-black px-2 py-0.5 rounded-lg ${
                currentPct >= 75 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}>
                {currentPct}%
              </span>
            </div>
          </div>

          {/* Interactive Calculator Slider / Selector */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            {/* Column 1: Selector buttons */}
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-wider text-indigo-300 block">
                Select Classes You Want to Miss:
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => setSkipSimCount(num)}
                    className={`py-3 rounded-xl font-black text-sm transition-all duration-150 flex flex-col items-center justify-center ${
                      skipSimCount === num
                        ? 'bg-gradient-to-b from-indigo-500 to-indigo-600 text-white ring-2 ring-indigo-300 shadow-lg scale-105'
                        : 'bg-white/10 text-indigo-200 hover:bg-white/20 border border-white/10'
                    }`}
                  >
                    <span>{num}</span>
                    <span className="text-[9px] font-normal opacity-80">{num === 1 ? 'class' : 'classes'}</span>
                  </button>
                ))}
              </div>

              <div className="bg-white/5 rounded-xl p-3 border border-white/10 text-xs text-indigo-200">
                <span className="font-semibold text-white">How attendance changes:</span>
                <p className="mt-1 text-[11px] leading-relaxed text-indigo-300/90">
                  Each missed class lowers your attendance. With a 75% minimum, you may need to attend three classes to make up for one missed class.
                </p>
              </div>
            </div>

            {/* Column 2: Live Result Card */}
            <div className="md:col-span-2 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs text-indigo-300 uppercase tracking-wider font-semibold block">
                    If you miss:
                  </span>
                  <span className="text-xl font-black text-white">
                    {skipSimCount} {skipSimCount === 1 ? 'Class' : 'Classes'}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-xs text-indigo-300 block">                  Attendance after missing classes</span>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="text-2xl font-black text-white">
                      {selectedSimulation.projectedPct}%
                    </span>
                    <span className="text-xs font-semibold text-rose-300">
                      ({selectedSimulation.delta}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Outcome Banner */}
              <div className={`mt-4 p-4 rounded-xl flex items-center gap-3 border ${
                selectedSimulation.isSafe
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
              }`}>
                {selectedSimulation.isSafe ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
                <div>
                  <p className="font-bold text-sm">
                    {selectedSimulation.isSafe 
                      ? `Above minimum: attendance would be ${selectedSimulation.projectedPct}%.`
                      : `Below minimum: attendance would be ${selectedSimulation.projectedPct}%.`
                    }
                  </p>
                  <p className="text-xs mt-0.5 opacity-90">
                    {selectedSimulation.isSafe
                      ? `After missing ${skipSimCount} classes, your attendance would be ${attendedClasses} out of ${selectedSimulation.projectedTotal} classes.`
                      : `The college minimum is 75%. Missing ${skipSimCount} classes would put you below that minimum.`
                    }
                  </p>
                </div>
              </div>

              {/* Step-by-Step Degradation Table */}
              <div className="mt-4 pt-3 border-t border-white/10">
                <span className="text-[11px] font-bold text-indigo-200 uppercase tracking-wider block mb-2">
                  Attendance after missing classes:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {skipTable.slice(0, 4).map((row) => (
                    <div 
                      key={row.missed} 
                      className={`p-2.5 rounded-lg border text-center transition ${
                        row.missed === skipSimCount 
                          ? 'bg-indigo-600/40 border-indigo-400 text-white font-bold' 
                          : 'bg-white/5 border-white/10 text-indigo-200'
                      }`}
                    >
                      <span className="text-[10px] block opacity-75">Miss {row.missed} {row.missed === 1 ? 'class' : 'classes'}</span>
                      <span className={`text-sm font-extrabold block ${row.isSafe ? 'text-white' : 'text-rose-400'}`}>
                        {row.projectedPct}% {row.isSafe ? '✓' : '❌'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Subject-Wise Attendance Breakdown Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-600" />
              Attendance by course
            </h3>
            <p className="text-xs text-slate-500">The sample college requirement is at least 75% attendance in each course.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((sub) => {
            const isLow = sub.attendance < 75.0;
            return (
              <div 
                key={sub.id} 
                className={`bg-white rounded-2xl p-5 border shadow-xs transition hover:shadow-md ${
                  isLow ? 'border-rose-200 ring-1 ring-rose-100' : 'border-slate-200/80'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700">
                      {sub.code}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm mt-1">{sub.name}</h4>
                    <span className="text-[11px] text-slate-500">{sub.faculty}</span>
                  </div>
                  <div className="text-right">
                    <span className={`text-base font-black ${isLow ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {sub.attendance}%
                    </span>
                    <span className="text-[10px] text-slate-400 block">{sub.attended}/{sub.total}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden my-3">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      isLow ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${sub.attendance}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-100">
                  <span className="text-slate-500">Minimum: 75%</span>
                  {isLow ? (
                    <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                      ⚠ Below minimum
                    </span>
                  ) : (
                    <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      Above minimum
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
