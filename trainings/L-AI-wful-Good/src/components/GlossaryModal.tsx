import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, X, Search } from 'lucide-react';
import { glossaryTerms } from '../glossaryData';

interface GlossaryModalProps {
  onClose: () => void;
  initialTerm?: string;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ onClose, initialTerm = '' }) => {
  const [searchTerm, setSearchTerm] = useState(initialTerm);

  const filteredTerms = glossaryTerms.filter(t => 
    t.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white border-4 border-black rounded-2xl shadow-[10px_10px_0px_0px_#000] max-w-2xl w-full mx-auto overflow-hidden flex flex-col relative max-h-[85vh] font-comic-body text-black"
      >
        <div className="flex justify-between items-center p-5 border-b-4 border-black bg-[#FFD000]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00E5FF] text-black rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]">
              <BookOpen className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h2 className="font-comic text-2xl text-black uppercase tracking-wider">REGULATION GLOSSARY</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-black bg-white hover:bg-[#FF2E93] hover:text-white rounded-xl border-2 border-black transition-colors p-2 shadow-[2px_2px_0px_0px_#000]"
          >
            <X className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>

        <div className="p-5 border-b-4 border-black bg-[#FFFDF5]">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black stroke-[2.5]" />
            <input 
              type="text"
              placeholder="Search legal terms or concepts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border-3 border-black rounded-xl py-3 pl-12 pr-4 text-base font-bold text-black placeholder-slate-400 focus:outline-none focus:bg-[#FFF000]/20 shadow-[3px_3px_0px_0px_#000] transition-all"
            />
          </div>
        </div>
        
        <div className="p-5 flex-grow overflow-y-auto custom-scrollbar bg-[#FFFDF5]">
          <div className="space-y-4">
            {filteredTerms.length > 0 ? (
              filteredTerms.map((item, index) => (
                <div key={index} className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_#000]">
                  <h3 className="font-comic text-xl text-black uppercase mb-1 bg-[#00E5FF] inline-block px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_#000]">{item.term}</h3>
                  <p className="text-base font-bold text-slate-800 leading-relaxed mt-2">{item.definition}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-10 font-comic text-xl text-black">
                No matching legal terms found!
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
