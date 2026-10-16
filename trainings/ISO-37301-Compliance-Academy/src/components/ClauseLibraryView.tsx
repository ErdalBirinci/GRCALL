import React, { useState } from 'react';
import { CLAUSE_REFERENCES } from '../data/clauseReference';
import { BookOpen, Search, CheckCircle2, Lightbulb } from 'lucide-react';

export const ClauseLibraryView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClauses = CLAUSE_REFERENCES.filter(clause => 
    clause.clauseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    clause.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    clause.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="bg-yellow-300 border-3 border-black rounded-xl p-6 shadow-[5px_5px_0_0_#000]">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-black" />
          <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
            ISO 37301 Clause Reference Library
          </h2>
        </div>
        <p className="text-sm font-bold text-gray-800">
          Your comprehensive guide to every clause of the ISO 37301 Compliance Management System standard.
        </p>

        {/* Search Bar */}
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search clauses (e.g., Clause 4, Leadership, Due Diligence)..."
            className="w-full pl-10 pr-4 py-2.5 text-sm font-bold bg-white border-2 border-black rounded-xl shadow-[2px_2px_0_0_#000] focus:outline-none"
          />
        </div>
      </div>

      {/* Clauses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredClauses.map((clause, idx) => (
          <div key={idx} className="bg-white border-3 border-black rounded-2xl p-6 shadow-[5px_5px_0_0_#000] space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-black text-yellow-300 font-black text-xs px-2.5 py-1 rounded uppercase">
                  {clause.clauseNumber}
                </span>
                <span className="text-xs font-bold text-gray-500">ISO 37301 Standard</span>
              </div>
              <h3 className="text-xl font-black text-black mb-2">{clause.title}</h3>
              <p className="text-sm font-medium text-gray-800 bg-gray-50 p-3 rounded-xl border border-black">
                {clause.summary}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t-2 border-black">
              <h4 className="font-black text-xs uppercase text-gray-700">Key Requirements:</h4>
              <ul className="space-y-1.5">
                {clause.keyRequirements.map((req, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2 text-xs font-bold text-gray-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-amber-50 border-2 border-black p-3 rounded-xl mt-4">
                <div className="flex items-center gap-1.5 text-xs font-black text-amber-900 mb-1">
                  <Lightbulb className="w-4 h-4 text-amber-600 fill-amber-400" />
                  <span>Practical Tip</span>
                </div>
                <p className="text-xs font-bold text-gray-800">{clause.practicalTip}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
