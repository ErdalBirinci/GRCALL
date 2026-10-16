import React, { useState } from 'react';
import { X, Search, BookOpen, CheckCircle, XCircle, AlertTriangle, Bookmark, FileText, Save } from 'lucide-react';
import { PDPA_TOPICS } from '../data/pdpaReference';
import { soundManager } from '../utils/soundEffects';

interface PdpaReferenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PdpaReferenceModal: React.FC<PdpaReferenceModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeTopicId, setActiveTopicId] = useState<string>(PDPA_TOPICS[0].id);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [corporateNotes, setCorporateNotes] = useState<Record<string, string>>({});
  const [noteSavedAlert, setNoteSavedAlert] = useState(false);

  if (!isOpen) return null;

  const categories = ['ALL', '11 Obligations', 'DNC Rules', 'NRIC & Guidelines', 'Breach & Enforcement', 'AI & Tech', 'BOOKMARKED'];

  const filteredTopics = PDPA_TOPICS.filter((t) => {
    if (selectedCategory === 'BOOKMARKED') {
      return bookmarkedIds.includes(t.id);
    }
    const matchesCategory = selectedCategory === 'ALL' || t.category === selectedCategory;
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.shortSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.detailedContent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.sectionReference.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeTopic = PDPA_TOPICS.find((t) => t.id === activeTopicId) || filteredTopics[0] || PDPA_TOPICS[0];

  const toggleBookmark = (id: string) => {
    soundManager.playPop();
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveNote = (topicId: string, noteText: string) => {
    soundManager.playCorrect();
    setCorporateNotes((prev) => ({ ...prev, [topicId]: noteText }));
    setNoteSavedAlert(true);
    setTimeout(() => setNoteSavedAlert(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-black rounded-3xl w-full max-w-5xl shadow-[10px_10px_0px_#000] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-yellow-400 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-black text-white p-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-mono font-black text-lg sm:text-xl text-black uppercase tracking-tight">
                PDPA HANDBOOK & STATUTORY GUIDE
              </h2>
              <p className="text-xs font-bold text-black uppercase">
                Singapore Personal Data Protection Act Legal Reference & Notes
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="p-2 bg-red-500 hover:bg-red-600 text-white border-2 border-black rounded-xl shadow-[2px_2px_0_#000]"
          >
            <X className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-amber-100 border-b-3 border-black p-3 flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search topics, obligations, NRIC, section numbers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-2 border-black rounded-xl pl-9 pr-3 py-1.5 text-xs font-bold font-mono text-black focus:outline-none shadow-[2px_2px_0_#000]"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundManager.playPop();
                  setSelectedCategory(cat);
                }}
                className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg border-2 border-black shadow-[1px_1px_0_#000] whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-black text-yellow-300'
                    : 'bg-white hover:bg-amber-200 text-black'
                }`}
              >
                {cat === 'BOOKMARKED' ? `★ BOOKMARKS (${bookmarkedIds.length})` : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body: Left List + Right Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 overflow-hidden flex-1">
          {/* Topic List Sidebar */}
          <div className="md:col-span-5 border-b-3 md:border-b-0 md:border-r-3 border-black overflow-y-auto p-3 space-y-2 bg-amber-100/50 max-h-[250px] md:max-h-none">
            {filteredTopics.length === 0 ? (
              <p className="text-xs font-bold text-slate-500 p-4 text-center">No matching PDPA topics found.</p>
            ) : (
              filteredTopics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => {
                    soundManager.playPop();
                    setActiveTopicId(topic.id);
                  }}
                  className={`w-full text-left p-3 rounded-2xl border-2 border-black transition-all shadow-[2px_2px_0_#000] relative ${
                    activeTopic.id === topic.id
                      ? 'bg-yellow-300 font-black'
                      : 'bg-white hover:bg-yellow-100 font-bold'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase text-slate-700 mb-0.5">
                    <span className="bg-amber-200 px-1.5 py-0.5 rounded border border-black">{topic.category}</span>
                    <span className="font-extrabold text-blue-800">{topic.sectionReference}</span>
                  </div>
                  <h4 className="text-xs font-black text-black leading-tight">{topic.title}</h4>
                  <p className="text-[11px] font-medium text-slate-700 line-clamp-2 mt-0.5">{topic.shortSummary}</p>
                </button>
              ))
            )}
          </div>

          {/* Detailed Reader View */}
          <div className="md:col-span-7 overflow-y-auto p-4 sm:p-6 bg-white space-y-4">
            {activeTopic && (
              <div className="space-y-4">
                <div className="border-b-3 border-black pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="bg-yellow-400 font-extrabold text-xs px-2 py-0.5 rounded border border-black uppercase font-mono">
                      {activeTopic.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleBookmark(activeTopic.id)}
                        className={`p-1.5 rounded-lg border-2 border-black font-mono font-bold text-xs flex items-center gap-1 shadow-[1px_1px_0_#000] ${
                          bookmarkedIds.includes(activeTopic.id)
                            ? 'bg-yellow-400 text-black'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current" />
                        <span>{bookmarkedIds.includes(activeTopic.id) ? 'BOOKMARKED' : 'BOOKMARK'}</span>
                      </button>

                      <span className="bg-blue-600 text-white font-mono font-extrabold text-xs px-2.5 py-1 rounded border border-black shadow-[1px_1px_0_#000]">
                        {activeTopic.sectionReference}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-mono font-black text-lg sm:text-2xl text-black">
                    {activeTopic.title}
                  </h3>
                </div>

                {/* Maximum Penalty Badge if present */}
                {activeTopic.maxPenalty && (
                  <div className="bg-rose-100 border-2 border-black p-3 rounded-2xl flex items-center gap-3 shadow-[2px_2px_0_#000]">
                    <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
                    <div>
                      <span className="font-extrabold text-xs uppercase text-rose-800 font-mono block">STATUTORY PENALTY EXPOSURE</span>
                      <p className="text-xs font-bold text-rose-950">{activeTopic.maxPenalty}</p>
                    </div>
                  </div>
                )}

                {/* Detailed Legal Explanations */}
                <div className="prose prose-sm text-slate-800 space-y-3 font-sans">
                  <p className="text-xs sm:text-sm font-bold leading-relaxed whitespace-pre-line bg-amber-50 p-4 rounded-2xl border-2 border-black shadow-[2px_2px_0_#000]">
                    {activeTopic.detailedContent}
                  </p>
                </div>

                {/* Do & Don'ts Rules */}
                {activeTopic.doAndDonts.length > 0 && (
                  <div className="pt-2 border-t-2 border-black space-y-2">
                    <h4 className="font-mono font-black text-xs uppercase text-slate-900 tracking-wider">
                      STATUTORY BEST PRACTICES & RULES
                    </h4>
                    {activeTopic.doAndDonts.map((rule, idx) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="bg-emerald-50 border-2 border-black p-2.5 rounded-xl flex items-start gap-2 shadow-[2px_2px_0_#000]">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-extrabold text-emerald-800 uppercase block text-[10px] font-mono">DO THIS</span>
                            <p className="font-medium text-emerald-950">{rule.do}</p>
                          </div>
                        </div>
                        <div className="bg-rose-50 border-2 border-black p-2.5 rounded-xl flex items-start gap-2 shadow-[2px_2px_0_#000]">
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-extrabold text-rose-800 uppercase block text-[10px] font-mono">DON'T DO THIS</span>
                            <p className="font-medium text-rose-950">{rule.dont}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Company Compliance Note Taking Area */}
                <div className="pt-2 border-t-2 border-black space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-extrabold text-xs text-black uppercase flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-blue-700" />
                      YOUR COMPANY POLICY NOTES FOR THIS OBLIGATION
                    </span>
                    {noteSavedAlert && (
                      <span className="text-[10px] bg-emerald-400 text-black px-2 py-0.5 rounded font-mono font-bold">
                        SAVED!
                      </span>
                    )}
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Type custom internal company policies, contact DPOs, or SOP instructions..."
                    value={corporateNotes[activeTopic.id] || ''}
                    onChange={(e) =>
                      setCorporateNotes((prev) => ({ ...prev, [activeTopic.id]: e.target.value }))
                    }
                    className="w-full bg-amber-50 border-2 border-black rounded-xl p-2.5 text-xs font-sans font-bold text-black shadow-[2px_2px_0_#000] focus:outline-none"
                  />
                  <div className="text-right">
                    <button
                      onClick={() => handleSaveNote(activeTopic.id, corporateNotes[activeTopic.id] || '')}
                      className="bg-black hover:bg-slate-800 text-white font-mono font-bold text-[11px] px-3 py-1 rounded-lg border border-black shadow-[1px_1px_0_#000] inline-flex items-center gap-1"
                    >
                      <Save className="w-3 h-3" />
                      <span>SAVE NOTE</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
