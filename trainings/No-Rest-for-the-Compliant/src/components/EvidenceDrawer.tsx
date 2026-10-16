import React from 'react';
import { X, FileText, CheckCircle, Lock, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EvidenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  evidenceList: string[];
}

export const EvidenceDrawer: React.FC<EvidenceDrawerProps> = ({ isOpen, onClose, evidenceList }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full md:w-[420px] h-full bg-[#FFFDF6] shadow-[10px_0px_0px_0px_#000] z-[120] border-l-4 border-black flex flex-col font-comic"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b-4 border-black bg-yellow-400 flex items-center justify-between shrink-0">
              <div>
                <span className="text-[10px] font-bangers tracking-widest text-black bg-white px-2 py-0.5 border border-black rounded uppercase">CLASSIFIED DOSSIER</span>
                <h2 className="text-2xl font-bangers tracking-wider text-black flex items-center gap-2 mt-1">
                  <FileText className="w-6 h-6 stroke-[2.5]" />
                  EVIDENCE INVENTORY
                </h2>
              </div>
              <button 
                onClick={onClose} 
                className="w-9 h-9 bg-black text-white hover:bg-stone-800 border-2 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_#fff] transition-all"
              >
                <X className="w-5 h-5 stroke-[3]" />
              </button>
            </div>
            
            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-halftone-dots">
              {evidenceList.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-4">
                  <div className="w-20 h-20 rounded-2xl bg-yellow-100 border-3 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
                    <ShieldAlert className="w-10 h-10 text-stone-700 stroke-[2.5]" />
                  </div>
                  <p className="text-base font-bold text-black font-bangers tracking-wide text-lg">DOSSIER IS EMPTY!</p>
                  <p className="text-xs font-bold text-stone-600">Make strategic audit decisions to collect verified evidence documents.</p>
                </div>
              ) : (
                evidenceList.map((item, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    key={idx} 
                    className="bg-white border-3 border-black p-4 rounded-xl shadow-[4px_4px_0px_0px_#000] relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 bg-teal-400 text-black font-bangers text-[10px] px-2 py-0.5 border-b-2 border-l-2 border-black uppercase">
                      ITEM #{idx + 1}
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-teal-100 border-2 border-black flex items-center justify-center shrink-0">
                        <CheckCircle className="w-5 h-5 text-teal-700 stroke-[2.5]" />
                      </div>
                      <div>
                        <h4 className="text-base font-bangers tracking-wide text-black leading-tight">{item}</h4>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-teal-700 mt-1">STATUS: VERIFIED AUDIT PROOF</p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
              
              {/* Undiscovered items placeholder */}
              {evidenceList.length > 0 && Array.from({ length: Math.max(0, 5 - evidenceList.length) }).map((_, idx) => (
                <div key={`locked-${idx}`} className="bg-stone-100 border-3 border-dashed border-stone-400 p-4 rounded-xl opacity-70 flex items-center gap-3">
                  <Lock className="w-5 h-5 text-stone-500 stroke-[2.5]" />
                  <span className="text-xs font-bangers tracking-wider text-stone-500 uppercase">UNDISCOVERED EVIDENCE SLOT</span>
                </div>
              ))}
            </div>
            
            <div className="p-4 bg-yellow-400 border-t-4 border-black text-center shrink-0">
              <span className="text-sm font-bangers text-black uppercase tracking-widest">{evidenceList.length} VERIFIED EVIDENCE COLLECTED</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

