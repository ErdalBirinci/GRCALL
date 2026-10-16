import React, { useState } from 'react';
import { LEXICON_ARTICLES } from '../data/articlesRef';
import { Search, X, BookOpen, ShieldCheck, Bookmark, Edit3 } from 'lucide-react';

interface LexiconModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedArticles: string[];
  articleNotes: Record<string, string>;
  onToggleBookmark: (number: string) => void;
  onSaveNote: (number: string, note: string) => void;
}

export const LexiconModal: React.FC<LexiconModalProps> = ({
  isOpen,
  onClose,
  bookmarkedArticles,
  articleNotes,
  onToggleBookmark,
  onSaveNote,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'EU AI Act' | 'NIST AI RMF' | 'Bookmarks'>('All');
  const [editingNoteFor, setEditingNoteFor] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState('');

  if (!isOpen) return null;

  const filteredArticles = LEXICON_ARTICLES.filter((article) => {
    if (selectedCategory === 'Bookmarks') {
      if (!bookmarkedArticles.includes(article.number)) return false;
    } else if (selectedCategory !== 'All' && article.category !== selectedCategory) {
      return false;
    }

    const matchesSearch =
      article.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="bg-yellow-300 border-b-4 border-black px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-300 p-2 rounded-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-wider font-mono">
                EU AI Act & NIST RMF Lexicon
              </h2>
              <p className="text-xs font-bold text-slate-800">
                Official Regulatory Reference & Practical Compliance Guide
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-white hover:bg-red-200 border-2 border-black p-2 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Search & Filters */}
        <div className="p-4 bg-white border-b-3 border-black flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-60">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search articles, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border-2 border-black rounded-xl pl-9 pr-4 py-2 text-xs font-bold focus:outline-none focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {(['All', 'EU AI Act', 'NIST AI RMF', 'Bookmarks'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg border-2 border-black text-xs font-black uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] whitespace-nowrap ${
                  selectedCategory === cat ? 'bg-black text-yellow-300' : 'bg-slate-100 hover:bg-slate-200 text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-base font-bold text-slate-600">No matching articles found.</p>
            </div>
          ) : (
            filteredArticles.map((art, idx) => {
              const isBookmarked = bookmarkedArticles.includes(art.number);
              const note = articleNotes[art.number] || '';
              const isEditing = editingNoteFor === art.number;

              return (
                <div
                  key={idx}
                  className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 transition-transform"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="bg-yellow-300 border-2 border-black px-2.5 py-0.5 rounded font-mono text-xs font-black">
                        {art.number}
                      </span>
                      <span
                        className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border border-black ${
                          art.category === 'EU AI Act' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {art.category}
                      </span>
                    </div>
                    <button
                      onClick={() => onToggleBookmark(art.number)}
                      className={`p-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                        isBookmarked ? 'bg-yellow-300 text-black' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                      }`}
                      title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Article'}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <h3 className="text-base font-black text-black mb-1 font-sans">
                    {art.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-800 mb-3 leading-relaxed">
                    {art.summary}
                  </p>

                  <div className="bg-amber-50 border-2 border-black rounded-lg p-2.5 flex items-start gap-2 mb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs font-bold text-black">
                      <span className="uppercase text-[10px] text-slate-600 block">Compliance Action:</span>
                      {art.practicalTip}
                    </p>
                  </div>

                  {/* Personal Compliance Note Section */}
                  <div className="border-t-2 border-dashed border-slate-200 pt-2 mt-2">
                    {note && !isEditing && (
                      <div className="bg-yellow-50 border-2 border-black p-2 rounded-lg mb-2 text-xs font-bold flex items-center justify-between">
                        <span>📝 <strong>Note:</strong> {note}</span>
                        <button
                          onClick={() => {
                            setEditingNoteFor(art.number);
                            setTempNote(note);
                          }}
                          className="text-blue-700 underline text-[10px]"
                        >
                          Edit
                        </button>
                      </div>
                    )}

                    {isEditing ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          placeholder="Add compliance note..."
                          value={tempNote}
                          onChange={(e) => setTempNote(e.target.value)}
                          className="w-full bg-slate-100 border-2 border-black rounded-lg px-3 py-1.5 text-xs font-bold focus:outline-none"
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => {
                              onSaveNote(art.number, tempNote);
                              setEditingNoteFor(null);
                            }}
                            className="bg-black text-yellow-300 border border-black px-3 py-1 rounded text-[10px] font-black uppercase"
                          >
                            Save Note
                          </button>
                          <button
                            onClick={() => setEditingNoteFor(null)}
                            className="bg-slate-200 border border-black px-3 py-1 rounded text-[10px] font-black uppercase"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : !note ? (
                      <button
                        onClick={() => {
                          setEditingNoteFor(art.number);
                          setTempNote('');
                        }}
                        className="text-xs font-bold text-slate-500 hover:text-black flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Add Compliance Note
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t-3 border-black px-6 py-3 text-center">
          <p className="text-xs font-bold text-slate-700">
            Based on Regulation (EU) 2024/1689 (EU AI Act) & NIST AI Risk Management Framework 1.0.
          </p>
        </div>
      </div>
    </div>
  );
};
