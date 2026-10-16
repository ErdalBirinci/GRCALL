import React, { useState } from 'react';
import { Search, X, BookOpen, AlertTriangle, ShieldCheck, ExternalLink } from 'lucide-react';
import { ACT_SECTIONS } from '../data/actData';
import { comicAudio } from '../utils/audio';

interface ActExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ActExplorerModal: React.FC<ActExplorerModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  if (!isOpen) return null;

  const allTags = Array.from(new Set(ACT_SECTIONS.flatMap((s) => s.tags)));

  const filteredSections = ACT_SECTIONS.filter((sec) => {
    const matchesSearch =
      sec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sec.sectionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sec.simplifiedExplanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sec.legalTextHighlight.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTag = selectedTag ? sec.tags.includes(selectedTag) : true;

    return matchesSearch && matchesTag;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-yellow-100 border-4 border-black w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="bg-yellow-400 border-b-4 border-black p-4 flex items-center justify-between shadow-[0_4px_0_0_rgba(0,0,0,1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-black text-yellow-300 font-black flex items-center justify-center border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-black text-lg md:text-xl text-black uppercase tracking-tight">
                DPDP Act 2023 Statutory Manual
              </h2>
              <p className="text-xs font-bold text-slate-800 uppercase">
                Searchable Clause Explorer & Legal Citations
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              comicAudio.playPop();
              onClose();
            }}
            className="w-10 h-10 bg-white hover:bg-rose-100 text-black border-2 border-black rounded-lg font-black flex items-center justify-center shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Search & Tag Filter Bar */}
        <div className="p-4 bg-white border-b-3 border-black space-y-3">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-black" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by section number, keyword (e.g. consent, breach, children, penalty)..."
              className="w-full bg-slate-50 border-2 border-black rounded-xl pl-10 pr-4 py-2.5 font-extrabold text-sm text-black placeholder:text-slate-500 shadow-[2px_2px_0_0_rgba(0,0,0,1)] focus:outline-none focus:bg-yellow-50"
            />
          </div>

          {/* Tag Filter Pills */}
          <div className="flex flex-wrap gap-1.5 items-center">
            <span className="text-xs font-black uppercase text-slate-700 mr-1">Filter Tag:</span>
            <button
              onClick={() => {
                comicAudio.playPop();
                setSelectedTag(null);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-black border-2 border-black cursor-pointer shadow-[1px_1px_0_0_rgba(0,0,0,1)] ${
                selectedTag === null ? 'bg-black text-yellow-300' : 'bg-white text-black hover:bg-slate-100'
              }`}
            >
              ALL SECTIONS
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  comicAudio.playPop();
                  setSelectedTag(selectedTag === tag ? null : tag);
                }}
                className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold border border-black cursor-pointer shadow-[1px_1px_0_0_rgba(0,0,0,1)] ${
                  selectedTag === tag ? 'bg-amber-400 text-black' : 'bg-white text-slate-800 hover:bg-yellow-50'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable List of Sections */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {filteredSections.length === 0 ? (
            <div className="p-8 text-center bg-white border-2 border-black rounded-xl font-bold text-slate-700">
              No DPDP Act sections match your search query. Try searching for "Notice", "Consent", or "Section 8".
            </div>
          ) : (
            filteredSections.map((sec) => (
              <div
                key={sec.sectionNumber}
                className="bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-400 text-black border-2 border-black font-black text-xs md:text-sm px-2.5 py-1 rounded-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)] uppercase">
                      {sec.sectionNumber}
                    </span>
                    <h3 className="font-black text-base md:text-lg text-black uppercase">
                      {sec.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-extrabold bg-slate-200 border border-black px-2 py-0.5 rounded text-slate-800">
                    {sec.chapterName}
                  </span>
                </div>

                {/* Simplified Explanation */}
                <p className="text-xs md:text-sm font-semibold text-slate-800">
                  {sec.simplifiedExplanation}
                </p>

                {/* Legal Text Highlight */}
                <div className="bg-amber-50 border-2 border-black p-3 rounded-lg font-mono text-xs text-amber-950">
                  <strong className="font-black">📜 Act Statutory Text Excerpt:</strong>
                  <blockquote className="italic mt-1">"{sec.legalTextHighlight}"</blockquote>
                </div>

                {/* Key Obligations */}
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase text-black flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Key Statutory Obligations:
                  </span>
                  <ul className="list-disc list-inside text-xs font-medium text-slate-800 space-y-0.5">
                    {sec.keyObligations.map((ob, idx) => (
                      <li key={idx}>{ob}</li>
                    ))}
                  </ul>
                </div>

                {/* Max Penalty Tag if applicable */}
                {sec.maxPenalty && (
                  <div className="bg-rose-100 border-2 border-black p-2 rounded-lg text-xs font-black text-rose-950 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-700 flex-shrink-0" />
                    <span>Statutory Penalty Exposure: {sec.maxPenalty}</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
