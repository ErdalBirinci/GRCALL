import React from 'react';
import { X, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';
import { AuditLogEntry } from '../types';

interface AuditLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  auditLog: AuditLogEntry[];
}

export const AuditLogModal: React.FC<AuditLogModalProps> = ({ isOpen, onClose, auditLog }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-yellow-50 border-4 border-black max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-[8px_8px_0_0_rgba(0,0,0,1)] p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-600 text-white font-black p-2 border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-red-700 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 border-b-4 border-black pb-3">
          <div className="bg-black text-yellow-300 p-2 border-2 border-black">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase text-black">Decision Audit Trail</h2>
            <p className="text-xs font-bold text-gray-700">Chronological log of all GRC decisions and strategic rationales</p>
          </div>
        </div>

        {auditLog.length === 0 ? (
          <div className="text-center py-12 bg-white border-2 border-black p-6 font-bold text-gray-500">
            No decisions recorded in the audit trail yet. Complete challenges in Modules 1-4 to build your audit log!
          </div>
        ) : (
          <div className="space-y-3">
            {auditLog.map((log) => (
              <div
                key={log.id}
                className={`border-3 border-black p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex items-start gap-3 ${
                  log.correct ? 'bg-emerald-100' : 'bg-red-100'
                }`}
              >
                <div className="mt-0.5">
                  {log.correct ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-red-700" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase text-gray-600 mb-1">
                    <span>Module {log.module} Challenge</span>
                    <span>{log.timestamp}</span>
                  </div>
                  <div className="text-xs font-black text-black">{log.question}</div>
                  <div className="text-xs font-bold text-gray-800 mt-1 bg-white/80 border border-black p-2">
                    Chosen: {log.chosenAnswer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 pt-4 border-t-2 border-black flex justify-end">
          <button
            onClick={onClose}
            className="bg-black text-yellow-300 px-6 py-2 border-2 border-black font-black shadow-[3px_3px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer"
          >
            Close Log
          </button>
        </div>
      </div>
    </div>
  );
};
