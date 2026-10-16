import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Trash2, Search, BookMarked } from 'lucide-react';
import { BrandingContext } from '../types';

interface GlossaryItem {
  id: string;
  term: string;
  definition: string;
  source: 'ISO 27001' | 'Custom';
}

const INITIAL_TERMS: GlossaryItem[] = [
  { id: '1', term: 'Information Security', definition: 'Preservation of confidentiality, integrity and availability of information.', source: 'ISO 27001' },
  { id: '2', term: 'Risk', definition: 'Effect of uncertainty on objectives.', source: 'ISO 27001' },
  { id: '3', term: 'Vulnerability', definition: 'Weakness of an asset or control that can be exploited by one or more threats.', source: 'ISO 27001' },
  { id: '4', term: 'Threat', definition: 'Potential cause of an unwanted incident, which may result in harm to a system or organization.', source: 'ISO 27001' },
  { id: '5', term: 'Nonconformity', definition: 'Non-fulfillment of a requirement.', source: 'ISO 27001' },
  { id: '6', term: 'Continual Improvement', definition: 'Recurring activity to enhance performance.', source: 'ISO 27001' },
];

export function Glossary() {
  const [terms, setTerms] = useState<GlossaryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [newTerm, setNewTerm] = useState({ term: '', definition: '' });

  useEffect(() => {
    const saved = localStorage.getItem('isms_glossary');
    if (saved) {
      setTerms(JSON.parse(saved));
    } else {
      setTerms(INITIAL_TERMS);
    }
  }, []);

  const saveTerms = (updated: GlossaryItem[]) => {
    setTerms(updated);
    localStorage.setItem('isms_glossary', JSON.stringify(updated));
  };

  const handleAddTerm = () => {
    if (!newTerm.term || !newTerm.definition) return;
    const item: GlossaryItem = {
      id: Date.now().toString(),
      term: newTerm.term,
      definition: newTerm.definition,
      source: 'Custom'
    };
    saveTerms([...terms, item].sort((a, b) => a.term.localeCompare(b.term)));
    setNewTerm({ term: '', definition: '' });
  };

  const handleRemoveTerm = (id: string) => {
    saveTerms(terms.filter(t => t.id !== id));
  };

  const filteredTerms = terms.filter(t => 
    t.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-slate-50/50 relative border border-slate-200/60 rounded-xl shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b border-slate-200/60 bg-white/80 backdrop-blur-md shrink-0 gap-4">
        <div className="flex items-center gap-2.5 text-slate-800">
          <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-600">
            <BookMarked className="w-5 h-5" />
          </div>
          <h2 className="text-base font-display font-bold tracking-tight">Glossary of Terms</h2>
        </div>
        
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search terms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 lg:p-6 flex flex-col lg:flex-row gap-6">
        {/* Left Column: List */}
        <div className="flex-1 bg-white border border-slate-200/60 rounded-xl shadow-sm flex flex-col min-h-[400px]">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Terms & Definitions</h3>
            <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{filteredTerms.length} Entries</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {filteredTerms.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-sm">
                No terms found matching "{searchTerm}"
              </div>
            ) : (
              <div className="space-y-4">
                {filteredTerms.map((t) => (
                  <div key={t.id} className="group p-4 rounded-lg border border-slate-100 hover:border-blue-200 bg-white hover:shadow-sm transition-all relative">
                    <div className="pr-8">
                      <div className="flex items-baseline gap-2 mb-1">
                        <h4 className="text-sm font-bold text-slate-800">{t.term}</h4>
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${t.source === 'ISO 27001' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                          {t.source}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{t.definition}</p>
                    </div>
                    {t.source === 'Custom' && (
                      <button
                        onClick={() => handleRemoveTerm(t.id)}
                        className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete Custom Term"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Add Custom */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-white border border-slate-200/60 p-5 rounded-xl shadow-sm sticky top-0">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-500" />
              Add Custom Term
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Term</label>
                <input
                  type="text"
                  value={newTerm.term}
                  onChange={(e) => setNewTerm({ ...newTerm, term: e.target.value })}
                  placeholder="e.g. BYOD"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Definition</label>
                <textarea
                  value={newTerm.definition}
                  onChange={(e) => setNewTerm({ ...newTerm, definition: e.target.value })}
                  placeholder="e.g. Bring Your Own Device..."
                  rows={4}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
                />
              </div>
              <button
                onClick={handleAddTerm}
                disabled={!newTerm.term || !newTerm.definition}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors"
              >
                ADD TO GLOSSARY
              </button>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100 bg-slate-50/50 p-3 rounded-lg">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                <BookOpen className="w-3 h-3" />
                Documentation
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Add internal organizational terminology to ensure clear communication and shared understanding across your ISMS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
