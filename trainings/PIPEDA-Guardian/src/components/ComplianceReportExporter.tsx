import React from 'react';
import { UserProgress } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Download, Printer, ShieldCheck, Award, FileCheck } from 'lucide-react';

interface ComplianceReportExporterProps {
  progress: UserProgress;
}

export const ComplianceReportExporter: React.FC<ComplianceReportExporterProps> = ({ progress }) => {
  const handlePrint = () => {
    soundEffects.playPop();
    window.print();
  };

  const handleExportJson = () => {
    soundEffects.playPop();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      app: "PIPEDA Guardian Training Simulator",
      userName: progress.userName,
      completedChapters: progress.completedChapters,
      score: progress.score,
      timeSpentMinutes: Math.round(progress.timeSpentSeconds / 60),
      unlockedBadges: progress.unlockedBadges,
      examScore: progress.examScore,
      issuedAt: new Date().toISOString()
    }, null, 2));

    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `pipeda_training_transcript_${progress.userName.toLowerCase().replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
      
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-black pb-4">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-300 text-black p-2.5 rounded-xl border-2 border-black text-2xl font-black">
            📜
          </div>
          <div>
            <h3 className="text-xl font-black text-black">
              Corporate Compliance Audit Transcript Exporter
            </h3>
            <p className="text-xs font-bold text-gray-700">
              Download or print verifiable employee training records for internal compliance auditing.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-cyan-300 hover:bg-cyan-400 text-black border-2 border-black px-3 py-1.5 rounded-xl font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Printer className="w-4 h-4" />
            <span>Print Official Transcript</span>
          </button>

          <button
            onClick={handleExportJson}
            className="flex items-center gap-1.5 bg-emerald-300 hover:bg-emerald-400 text-black border-2 border-black px-3 py-1.5 rounded-xl font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Download className="w-4 h-4" />
            <span>Export Audit JSON</span>
          </button>
        </div>
      </div>

      <div className="bg-amber-50 p-4 rounded-2xl border-2 border-black grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold">
        <div>
          <span className="text-gray-600 block text-[10px] uppercase font-mono">Trainee Name</span>
          <span className="text-black text-sm font-black">{progress.userName}</span>
        </div>
        <div>
          <span className="text-gray-600 block text-[10px] uppercase font-mono">Time Recorded</span>
          <span className="text-black text-sm font-black">{Math.floor(progress.timeSpentSeconds / 60)} Minutes</span>
        </div>
        <div>
          <span className="text-gray-600 block text-[10px] uppercase font-mono">Episodes Cleared</span>
          <span className="text-black text-sm font-black">{progress.completedChapters.length} / 6 Episodes</span>
        </div>
        <div>
          <span className="text-gray-600 block text-[10px] uppercase font-mono">Exam Status</span>
          <span className="text-black text-sm font-black">
            {progress.examScore ? (progress.examScore.passed ? 'PASSED (CPO Certified)' : 'FAILED') : 'Pending Exam'}
          </span>
        </div>
      </div>

    </div>
  );
};
