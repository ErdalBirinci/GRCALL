import React from 'react';
import { GameState } from '../types';
import { X, Download, FileJson, FileSpreadsheet } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameState: GameState;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({ isOpen, onClose, gameState }) => {
  if (!isOpen) return null;

  const handleDownloadJSON = () => {
    soundManager.playClick(gameState.soundEnabled);
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(gameState, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `GRC_Risk_Audit_Report_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleDownloadCSV = () => {
    soundManager.playClick(gameState.soundEnabled);
    let csvContent = "data:text/csv;charset=utf-8,ID,Module,Question,ChosenAnswer,Correct,Timestamp\n";
    gameState.auditLog.forEach(row => {
      csvContent += `"${row.id}","${row.module}","${row.question.replace(/"/g, '""')}","${row.chosenAnswer.replace(/"/g, '""')}","${row.correct}","${row.timestamp}"\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `GRC_Audit_Trail_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-yellow-50 border-4 border-black max-w-lg w-full p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)] relative space-y-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-600 text-white font-black p-2 border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-red-700 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 border-b-4 border-black pb-3">
          <div className="bg-black text-yellow-300 p-2 border-2 border-black">
            <Download className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase text-black">Export Risk Register & Audit Log</h2>
            <p className="text-xs font-bold text-gray-700">Download enterprise compliance reports for ISO 27001 & NIS2</p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleDownloadJSON}
            className="w-full bg-white hover:bg-yellow-100 border-3 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center gap-3 cursor-pointer text-left"
          >
            <div className="bg-blue-100 border-2 border-black p-2">
              <FileJson className="w-6 h-6 text-blue-800" />
            </div>
            <div>
              <div className="font-black text-sm text-black">Export Full Simulation State (JSON)</div>
              <div className="text-xs font-semibold text-gray-700">Complete game state, audit trail, and budget allocation records.</div>
            </div>
          </button>

          <button
            onClick={handleDownloadCSV}
            className="w-full bg-white hover:bg-yellow-100 border-3 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-center gap-3 cursor-pointer text-left"
          >
            <div className="bg-emerald-100 border-2 border-black p-2">
              <FileSpreadsheet className="w-6 h-6 text-emerald-800" />
            </div>
            <div>
              <div className="font-black text-sm text-black">Export Decision Audit Log (CSV)</div>
              <div className="text-xs font-semibold text-gray-700">Spreadsheet-compatible log of all boardroom decisions and rationales.</div>
            </div>
          </button>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 px-6 py-2 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
