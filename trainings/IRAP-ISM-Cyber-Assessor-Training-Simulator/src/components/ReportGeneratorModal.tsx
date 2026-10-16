import React, { useState } from 'react';
import { UserProgress } from '../types';
import { FileCheck, Download, Printer, Shield, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface ReportGeneratorModalProps {
  progress: UserProgress;
  onClose: () => void;
}

export const ReportGeneratorModal: React.FC<ReportGeneratorModalProps> = ({ progress, onClose }) => {
  const [systemName, setSystemName] = useState('GovCloud Canberra Edge Node');
  const [agencyName, setAgencyName] = useState('Department of Home Affairs & Cyber Security');
  const [systemClassification, setSystemClassification] = useState<'PROTECTED' | 'OFFICIAL: Sensitive' | 'SECRET'>('PROTECTED');
  const [assessmentPhase, setAssessmentPhase] = useState<'Phase 1: Architecture Review' | 'Phase 2: Technical Control Assessment'>('Phase 2: Technical Control Assessment');
  const [executiveSummary, setExecutiveSummary] = useState(
    'The IRAP Security Assessment evaluated the cloud infrastructure against the Australian Government Information Security Manual (ISM) and Essential Eight Maturity Level 2 requirements. Key strengths include robust MFA implementation and Centralized Log Management. Minor findings relate to delayed operating system patch windows.'
  );

  const handlePrint = () => {
    soundFx.playClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white comic-border-lg rounded-3xl max-w-4xl w-full p-6 md:p-8 relative shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 border-2 border-slate-900 flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-slate-900 text-amber-400 rounded">
                Official IRAP Deliverable Tool
              </span>
              <h2 className="text-xl font-black text-slate-900">Security Assessment Report (SAR) Generator</h2>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Configuration Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-slate-50 p-4 rounded-2xl border-2 border-slate-900">
          <div>
            <label className="block text-xs font-black text-slate-900 uppercase mb-1">Target System Name:</label>
            <input
              type="text"
              value={systemName}
              onChange={(e) => setSystemName(e.target.value)}
              className="w-full p-2 bg-white border-2 border-slate-900 rounded-xl text-xs font-bold focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-slate-900 uppercase mb-1">Agency / Customer Name:</label>
            <input
              type="text"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              className="w-full p-2 bg-white border-2 border-slate-900 rounded-xl text-xs font-bold focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-slate-900 uppercase mb-1">Target Classification:</label>
            <select
              value={systemClassification}
              onChange={(e) => setSystemClassification(e.target.value as 'PROTECTED' | 'OFFICIAL: Sensitive' | 'SECRET')}
              className="w-full p-2 bg-white border-2 border-slate-900 rounded-xl text-xs font-bold focus:outline-none focus:border-amber-500"
            >
              <option value="OFFICIAL: Sensitive">OFFICIAL: Sensitive</option>
              <option value="PROTECTED">PROTECTED</option>
              <option value="SECRET">SECRET</option>
            </select>
          </div>
        </div>

        {/* Executive Summary Input */}
        <div className="mb-6">
          <label className="block text-xs font-black text-slate-900 uppercase mb-1">Assessor Executive Summary:</label>
          <textarea
            value={executiveSummary}
            onChange={(e) => setExecutiveSummary(e.target.value)}
            rows={3}
            className="w-full p-3 bg-slate-50 border-2 border-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Document Preview Document Sheet */}
        <div className="border-4 border-slate-900 rounded-2xl p-6 bg-amber-50/40 relative shadow-inner mb-6">
          <div className="text-center border-b-2 border-slate-300 pb-4 mb-4">
            <div className="inline-block px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs uppercase rounded border-2 border-slate-900 mb-2">
              AUSTRALIAN INFOSEC REGISTERED ASSESSOR PROGRAM (IRAP)
            </div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
              SECURITY ASSESSMENT REPORT (SAR)
            </h3>
            <p className="text-xs font-bold text-slate-600">
              System: <span className="text-slate-900">{systemName}</span> | Agency: <span className="text-slate-900">{agencyName}</span>
            </p>
            <p className="text-[11px] font-mono text-slate-500 mt-1">
              Assessor: {progress.userName} ({progress.userRole}) | Classification: <strong className="text-emerald-700">{systemClassification}</strong>
            </p>
          </div>

          <div className="space-y-4 text-xs text-slate-800">
            <div>
              <h4 className="font-black text-slate-900 uppercase mb-1 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-amber-600" />
                1. Executive Summary & Assessment Scope
              </h4>
              <p className="bg-white p-3 rounded-xl border border-slate-300 leading-relaxed font-medium">{executiveSummary}</p>
            </div>

            <div>
              <h4 className="font-black text-slate-900 uppercase mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                2. Essential Eight Maturity Assessment Matrix
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {Object.entries(progress.e8Scores).map(([control, level]) => (
                  <div key={control} className="bg-white p-2 rounded-lg border border-slate-300 text-[11px]">
                    <div className="font-bold text-slate-900 truncate">{control}</div>
                    <div className="text-amber-600 font-black">{level}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-black text-slate-900 uppercase mb-1 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                3. Assessor Simulation Score & Readiness
              </h4>
              <div className="bg-white p-3 rounded-xl border border-slate-300 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-700">Simulator Audit Score:</span>
                  <span className="ml-2 font-black text-slate-900 text-sm">{progress.totalScore} XP</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700">Completed Modules:</span>
                  <span className="ml-2 font-black text-slate-900 text-sm">{progress.completedChapters.length} / 6 Chapters</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700">Exam Certification Status:</span>
                  <span className={`ml-2 font-black text-xs px-2 py-0.5 rounded ${progress.examCompleted ? 'bg-emerald-200 text-emerald-900' : 'bg-slate-200 text-slate-700'}`}>
                    {progress.examCompleted ? `PASSED (${progress.examScore}%)` : 'In Training'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-end">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save Official Report PDF</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl border-2 border-slate-900 cursor-pointer"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};
