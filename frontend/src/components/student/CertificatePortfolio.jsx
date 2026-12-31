import React, { useState } from 'react';
import { 
  Award, 
  Upload, 
  Scan, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  FileText, 
  Filter, 
  Eye, 
  ExternalLink,
  Bot
} from 'lucide-react';
import { DEMO_CERTIFICATES_FOR_OCR } from '../../data/mockData';

export default function CertificatePortfolio({ 
  certificates, 
  onAddCertificate,
  readOnly = false,
}) {
  const [certList, setCertList] = useState(certificates);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState(null);
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);

  const categories = [
    'All',
    'Technical',
    'Internship',
    'Research',
    'Sports',
    'Cultural',
    'Social Work',
    'Leadership'
  ];

  const filteredCerts = activeCategory === 'All' 
    ? certList 
    : certList.filter(c => c.category === activeCategory);

  const handleStartOCRScan = () => {
    setIsScanning(true);
    setScannedResult(null);

    // Simulate OCR processing with scanning laser animation
    setTimeout(() => {
      const preset = DEMO_CERTIFICATES_FOR_OCR[selectedPresetIndex];
      setScannedResult(preset);
      setIsScanning(false);
    }, 1500);
  };

  const handleSaveScannedCertificate = () => {
    if (!scannedResult) return;

    const newCert = {
      id: Date.now(),
      title: scannedResult.title,
      category: scannedResult.category,
      extractedName: scannedResult.extractedName,
      extractedOrg: scannedResult.extractedOrg,
      extractedDate: scannedResult.extractedDate,
      status: 'Pending',
      verifiedBy: null,
      facultyRemarks: 'Awaiting autonomous departmental verification.',
      fileUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
      ocrConfidence: scannedResult.ocrConfidence,
      badgeColor: 'indigo',
    };

    const updated = [newCert, ...certList];
    setCertList(updated);
    if (onAddCertificate) onAddCertificate(newCert);
    setShowUploadModal(false);
    setScannedResult(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & OCR Highlight Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
              <Bot className="w-3.5 h-3.5 text-indigo-400" />
              Your certificate collection
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Your certificates and achievements
            </h1>
            <p className="text-xs text-indigo-200/90 max-w-xl leading-relaxed">
              Keep your certificates in one place. The reader uses sample certificate details; uploads are not sent to college staff.
            </p>
          </div>

          {!readOnly && <button
            onClick={() => {
              setShowUploadModal(true);
              setScannedResult(null);
            }}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-extrabold text-xs shadow-lg shadow-indigo-500/30 transition flex items-center gap-2 shrink-0"
          >
            <Scan className="w-4 h-4" />
            Add a certificate
          </button>}
        </div>

        {/* OCR Architecture Flow Ribbon */}
        <div className="mt-6 pt-5 border-t border-white/10 hidden sm:flex items-center justify-between text-[11px] text-indigo-200">
          <div className="flex items-center gap-2 font-medium">
            <span className="w-5 h-5 rounded-full bg-indigo-500/30 flex items-center justify-center text-xs font-bold text-white">1</span>
            Student Uploads
          </div>
          <span className="text-indigo-400">→</span>
          <div className="flex items-center gap-2 font-medium">
            <span className="w-5 h-5 rounded-full bg-indigo-500/30 flex items-center justify-center text-xs font-bold text-white">2</span>
            Read certificate details
          </div>
          <span className="text-indigo-400">→</span>
          <div className="flex items-center gap-2 font-medium">
            <span className="w-5 h-5 rounded-full bg-indigo-500/30 flex items-center justify-center text-xs font-bold text-white">3</span>
            Name & Org Detected
          </div>
          <span className="text-indigo-400">→</span>
          <div className="flex items-center gap-2 font-medium">
            <span className="w-5 h-5 rounded-full bg-indigo-500/30 flex items-center justify-center text-xs font-bold text-white">4</span>
            Auto Categorization
          </div>
          <span className="text-indigo-400">→</span>
          <div className="flex items-center gap-2 font-bold text-emerald-300">
            <span className="w-5 h-5 rounded-full bg-emerald-500/40 flex items-center justify-center text-xs font-bold text-emerald-200">5</span>
            Faculty Verifies
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-1 mr-2" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Verified / Pending Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCerts.map((cert) => {
          const isVerified = cert.status === 'Verified';
          return (
            <div 
              key={cert.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {cert.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mt-2">
                      {cert.title}
                    </h3>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-xs font-black flex items-center gap-1 shrink-0 ${
                    isVerified 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {isVerified ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                    {cert.status}
                  </span>
                </div>

                {/* Extracted Metadata Box */}
                <div className="mt-4 bg-slate-50 rounded-xl p-3.5 border border-slate-100 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Student Name:</span>
                    <span className="font-bold text-slate-800">{cert.extractedName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Issuing Authority:</span>
                    <span className="font-semibold text-slate-800 line-clamp-1 text-right">{cert.extractedOrg}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Issue Date:</span>
                    <span className="font-medium text-slate-700">{cert.extractedDate}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200/60 text-[10px]">
                    <span className="text-slate-400">Reading match:</span>
                    <span className="font-mono font-bold text-emerald-600">{cert.ocrConfidence || '98.5%'}</span>
                  </div>
                </div>

                {/* Faculty Remarks */}
                {cert.facultyRemarks && (
                  <p className="mt-3 text-[11px] text-slate-500 italic bg-white p-2 rounded-lg border border-slate-100">
                    "{cert.facultyRemarks}"
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px]">
                  {isVerified ? `Verified by ${cert.verifiedBy}` : 'Pending Faculty Review'}
                </span>

                <a 
                  href={cert.fileUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="font-bold text-indigo-600 hover:underline flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View Certificate
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* OCR UPLOAD & SCAN MODAL */}
      {!readOnly && showUploadModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-base">
                  Sample certificate reader
                </h3>
              </div>
              <button 
                onClick={() => setShowUploadModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <p className="text-slate-500">
                Choose a sample certificate to see how its details are read.
              </p>

              {/* Preset Certificate Chooser */}
              <div className="space-y-2">
                <label className="font-bold text-slate-700 block">Select Sample Credential:</label>
                <div className="space-y-2">
                  {DEMO_CERTIFICATES_FOR_OCR.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedPresetIndex(idx);
                        setScannedResult(null);
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition ${
                        selectedPresetIndex === idx
                          ? 'border-indigo-600 bg-indigo-50/50 shadow-xs'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{preset.title}</span>
                        <span className="text-[10px] font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-600">{preset.category}</span>
                      </div>
                      <span className="text-[11px] text-slate-500 block mt-0.5">{preset.extractedOrg}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Scanning visual box */}
              <div className="relative border-2 border-dashed border-indigo-200 rounded-2xl p-6 bg-slate-900 text-white text-center overflow-hidden">
                {isScanning && (
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-emerald-400 to-indigo-500 shadow-[0_0_15px_#10b981] animate-bounce top-1/2"></div>
                )}

                <div className="relative z-10 space-y-2">
                  <Scan className={`w-8 h-8 mx-auto text-indigo-400 ${isScanning ? 'animate-pulse' : ''}`} />
                  <p className="font-mono text-xs text-indigo-200">
                    {isScanning 
                      ? 'Reading certificate details…'
                      : 'Sample certificate ready'}
                  </p>
                  <p className="text-[10px] text-slate-400 max-w-xs mx-auto italic">
                    "{DEMO_CERTIFICATES_FOR_OCR[selectedPresetIndex].previewText}"
                  </p>
                </div>
              </div>

              {/* Scanned result card */}
              {scannedResult && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Certificate details found
                    </span>
                    <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                      Confidence: {scannedResult.ocrConfidence}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="bg-white/80 p-2 rounded-lg border border-emerald-100">
                      <span className="text-slate-400 block text-[10px]">Detected Name:</span>
                      <strong className="text-slate-900">{scannedResult.extractedName}</strong>
                    </div>
                    <div className="bg-white/80 p-2 rounded-lg border border-emerald-100">
                      <span className="text-slate-400 block text-[10px]">Detected Category:</span>
                      <strong className="text-indigo-700">{scannedResult.category}</strong>
                    </div>
                    <div className="col-span-2 bg-white/80 p-2 rounded-lg border border-emerald-100">
                      <span className="text-slate-400 block text-[10px]">Issuing Organization:</span>
                      <strong className="text-slate-900">{scannedResult.extractedOrg}</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold transition"
                >
                  Close
                </button>

                {!scannedResult ? (
                  <button
                    type="button"
                    onClick={handleStartOCRScan}
                    disabled={isScanning}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
                  >
                    {isScanning ? 'Reading…' : 'Read certificate details'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSaveScannedCertificate}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Save certificate
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
