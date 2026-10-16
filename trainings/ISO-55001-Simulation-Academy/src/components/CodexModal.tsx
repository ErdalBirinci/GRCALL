import React, { useState } from 'react';
import { X, Search, BookOpen, BookmarkCheck } from 'lucide-react';
import { CODEX_ENTRIES } from '../data/codexData';
import { soundManager } from '../utils/sound';

interface CodexModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CodexModal: React.FC<CodexModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClause, setSelectedClause] = useState<string>('all');

  if (!isOpen) return null;

  const filteredEntries = CODEX_ENTRIES.filter(entry => {
    const matchesSearch = entry.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          entry.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          entry.practicalExample.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClause = selectedClause === 'all' || entry.clause.toLowerCase().includes(selectedClause.toLowerCase());
    return matchesSearch && matchesClause;
  });

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#fffdfa] border-4 border-black w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-purple-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-300 border-2 border-black rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="font-black text-xl tracking-wide uppercase font-mono">ISO 55001 Knowledge Codex</h2>
              <p className="text-xs font-bold text-gray-800">Your ultimate encyclopedia for Asset Management mastery</p>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="bg-red-400 hover:bg-red-500 border-2 border-black p-2 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform active:translate-y-0.5 cursor-pointer"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Search & Filters */}
        <div className="p-4 bg-yellow-50 border-b-2 border-black flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search terms, definitions, examples..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border-2 border-black rounded-lg pl-9 pr-3 py-2 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-xs uppercase font-mono">Clause:</span>
            <select
              value={selectedClause}
              onChange={(e) => setSelectedClause(e.target.value)}
              className="bg-white border-2 border-black rounded-lg px-3 py-2 font-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:outline-none"
            >
              <option value="all">All Clauses</option>
              <option value="clause 3">Clause 3 (Terms)</option>
              <option value="clause 4">Clause 4 (Context)</option>
              <option value="clause 5">Clause 5 (Leadership)</option>
              <option value="clause 6">Clause 6 (Planning)</option>
              <option value="clause 7">Clause 7 (Support)</option>
              <option value="clause 8">Clause 8 (Operation)</option>
              <option value="clause 9">Clause 9 (Performance)</option>
              <option value="clause 10">Clause 10 (Improvement)</option>
            </select>
          </div>
        </div>

        {/* Entries List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
          {filteredEntries.length === 0 ? (
            <div className="text-center py-12">
              <p className="font-bold text-lg text-gray-600">No codex entries found matching your search.</p>
            </div>
          ) : (
            filteredEntries.map((entry) => (
              <div 
                key={entry.id}
                className="bg-white border-3 border-black rounded-xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-transform"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-black text-lg text-black font-mono">{entry.term}</h3>
                  <span className="bg-amber-200 border-2 border-black px-2.5 py-0.5 rounded-md font-black text-xs shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                    {entry.clause}
                  </span>
                </div>
                
                <p className="text-gray-800 font-medium text-sm mb-3">
                  <strong className="text-black uppercase text-xs block mb-1">Definition:</strong>
                  {entry.definition}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3 border-t-2 border-dashed border-gray-300">
                  <div className="bg-blue-50 border-2 border-black p-3 rounded-lg">
                    <span className="font-black text-xs text-blue-900 uppercase block mb-1">🏭 Practical Plant Example</span>
                    <p className="text-xs text-gray-800 font-medium">{entry.practicalExample}</p>
                  </div>
                  <div className="bg-yellow-50 border-2 border-black p-3 rounded-lg">
                    <span className="font-black text-xs text-yellow-900 uppercase block mb-1">💡 Exam Tip</span>
                    <p className="text-xs text-gray-800 font-medium">{entry.examTip}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-100 border-t-4 border-black p-4 flex justify-between items-center">
          <span className="font-bold text-xs text-gray-700">Showing {filteredEntries.length} of {CODEX_ENTRIES.length} entries</span>
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="bg-black text-white hover:bg-gray-800 border-2 border-black px-5 py-2 rounded-lg font-black text-sm shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] cursor-pointer"
          >
            Close Codex
          </button>
        </div>

      </div>
    </div>
  );
};
