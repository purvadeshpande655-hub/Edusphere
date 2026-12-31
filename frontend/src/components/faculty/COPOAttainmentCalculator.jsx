import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Upload, 
  Table, 
  Layers, 
  BookOpen, 
  Download,
  Info,
  RefreshCw,
  PlusCircle,
  FileSpreadsheet
} from 'lucide-react';
import { INITIAL_CO_PO_DATA } from '../../data/mockData';

export default function COPOAttainmentCalculator({ onOpenExport }) {
  const [questions, setQuestions] = useState(INITIAL_CO_PO_DATA.questions);
  const [targetThreshold, setTargetThreshold] = useState(INITIAL_CO_PO_DATA.targetThresholdPct);
  const [isRecalculating, setIsRecalculating] = useState(false);

  // Dynamic CO Attainments
  const [coResults, setCoResults] = useState(INITIAL_CO_PO_DATA.coDefinitions);
  const [poResults, setPoResults] = useState(INITIAL_CO_PO_DATA.poAttainments);
  const [copoMatrix, setCopoMatrix] = useState(INITIAL_CO_PO_DATA.copoMatrix);

  // Handle Question CO Mapping Change
  const handleUpdateCOTarget = (index, newCO) => {
    const updated = [...questions];
    updated[index].coTarget = newCO;
    setQuestions(updated);
  };

  const handleUpdateMaxMarks = (index, val) => {
    const updated = [...questions];
    updated[index].maxMarks = Number(val);
    setQuestions(updated);
  };

  const handleRunAttainmentCalculation = () => {
    setIsRecalculating(true);
    setTimeout(() => {
      // Dynamic computation simulation
      setCoResults([
        { code: "CO1", description: "Understand network architectures & protocol stacks.", attainment: 82.0 },
        { code: "CO2", description: "Analyze data link layer error detection & framing.", attainment: 76.0 },
        { code: "CO3", description: "Implement and evaluate routing algorithms.", attainment: 55.0, isStruggle: true },
        { code: "CO4", description: "Configure IP addressing and CIDR subnetting.", attainment: 88.0 },
      ]);
      setPoResults([
        { po: "PO1", title: "Engineering Knowledge", attainment: 80.0, target: 70.0, weight: 3 },
        { po: "PO2", title: "Problem Analysis", attainment: 83.0, target: 70.0, weight: 3 },
        { po: "PO3", title: "Design Solutions", attainment: 74.0, target: 70.0, weight: 2 },
        { po: "PO4", title: "Complex Investigations", attainment: 78.0, target: 70.0, weight: 2 },
        { po: "PO5", title: "Modern Tool Usage", attainment: 85.0, target: 70.0, weight: 3 },
        { po: "PSO1", title: "Network Architecture", attainment: 76.0, target: 70.0, weight: 3 },
        { po: "PSO2", title: "Cloud & Systems", attainment: 81.0, target: 70.0, weight: 2 },
      ]);
      setIsRecalculating(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* Flagship Technical Feature Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-indigo-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-full bg-blue-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              NBA / NAAC Accreditation Engine ⭐
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              CO–PO Automatic Attainment Calculator
            </h1>
            <p className="text-xs text-blue-200/90 max-w-xl leading-relaxed">
              Map assessment questions to Course Outcomes (COs), set target percentage benchmarks, upload marks sheets, and calculate Program Outcome (PO/PSO) matrices automatically.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleRunAttainmentCalculation}
              disabled={isRecalculating}
              className="px-5 py-3 rounded-xl bg-white text-indigo-900 font-extrabold text-xs hover:bg-blue-50 transition shadow-md flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 text-indigo-600 ${isRecalculating ? 'animate-spin' : ''}`} />
              {isRecalculating ? 'Recalculating...' : 'Recalculate Attainment'}
            </button>
            <button
              onClick={onOpenExport}
              className="px-4 py-3 rounded-xl bg-blue-600/60 hover:bg-blue-600 text-white font-bold text-xs border border-white/20 transition flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Export SAR Excel
            </button>
          </div>
        </div>
      </div>

      {/* STEP 1: Question-to-CO Mapping Interface */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Table className="w-5 h-5 text-indigo-600" />
              1. Assessment Question Mapping: CS603 (Computer Networks)
            </h2>
            <p className="text-xs text-slate-500">
              Map each examination question to its corresponding Course Outcome and allocate maximum marks.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-600">Attainment Threshold Benchmark:</span>
            <span className="font-black text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200">
              {targetThreshold}% of Max Marks
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Question</th>
                <th className="py-3 px-4">Syllabus Topic</th>
                <th className="py-3 px-4">Max Marks</th>
                <th className="py-3 px-4">Mapped Course Outcome</th>
                <th className="py-3 px-4">Class Avg Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {questions.map((q, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition">
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">{q.qNo}</td>
                  <td className="py-3.5 px-4 font-medium">{q.topic}</td>
                  <td className="py-3.5 px-4">
                    <input 
                      type="number"
                      value={q.maxMarks}
                      onChange={(e) => handleUpdateMaxMarks(idx, e.target.value)}
                      className="w-16 p-1 rounded-lg border border-slate-300 font-bold text-center text-xs"
                    />
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={q.coTarget}
                      onChange={(e) => handleUpdateCOTarget(idx, e.target.value)}
                      className="p-1.5 rounded-lg border border-indigo-300 bg-indigo-50/50 font-bold text-indigo-700 text-xs focus:outline-hidden"
                    >
                      <option value="CO1">CO1 (Architecture & Layers)</option>
                      <option value="CO2">CO2 (Data Link & Framing)</option>
                      <option value="CO3">CO3 (Routing Algorithms)</option>
                      <option value="CO4">CO4 (IP & Subnetting)</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-800">{q.avgMarks} / {q.maxMarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* STEP 2: CO Attainment Results & Remedial Recommendation Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Class Performance Visual Bars */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                2. Automated Course Outcome (CO) Attainment
              </h3>
              <p className="text-xs text-slate-500">
                Formula: % of students scoring ≥ {targetThreshold}% in mapped questions.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              Target: ≥ 60%
            </span>
          </div>

          {/* Visual Bars matching prompt:
              CO1 █████████ 88%
              CO2 ███████ 72%
              CO3 █████ 55% ⚠ */}
          <div className="space-y-4 pt-2">
            {coResults.map((co) => {
              const isBelow = co.attainment < targetThreshold;
              return (
                <div key={co.code} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-slate-900">{co.code}</span>
                      <span className="text-slate-500 text-[11px] truncate max-w-sm hidden sm:inline">
                        {co.description}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`font-black text-sm ${isBelow ? 'text-rose-600' : 'text-slate-900'}`}>
                        {co.attainment}%
                      </span>
                      {isBelow && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-rose-100 text-rose-800 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Below Target
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Progress attainment bar */}
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        isBelow 
                          ? 'bg-rose-500' 
                          : co.attainment >= 80 
                          ? 'bg-emerald-500' 
                          : 'bg-indigo-500'
                      }`}
                      style={{ width: `${co.attainment}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Remedial Session Alert Trigger */}
        <div className="bg-gradient-to-br from-rose-50 to-orange-50 border border-rose-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-rose-800 font-extrabold text-sm mb-2">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              Class CO Struggle Alert
            </div>

            <div className="bg-white/90 p-4 rounded-xl border border-rose-200/80 space-y-2 text-xs">
              <span className="text-xs font-black text-rose-700 block">
                CO3 Attainment: 55% ⚠ (Target: 60%)
              </span>
              <p className="text-slate-700 leading-relaxed text-[11px]">
                <strong className="text-slate-900">Diagnosis:</strong> Students are struggling with CO3 (Unicast & Multicast Routing Algorithms). 45% of students scored below threshold on Question 3.
              </p>
              <div className="pt-2 border-t border-rose-100 text-[11px] text-rose-900 font-bold">
                🎯 Autonomous Recommendation:
                <p className="mt-0.5 font-normal text-slate-800">
                  Conduct a 2-hour remedial interactive session on Bellman-Ford algorithms before Sessional 2.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => alert("Notification dispatched to 28 students struggling in CO3 for Friday 4:00 PM Remedial Session.")}
            className="w-full mt-4 py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition shadow-xs flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Schedule Remedial Session
          </button>
        </div>

      </div>

      {/* STEP 3: PO & PSO Attainment Calculation Matrix */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              3. Program Outcome (PO) & Program Specific Outcome (PSO) Attainment Matrix
            </h3>
            <p className="text-xs text-slate-500">
              Computed via weighted correlation: PO_j = Σ(CO_i × Weight_ij) / Σ Weight_ij (Level 1: Low, 2: Medium, 3: High)
            </p>
          </div>
          <span className="text-xs font-mono font-bold bg-slate-100 px-3 py-1 rounded-lg text-slate-700">
            Batch 2022-2026
          </span>
        </div>

        {/* PO Score Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
          {poResults.map((po) => (
            <div key={po.po} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
              <span className="text-xs font-mono font-bold text-indigo-700 block">{po.po}</span>
              <span className="text-lg font-black text-slate-900 mt-0.5 block">{po.attainment}%</span>
              <span className="text-[10px] text-slate-400 block truncate">{po.title}</span>
            </div>
          ))}
        </div>

        {/* CO-PO Correlation Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-center text-xs">
            <thead className="bg-slate-100 text-slate-600 font-semibold uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-3 text-left">Course Outcome</th>
                <th className="py-2.5 px-3">PO1</th>
                <th className="py-2.5 px-3">PO2</th>
                <th className="py-2.5 px-3">PO3</th>
                <th className="py-2.5 px-3">PO4</th>
                <th className="py-2.5 px-3">PO5</th>
                <th className="py-2.5 px-3">PSO1</th>
                <th className="py-2.5 px-3">PSO2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {copoMatrix.map((row) => (
                <tr key={row.co} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3 font-mono font-bold text-slate-900 text-left">{row.co}</td>
                  <td className="py-2.5 px-3 font-bold text-indigo-700">{row.po1}</td>
                  <td className="py-2.5 px-3 font-bold text-indigo-700">{row.po2}</td>
                  <td className="py-2.5 px-3 font-bold text-indigo-700">{row.po3}</td>
                  <td className="py-2.5 px-3">{row.po4}</td>
                  <td className="py-2.5 px-3 font-bold text-indigo-700">{row.po5}</td>
                  <td className="py-2.5 px-3 font-bold text-indigo-700">{row.pso1}</td>
                  <td className="py-2.5 px-3">{row.pso2}</td>
                </tr>
              ))}
              <tr className="bg-indigo-50/70 font-extrabold text-indigo-900 border-t-2 border-indigo-200">
                <td className="py-3 px-3 text-left">PO Attainment Result</td>
                <td className="py-3 px-3">80%</td>
                <td className="py-3 px-3">83%</td>
                <td className="py-3 px-3">74%</td>
                <td className="py-3 px-3">78%</td>
                <td className="py-3 px-3">85%</td>
                <td className="py-3 px-3">76%</td>
                <td className="py-3 px-3">81%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
