import React from 'react';
import { Dossier } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileSearch } from 'lucide-react';
import { playSound } from '../utils/audio';

interface EvidenceRoomProps {
  isOpen: boolean;
  onClose: () => void;
  inventory: Dossier[];
}

export const EvidenceRoom: React.FC<EvidenceRoomProps> = ({ isOpen, onClose, inventory }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => { playSound('click'); onClose(); }}
        />
        
        <motion.div
          initial={{ scale: 0.9, y: 50, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 50, opacity: 0 }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-yellow-400 border-[8px] border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] flex flex-col"
        >
          <div className="bg-black text-white p-4 flex justify-between items-center border-b-4 border-black">
            <h2 className="font-black text-2xl uppercase tracking-widest flex items-center gap-3">
              <FileSearch size={28} className="text-yellow-400" />
              Evidence Room / Dossier Archive
            </h2>
            <button 
              onClick={() => { playSound('click'); onClose(); }}
              className="bg-red-600 hover:bg-red-500 text-white p-2 border-2 border-white transition-colors cursor-pointer"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-6 overflow-y-auto flex-1 bg-[#fdf6e3]">
            {inventory.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 opacity-50">
                <FileSearch size={80} className="mb-4 text-slate-400" />
                <p className="font-black text-2xl uppercase">No Evidence Collected Yet</p>
                <p className="font-bold">Play the simulation to collect ISO 42001 requirement dossiers.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {inventory.map((dossier, idx) => (
                  <div key={idx} className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
                    <div className="bg-cyan-400 text-black font-black uppercase text-xs inline-block px-2 py-1 mb-3 self-start border-2 border-black">
                      {dossier.evidenceId || `FILE-${idx+1}`}
                    </div>
                    <h3 className="font-black text-xl italic mb-3 leading-tight uppercase border-b-2 border-black pb-2">
                      {dossier.title}
                    </h3>
                    <div className="text-sm font-bold space-y-2 flex-1 overflow-y-auto max-h-48 pr-2">
                      {dossier.content.map((paragraph, pIdx) => (
                        <p key={pIdx} className="border-l-4 border-yellow-400 pl-2">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
