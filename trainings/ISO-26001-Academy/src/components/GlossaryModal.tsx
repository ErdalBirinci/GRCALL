import React, { useState } from 'react';
import { glossaryTerms } from '../data/glossaryData';
import { Search, X, BookOpen } from 'lucide-react';

interface GlossaryModalProps {
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Principle', 'Governance', 'Stakeholder', 'Environment', 'Labor', 'Compliance'];

  const filteredTerms = glossaryTerms.filter((item) => {
    const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl rounded-3xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b-3 border-black flex justify-between items-center bg-yellow-300">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white border-2 border-black rounded-xl">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-black">ISO 26001 Glossary</h3>
              <p className="text-xs font-bold text-gray-800 uppercase tracking-wide">Key Standards & Definitions</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white hover:bg-gray-100 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
          >
            <X className="w-6 h-6 text-black" />
          </button>
        </div>

        {/* Search & Filters */}
        <div className="p-6 border-b-2 border-gray-100 space-y-4 bg-gray-50">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search terms, definitions, or ISO principles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border-3 border-black font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl font-black text-xs border-2 border-black transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-black text-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]'
                    : 'bg-white text-black hover:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Terms list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, idx) => (
              <div key={idx} className="p-5 bg-white rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-black text-lg text-gray-900">{item.term}</h4>
                  <span className="bg-yellow-200 border-2 border-black px-2.5 py-0.5 rounded-full text-xs font-black uppercase">
                    {item.category}
                  </span>
                </div>
                <p className="text-gray-700 font-medium leading-relaxed">{item.definition}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 font-bold text-lg">No glossary terms found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
