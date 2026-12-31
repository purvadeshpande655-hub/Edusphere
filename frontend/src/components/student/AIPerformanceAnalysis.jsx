import React, { useEffect, useState } from 'react';
import { 
  BrainCircuit, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Sliders, 
  Lightbulb, 
  ArrowRight, 
  Info,
  BarChart2,
  Layers,
  Activity
} from 'lucide-react';

export default function AIPerformanceAnalysis({ 
  student, 
  subjects,
  facultyView = false,
}) {
  // What-If Simulation State
  const [whatIfSessional, setWhatIfSessional] = useState(25); // out of 30
  const [whatIfAssignment, setWhatIfAssignment] = useState(9); // out of 10
  const [whatIfClassesToAttend, setWhatIfClassesToAttend] = useState(6);
  const [modelPrediction, setModelPrediction] = useState(null);
  const [whatIfPrediction, setWhatIfPrediction] = useState(null);

  // Base predicted score
  const fallbackPrediction = student.predictedInternal ?? 24.2;
  const basePrediction = modelPrediction?.predicted_internal ?? fallbackPrediction;

  const currentSubjectMarks = subjects || [];
  const averagePct = (field, maxMarks) => {
    const values = currentSubjectMarks
      .map((subject) => subject[field])
      .filter((value) => typeof value === 'number');
    if (!values.length) return 75;
    return values.reduce((sum, value) => sum + (value / maxMarks) * 100, 0) / values.length;
  };

  const modelInput = {
    attendance_pct: student.overallAttendance ?? 75,
    assignment_pct: averagePct('assignmentMarks', 10),
    sessional_pct: averagePct('unitTestMarks', 20),
    practical_pct: averagePct('practicalMarks', 25),
    co_mastery_pct: currentSubjectMarks.length
      ? currentSubjectMarks.reduce((sum, subject) => sum + subject.percentage, 0) / currentSubjectMarks.length
      : 75,
  };

  useEffect(() => {
    let cancelled = false;
    fetch('http://127.0.0.1:8000/api/predict/internal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(modelInput),
    })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Prediction unavailable')))
      .then((data) => { if (!cancelled) setModelPrediction(data); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [student.id]);

  useEffect(() => {
    if (facultyView) return undefined;

    let cancelled = false;
    fetch('http://127.0.0.1:8000/api/predict/what-if', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...modelInput,
        hypothetical_sessional_pct: (whatIfSessional / 30) * 100,
        hypothetical_assignment_pct: (whatIfAssignment / 10) * 100,
        hypothetical_attendance_boost: whatIfClassesToAttend,
      }),
    })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('What-if unavailable')))
      .then((data) => { if (!cancelled) setWhatIfPrediction(data); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [student.id, facultyView, whatIfSessional, whatIfAssignment, whatIfClassesToAttend]);

  const simulatedInternal = whatIfPrediction?.new_predicted_internal
    ?? basePrediction;
  const scoreChange = Number((simulatedInternal - basePrediction).toFixed(1));

  // Projected grade
  let projectedGrade = "A";
  if (simulatedInternal >= 27.5) projectedGrade = "A+";
  else if (simulatedInternal >= 24) projectedGrade = "A";
  else if (simulatedInternal >= 21) projectedGrade = "B+";
  else projectedGrade = "B";

  const rankedSubjects = [...subjects].sort((a, b) => b.percentage - a.percentage);
  const strongestSubjects = rankedSubjects.slice(0, 2);
  const subjectsNeedingSupport = rankedSubjects.slice(-2).reverse();
  const focusSubject = subjectsNeedingSupport[0];
  const nextFocusSubject = subjectsNeedingSupport[1];
  const classesNeededForAttendance = student.overallAttendance < 75
    ? Math.ceil((0.75 * student.totalClassesHeld - student.classesAttended) / 0.25)
    : 0;
  const shapAttributions = subjects.map((subject) => ({
    feature: subject.name,
    impact: subject.percentage >= 75 ? "On track" : "Needs focus",
    type: subject.percentage >= 75 ? "positive" : "negative",
    percentage: `${subject.percentage}%`,
    comment: `${subject.grade} grade · ${subject.faculty}`,
  }));

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {facultyView ? `${student.name}'s progress and score estimate` : 'Your progress and score estimate'}
            </h1>
            <p className="text-xs text-indigo-200/90 max-w-xl leading-relaxed">
              {facultyView
                ? 'Read-only overview of this student’s sample course progress and score estimate.'
                : 'Check your sample seventh-semester grades and see how test marks or attendance could affect your results.'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center shrink-0">
            <span className="text-[11px] font-bold text-purple-200 uppercase tracking-wider block">
              Estimated internal marks · sample
            </span>
            <div className="flex items-baseline justify-center gap-1 mt-1">
              <span className="text-3xl font-black text-amber-300">{basePrediction}</span>
              <span className="text-sm text-purple-200 font-semibold">/ 30.0</span>
            </div>
            <span className="text-[10px] text-emerald-300 font-bold block mt-0.5">
              Sample estimate · not official
            </span>
          </div>
        </div>
      </div>

      {/* Student progress overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Strong Subjects Card */}
        <div className="bg-white rounded-2xl p-6 border border-emerald-200/80 shadow-xs">
          <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-base mb-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Strong Subjects & High Attainment
          </div>
          <div className="space-y-3">
            <p className="text-xs text-slate-500 mb-4">
              {facultyView
                ? `${student.name}'s strongest current course progress:`
                : 'Your strongest current course progress:'}
            </p>
            {strongestSubjects.map((subject) => (
              <div key={subject.code} className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center justify-between gap-3">
                <div>
                  <span className="font-bold text-slate-900 text-sm block">{subject.name}</span>
                  <span className="text-xs text-slate-600">{subject.faculty} · Grade {subject.grade}</span>
                </div>
                <span className="text-xs font-black text-emerald-700 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
                  {subject.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Needs Improvement Card */}
        <div className="bg-white rounded-2xl p-6 border border-rose-200/80 shadow-xs">
          <div className="flex items-center gap-2 text-rose-700 font-extrabold text-base mb-3">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            Needs Targeted Improvement
          </div>
          <div className="space-y-3">
            <p className="text-xs text-slate-500 mb-4">
              {facultyView
                ? `Courses needing support in ${student.name}'s record:`
                : 'Your current lower-progress courses to prioritize:'}
            </p>
            {subjectsNeedingSupport.map((subject) => (
              <div key={subject.code} className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 flex items-center justify-between gap-3">
                <div>
                  <span className="font-black text-slate-900 text-sm block">{subject.name}</span>
                  <span className="text-xs font-semibold text-rose-700">{subject.faculty} · Grade {subject.grade}</span>
                </div>
                <span className="text-xs font-black text-rose-700 bg-white px-2.5 py-1 rounded-lg border border-rose-200">
                  {subject.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Course-by-course progress */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              Course Progress Breakdown
            </h3>
            <p className="text-xs text-slate-500">
              Sample course progress and faculty for this student profile:
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 font-semibold text-emerald-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> On track
            </span>
            <span className="flex items-center gap-1 font-semibold text-rose-600">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Needs focus
            </span>
          </div>
        </div>

        {/* Explainability Summary Callout */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-xs text-slate-700 leading-relaxed font-medium">
          <span className="font-bold text-slate-900">Sample progress summary: </span>
          Course percentages are example values for this profile, not official academic records.
        </div>

        {/* Attribution Waterfall Rows */}
        <div className="space-y-3">
          {shapAttributions.map((attr, idx) => (
            <div key={idx} className="p-3.5 rounded-xl border border-slate-100 bg-white hover:bg-slate-50/60 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="font-bold text-slate-900 text-xs block">{attr.feature}</span>
                <span className="text-[11px] text-slate-500">{attr.comment}</span>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <span className="text-xs font-semibold text-slate-400">Score: {attr.percentage}</span>
                <span className={`px-3 py-1 rounded-lg text-xs font-black ${
                  attr.type === 'positive' 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}>
                  {attr.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!facultyView && (
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-800/60 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30 mb-2">
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              Try different scores
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              See how your choices may affect your marks
            </h2>
            <p className="text-xs text-indigo-200/80 mt-1">
              Adjust the sliders to explore how a test score, assignment marks and class attendance could change your sample result.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/15 text-right">
            <span className="text-[11px] text-indigo-300 block">Starting estimate:</span>
            <span className="text-xl font-black text-white">{basePrediction} / 30</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          
          {/* Sliders Area (2 Cols) */}
          <div className="lg:col-span-2 space-y-5">
            
            {/* Slider 1: Next Sessional Marks */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-indigo-200">Test marks (out of 30):</span>
                <span className="font-black text-amber-300 text-sm">{whatIfSessional} / 30</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="30" 
                step="1"
                value={whatIfSessional} 
                onChange={(e) => setWhatIfSessional(Number(e.target.value))}
                className="w-full h-2 bg-indigo-950/80 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
              <div className="flex justify-between text-[10px] text-indigo-300/60">
                <span>10 (Minimum)</span>
                <span>20 (Average)</span>
                <span>30 (Full Marks)</span>
              </div>
            </div>

            {/* Slider 2: Upcoming Assignment Submission */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-indigo-200">Assignment marks (out of 10):</span>
                <span className="font-black text-amber-300 text-sm">{whatIfAssignment} / 10</span>
              </div>
              <input 
                type="range" 
                min="4" 
                max="10" 
                step="0.5"
                value={whatIfAssignment} 
                onChange={(e) => setWhatIfAssignment(Number(e.target.value))}
                className="w-full h-2 bg-indigo-950/80 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
            </div>

            {/* Slider 3: Attending Next Classes */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-indigo-200">Classes you plan to attend:</span>
                <span className="font-black text-emerald-300 text-sm">+{whatIfClassesToAttend} Classes</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="12" 
                step="1"
                value={whatIfClassesToAttend} 
                onChange={(e) => setWhatIfClassesToAttend(Number(e.target.value))}
                className="w-full h-2 bg-indigo-950/80 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

          </div>

          {/* Real-Time Simulated Output Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 text-center space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-200 block">
              Estimated internal marks
            </span>
            
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-4xl font-black text-white">{simulatedInternal}</span>
              <span className="text-sm font-semibold text-indigo-200">/ 30.0</span>
            </div>

            <div className="inline-block px-3 py-1 rounded-full text-xs font-black bg-indigo-500/30 text-emerald-300 border border-emerald-400/30">
              {scoreChange >= 0 ? `+${scoreChange}` : scoreChange} pts change
            </div>

            <div className="pt-3 border-t border-white/10 text-xs text-indigo-200 space-y-1">
              <p>Estimated course grade: <strong className="text-amber-300 text-sm">{projectedGrade}</strong></p>
              <p className="text-[11px] text-indigo-300/80">
                {scoreChange > 0 
                  ? "✓ Achievable target! Submitting assignments and attending 6 classes lifts grade to A/A+." 
                  : "A higher test score may improve your overall semester average."}
              </p>
            </div>
          </div>

        </div>
        </div>
      )}

      {/* AI RECOMMENDATION ENGINE CARDS */}
      {!facultyView && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-amber-500" />
          Study suggestions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 flex flex-col justify-between">
            <div>
              <span className="font-black text-indigo-900 block mb-1">
                1. Focus on {focusSubject?.name || "your courses"}
              </span>
              <p className="text-slate-600 leading-relaxed">
                Current progress is {focusSubject?.percentage ?? 0}% ({focusSubject?.grade || "-"}). Review the course topics and contact {focusSubject?.faculty || "your course faculty"} for support.
              </p>
            </div>
            <span className="text-[10px] font-bold text-indigo-600 mt-3 block">High Impact • Quick Win</span>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-100 flex flex-col justify-between">
            <div>
              <span className="font-black text-amber-900 block mb-1">2. Maintain attendance</span>
              <p className="text-slate-600 leading-relaxed">
                {student.overallAttendance >= 75
                  ? `Your overall attendance is ${student.overallAttendance}%. Keep attending classes to maintain the required 75% threshold.`
                  : `Your overall attendance is ${student.overallAttendance}%. Attend the next ${classesNeededForAttendance} classes without absence to reach 75%.`}
              </p>
            </div>
            <span className="text-[10px] font-bold text-amber-700 mt-3 block">Regulatory Compliance</span>
          </div>

          <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-100 flex flex-col justify-between">
            <div>
              <span className="font-black text-purple-900 block mb-1">
                3. Review {nextFocusSubject?.name || "course progress"}
              </span>
              <p className="text-slate-600 leading-relaxed">
                {nextFocusSubject
                  ? `${nextFocusSubject.percentage}% progress (${nextFocusSubject.grade}). Revisit recent material and ask ${nextFocusSubject.faculty} about any topics that need clarification.`
                  : "Review your course progress and ask your instructors about topics that need clarification."}
              </p>
            </div>
            <span className="text-[10px] font-bold text-purple-700 mt-3 block">Outcome Mastery</span>
          </div>
        </div>
      </div>
      )}

    </div>
  );
}
