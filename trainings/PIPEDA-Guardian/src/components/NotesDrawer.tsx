import React, { useState, useEffect } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { X, Bookmark, Save, Trash2, Edit3, CheckCircle2 } from 'lucide-react';

const NOTES_STORAGE_KEY = 'pipeda_guardian_cpo_notes';

interface NoteItem {
  id: string;
  title: string;
  content: string;
  date: string;
}

interface NotesDrawerProps {
  onClose: () => void;
}

export const NotesDrawer: React.FC<NotesDrawerProps> = ({ onClose }) => {
  const [notes, setNotes] = useState<NoteItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // fallback
        }
      }
    }
    return [
      {
        id: 'n1',
        title: 'CPO Compliance Takeaway',
        content: 'Express consent is mandatory for health, financial, and biometric data under Principle 4.3.',
        date: new Date().toLocaleDateString()
      }
    ];
  });

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    }
  }, [notes]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    soundEffects.playPop();
    const newNote: NoteItem = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      date: new Date().toLocaleDateString()
    };

    setNotes([newNote, ...notes]);
    setTitle('');
    setContent('');
  };

  const handleDeleteNote = (id: string) => {
    soundEffects.playPop();
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white border-l-6 border-black shadow-[-10px_0px_0px_0px_rgba(0,0,0,1)] p-6 flex flex-col justify-between overflow-y-auto">
      
      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b-3 border-black pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-yellow-500 fill-yellow-400" />
            <h3 className="font-extrabold text-lg text-black">CPO Study Notes</h3>
          </div>

          <button
            onClick={() => {
              soundEffects.playPop();
              onClose();
            }}
            className="p-1.5 bg-gray-100 hover:bg-gray-200 border-2 border-black rounded-full"
          >
            <X className="w-4 h-4 text-black" />
          </button>
        </div>

        {/* Note Input */}
        <form onSubmit={handleAddNote} className="space-y-3 mb-6 bg-amber-50 p-3.5 border-2 border-black rounded-2xl">
          <input
            type="text"
            required
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Note Title (e.g., Principle 4.7 Rule)..."
            className="w-full p-2 border-2 border-black rounded-xl font-bold text-xs bg-white text-black"
          />

          <textarea
            required
            rows={3}
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Key insight, legal reference, or team action item..."
            className="w-full p-2 border-2 border-black rounded-xl font-medium text-xs bg-white text-black"
          />

          <button
            type="submit"
            className="w-full py-2 bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black rounded-xl font-black text-xs flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save CPO Note</span>
          </button>
        </form>

        {/* Saved Notes List */}
        <div className="space-y-3">
          <h4 className="font-black text-xs uppercase tracking-wider text-black">
            Saved Notes ({notes.length})
          </h4>

          {notes.length > 0 ? (
            notes.map(note => (
              <div key={note.id} className="bg-white border-2 border-black p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-1 relative group">
                <div className="flex items-center justify-between">
                  <h5 className="font-extrabold text-xs text-black">{note.title}</h5>
                  <button
                    onClick={() => handleDeleteNote(note.id)}
                    className="text-gray-400 hover:text-red-600 transition-colors p-1"
                    title="Delete Note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs font-medium text-gray-700 leading-snug">{note.content}</p>
                <span className="text-[10px] font-mono text-gray-400 block pt-1">{note.date}</span>
              </div>
            ))
          ) : (
            <p className="text-xs text-gray-500 font-bold text-center py-4">No saved notes yet.</p>
          )}
        </div>
      </div>

    </div>
  );
};
