import React, { useState, useEffect, useRef } from 'react';
import { Search, FileText, ShieldAlert, BookOpen, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchResult {
  id: string;
  type: 'doc' | 'risk' | 'glossary';
  title: string;
  subtitle: string;
  route: string;
}

export function GlobalSearch({ onNavigate }: { onNavigate: (route: string) => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('global-search-input')?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const newResults: SearchResult[] = [];

    // 1. Search Glossary
    try {
      const savedGlossary = localStorage.getItem('isms_glossary');
      if (savedGlossary) {
        const glossary = JSON.parse(savedGlossary);
        glossary.forEach((item: any) => {
          if (item.term.toLowerCase().includes(lowerQuery) || item.definition.toLowerCase().includes(lowerQuery)) {
            newResults.push({
              id: `glossary-${item.id}`,
              type: 'glossary',
              title: item.term,
              subtitle: item.definition.length > 50 ? item.definition.substring(0, 50) + '...' : item.definition,
              route: 'glossary'
            });
          }
        });
      }
    } catch (e) {}

    // 2. Search Risks
    try {
      const savedRisks = localStorage.getItem('isms_riskEngine_risks');
      if (savedRisks) {
        const risks = JSON.parse(savedRisks);
        risks.forEach((item: any) => {
          if (item.asset.toLowerCase().includes(lowerQuery) || item.threat.toLowerCase().includes(lowerQuery)) {
            newResults.push({
              id: `risk-${item.id}`,
              type: 'risk',
              title: `${item.asset} - ${item.threat}`,
              subtitle: `Risk Treatment: ${item.treatmentOption}`,
              route: 'risk'
            });
          }
        });
      }
    } catch (e) {}

    // 3. Search Documents
    const docs = [
      'Information Security Policy',
      'Access Control Policy',
      'Asset Management Policy',
      'Cryptography Policy',
      'Physical Security Policy',
      'Operations Security Policy',
      'Communications Security Policy',
      'System Acquisition Policy',
      'Supplier Relationships Policy',
      'Incident Management Procedure',
      'Information Security Aspects of Business Continuity',
      'Compliance Policy'
    ];
    
    docs.forEach((doc, idx) => {
      if (doc.toLowerCase().includes(lowerQuery)) {
        newResults.push({
          id: `doc-${idx}`,
          type: 'doc',
          title: doc,
          subtitle: 'Mandatory ISO 27001 Document',
          route: 'policies'
        });
      }
    });

    setResults(newResults.slice(0, 8)); // limit to 8 results
  }, [query]);

  const handleSelect = (route: string) => {
    onNavigate(route);
    setIsOpen(false);
    setQuery('');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'doc': return <FileText className="w-4 h-4 text-indigo-500" />;
      case 'risk': return <ShieldAlert className="w-4 h-4 text-amber-500" />;
      case 'glossary': return <BookOpen className="w-4 h-4 text-blue-500" />;
      default: return <Search className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="relative w-full max-w-md mx-4" ref={wrapperRef}>
      <div className="relative group">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-blue-500 transition-colors" />
        <input
          id="global-search-input"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search documents, risks, terms..."
          className="w-full pl-9 pr-12 py-2 bg-slate-100 hover:bg-slate-200/50 border border-transparent focus:border-blue-500 focus:bg-white rounded-lg text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-500 text-slate-800"
        />
        
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
          <kbd className="hidden sm:flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold text-slate-400 bg-white border border-slate-200 rounded shadow-sm">⌘K</kbd>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50"
          >
            {results.length === 0 ? (
              <div className="p-4 text-center text-sm text-slate-500">
                No results found for "{query}"
              </div>
            ) : (
              <div className="max-h-96 overflow-y-auto p-2 space-y-1">
                <div className="px-2 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Top Results
                </div>
                {results.map(res => (
                  <button
                    key={res.id}
                    onClick={() => handleSelect(res.route)}
                    className="w-full flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors text-left group"
                  >
                    <div className="mt-0.5 bg-white p-1.5 rounded-md border border-slate-200 group-hover:border-blue-200 group-hover:shadow-sm transition-all">
                      {getIcon(res.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-slate-800 truncate">{res.title}</div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">{res.subtitle}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity self-center" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
