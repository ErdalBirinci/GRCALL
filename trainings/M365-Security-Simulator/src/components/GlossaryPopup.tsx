import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, Search, ArrowLeft } from 'lucide-react';
import { glossaryTerms } from '../glossary';

interface GlossaryPopupProps {
  term: string | null;
  definition: string | null;
  onClose: () => void;
  isOpen: boolean; // Indicates if the index modal is open
  onCloseIndex: () => void;
  encounteredTerms: string[];
}

export const GlossaryPopup: React.FC<GlossaryPopupProps> = ({ term, definition, onClose, isOpen, onCloseIndex, encounteredTerms }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);

  const filteredTerms = useMemo(() => {
    return encounteredTerms
      .filter(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => a.localeCompare(b));
  }, [encounteredTerms, searchTerm]);

  return (
    <>
      {/* Term specific popup (Old behavior) */}
      <AnimatePresence>
        {term && definition && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-4 right-4 md:bottom-8 md:right-8 w-80 z-50 bg-white border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="bg-[#00A4EF] text-white border-b-[3px] border-black p-2 flex justify-between items-center">
              <div className="flex items-center gap-2 font-black italic uppercase tracking-wide text-sm">
                <BookOpen size={16} />
                Tactical Intel
              </div>
              <button 
                onClick={onClose}
                className="hover:bg-white hover:text-black p-1 transition-colors border-2 border-transparent hover:border-black"
              >
                <X size={16} strokeWidth={3} />
              </button>
            </div>
            <div className="p-4 bg-[radial-gradient(#E5D9B6_1px,transparent_0)] bg-[length:16px_16px] bg-[#FFF9E6]">
              <div className="bg-white border-[2px] border-black p-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="font-black uppercase text-lg border-b-2 border-black pb-1 mb-2">{term}</h3>
                <p className="font-bold text-sm leading-relaxed">{definition}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Index Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white border-[4px] border-black w-full max-w-2xl max-h-[85vh] flex flex-col shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="bg-[#00A4EF] text-white border-b-[4px] border-black p-3 flex justify-between items-center">
                <div className="flex items-center gap-2 font-black italic uppercase tracking-wide text-lg md:text-xl">
                  <BookOpen size={24} />
                  Security Glossary Index
                </div>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTerm(null);
                    onCloseIndex();
                  }}
                  className="hover:bg-white hover:text-black p-1 transition-colors border-2 border-transparent hover:border-black"
                >
                  <X size={20} strokeWidth={3} />
                </button>
              </div>

              <div className="flex-1 overflow-hidden flex flex-col bg-[#FFF9E6] bg-[radial-gradient(#E5D9B6_1px,transparent_0)] bg-[length:16px_16px]">
                {selectedTerm ? (
                  <div className="p-6 h-full overflow-y-auto">
                    <button 
                      onClick={() => setSelectedTerm(null)}
                      className="mb-4 flex items-center gap-1 font-black uppercase text-sm border-b-2 border-black pb-1 hover:text-[#00A4EF] transition-colors w-fit"
                    >
                      <ArrowLeft size={16} /> Back to Index
                    </button>
                    <div className="bg-white border-[3px] border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                      <h2 className="text-2xl font-black uppercase border-b-4 border-[#00A4EF] pb-2 mb-4">
                        {selectedTerm}
                      </h2>
                      <p className="text-lg font-bold leading-relaxed text-gray-800">
                        {glossaryTerms[selectedTerm]}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col h-full p-4 md:p-6 gap-4">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={20} className="text-gray-500" />
                      </div>
                      <input
                        type="text"
                        placeholder="Search encountered terms..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full border-[3px] border-black pl-10 pr-4 py-3 font-bold text-lg focus:outline-none focus:ring-4 focus:ring-[#00A4EF] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                      />
                    </div>
                    
                    <div className="flex-1 overflow-y-auto bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      {filteredTerms.length > 0 ? (
                        <div className="divide-y-2 divide-gray-200">
                          {filteredTerms.map(t => (
                            <button
                              key={t}
                              onClick={() => setSelectedTerm(t)}
                              className="w-full text-left p-4 hover:bg-blue-50 transition-colors flex justify-between items-center group"
                            >
                              <span className="font-black uppercase text-md group-hover:text-[#00A4EF] transition-colors">{t}</span>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="p-8 text-center font-bold text-gray-500 uppercase">
                          {encounteredTerms.length === 0 
                            ? 'No terms encountered yet. Keep playing to uncover Intel!'
                            : 'No terms found matching your search.'}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
