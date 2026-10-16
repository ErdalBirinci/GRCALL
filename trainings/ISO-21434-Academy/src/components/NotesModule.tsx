import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Save, Trash2, Edit3 } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { chapters } from '../data/curriculumData';

interface NotesModuleProps {
  onBack: () => void;
  notes: Record<string, string>;
  onUpdateNote: (id: string, text: string) => void;
}

export const NotesModule: React.FC<NotesModuleProps> = ({ onBack, notes, onUpdateNote }) => {
  const [selectedChapter, setSelectedChapter] = useState(chapters[0].id.toString());
  const [currentText, setCurrentText] = useState(notes[chapters[0].id.toString()] || '');
  const [isSaved, setIsSaved] = useState(false);

  const handleChapterSelect = (chId: string) => {
    soundFX.playClick();
    setSelectedChapter(chId);
    setCurrentText(notes[chId] || '');
    setIsSaved(false);
  };

  const handleSave = () => {
    soundFX.playSuccess();
    onUpdateNote(selectedChapter, currentText);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear your notes for this chapter?')) {
      soundFX.playClick();
      setCurrentText('');
      onUpdateNote(selectedChapter, '');
    }
  };

  const currentChapterObj = chapters.find(c => c.id.toString() === selectedChapter);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>
        <div className="flex items-center gap-2 bg-amber-300 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <BookOpen className="w-5 h-5" />
          <span>Personal Study Notes</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl overflow-hidden shadow-[8px_8px_0_0_#0f172a] flex flex-col md:flex-row min-h-[600px]">
        {/* Sidebar */}
        <div className="w-full md:w-1/3 bg-slate-50 border-b-4 md:border-b-0 md:border-r-4 border-slate-900 p-6 flex flex-col">
          <h3 className="text-sm font-black uppercase text-slate-500 mb-4 tracking-wider">Select Chapter</h3>
          <div className="space-y-3 overflow-y-auto flex-1 pr-2">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => handleChapterSelect(ch.id.toString())}
                className={`w-full text-left p-4 rounded-2xl border-3 transition-all ${
                  selectedChapter === ch.id.toString()
                    ? 'bg-amber-100 border-slate-900 shadow-[4px_4px_0_0_#0f172a] -translate-y-1'
                    : 'bg-white border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="text-xs font-black uppercase mb-1">Chapter {ch.id}</div>
                <div className="font-bold text-sm leading-tight line-clamp-2">{ch.title}</div>
                {notes[ch.id.toString()] && notes[ch.id.toString()].trim() !== '' && (
                  <div className="mt-2 text-[10px] font-black uppercase text-emerald-600 flex items-center gap-1">
                    <Edit3 className="w-3 h-3" /> Has Notes
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col bg-[#fafaf9]">
          <div className="mb-6">
            <span className="text-xs font-black uppercase bg-slate-900 text-amber-300 px-2.5 py-1 rounded border border-slate-900">
              Chapter {currentChapterObj?.id}
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-3">{currentChapterObj?.title}</h2>
          </div>

          <div className="flex-1 relative">
            <textarea
              value={currentText}
              onChange={(e) => setCurrentText(e.target.value)}
              placeholder="Write your study notes, key takeaways, or questions here..."
              className="w-full h-full min-h-[300px] p-6 bg-white border-3 border-slate-900 rounded-2xl resize-none font-medium text-slate-800 focus:outline-none focus:ring-4 focus:ring-amber-200 shadow-inner"
              style={{
                backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #e2e8f0 31px, #e2e8f0 32px)',
                lineHeight: '32px',
                backgroundAttachment: 'local'
              }}
            />
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t-2 border-slate-200">
            <button
              onClick={handleClear}
              className="flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 border-2 border-transparent hover:border-rose-200 rounded-xl font-bold text-sm transition-colors"
            >
              <Trash2 className="w-4 h-4" /> Clear
            </button>
            
            <div className="flex items-center gap-4">
              {isSaved && (
                <span className="text-emerald-600 font-bold text-sm animate-fade-in flex items-center gap-1">
                  Saved successfully!
                </span>
              )}
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-amber-300 px-6 py-3 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0_0_#fde047] font-black text-sm transition-transform active:translate-y-1"
              >
                <Save className="w-4 h-4" /> Save Notes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
