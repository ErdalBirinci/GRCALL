import React from 'react';
import { X, FileText, Save, Download } from 'lucide-react';

interface NotepadModalProps {
  notes: string;
  setNotes: (notes: string) => void;
  onClose: () => void;
}

export const NotepadModal: React.FC<NotepadModalProps> = ({
  notes,
  setNotes,
  onClose,
}) => {
  const handleExportNotes = () => {
    const element = document.createElement('a');
    const file = new Blob([notes], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'ISO_30415_Study_Notes.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] flex flex-col shadow-[8px_8px_0_0_rgba(0,0,0,1)] animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-black">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-rose-200 border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <FileText className="w-5 h-5 text-black" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-black uppercase">
                Study Notes Journal
              </h2>
              <p className="text-xs font-bold text-slate-600">Your personal notes are automatically saved locally.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-rose-200 hover:bg-rose-300 border-2 border-black rounded-xl shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Textarea */}
        <div className="py-4 flex-1">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Type your notes here about ISO 30415 clauses, leadership commitments, recruitment strategies, etc..."
            className="w-full h-72 p-4 bg-amber-50/50 border-3 border-black rounded-2xl font-bold text-sm text-black focus:outline-none focus:bg-white resize-none shadow-[inset_2px_2px_0_0_rgba(0,0,0,0.1)]"
          />
        </div>

        {/* Footer */}
        <div className="pt-4 border-t-2 border-black flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-black uppercase text-slate-500 flex items-center space-x-1">
              <Save className="w-4 h-4 text-emerald-600" />
              <span>Auto-saved</span>
            </span>
            <button
              onClick={handleExportNotes}
              className="px-3 py-1.5 bg-cyan-300 hover:bg-cyan-200 border-2 border-black rounded-xl font-black text-xs uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)] flex items-center space-x-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export .txt</span>
            </button>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 border-3 border-black rounded-xl font-black text-xs uppercase shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
