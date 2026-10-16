import React, { useState } from 'react';
import { FileText, Plus, Trash2, X } from 'lucide-react';

interface NotesDrawerProps {
  notes: string[];
  onAddNote: (note: string) => void;
  onDeleteNote: (index: number) => void;
  onClose: () => void;
}

export const NotesDrawer: React.FC<NotesDrawerProps> = ({ notes, onAddNote, onDeleteNote, onClose }) => {
  const [newNoteText, setNewNoteText] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNoteText.trim()) {
      onAddNote(newNoteText.trim());
      setNewNoteText('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full p-6 shadow-2xl flex flex-col border-l-4 border-slate-900">
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200 mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-500" />
            <h3 className="font-black text-slate-900 text-lg">Assessor Notebook</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Add Note Form */}
        <form onSubmit={handleAdd} className="mb-4">
          <textarea
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            placeholder="Write audit notes, key ISM control numbers, or reminders..."
            className="w-full p-3 bg-slate-50 border-2 border-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:border-amber-500 h-24 mb-2"
          />
          <button
            type="submit"
            className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-2 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Save Note to Notebook</span>
          </button>
        </form>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {notes.length > 0 ? (
            notes.map((note, index) => (
              <div key={index} className="p-3 bg-amber-50 border-2 border-slate-900 rounded-xl relative group">
                <p className="text-xs text-slate-800 font-medium leading-relaxed pr-6">{note}</p>
                <button
                  onClick={() => onDeleteNote(index)}
                  className="absolute top-2 right-2 text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400 text-center py-8">
              No notes saved yet. Add key ISM takeaways while taking the course!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
