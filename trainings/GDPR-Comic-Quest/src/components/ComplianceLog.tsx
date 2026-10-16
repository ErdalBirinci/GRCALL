import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, TrendingDown } from 'lucide-react';

export interface DecisionLogEntry {
  chapterId: string;
  chapterTitle: string;
  decisionText: string;
  scoreChange: number;
  timestamp: number;
}

interface ComplianceLogProps {
  isOpen: boolean;
  onClose: () => void;
  logs: DecisionLogEntry[];
}

export const ComplianceLog: React.FC<ComplianceLogProps> = ({ isOpen, onClose, logs }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#FFFBEB] border-l-8 border-black z-[101] flex flex-col shadow-2xl"
          >
            <div className="bg-black text-white p-4 flex items-center justify-between shrink-0">
              <h2 className="impact-text text-3xl tracking-widest text-[#FFF100]">DECISION LOG</h2>
              <button 
                onClick={onClose}
                className="bg-[#FF6600] hover:bg-white hover:text-black transition-colors w-10 h-10 flex items-center justify-center border-2 border-transparent hover:border-black"
              >
                <X size={24} className="font-black" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 bg-halftone">
              {logs.length === 0 ? (
                <div className="bg-white comic-border p-8 text-center text-gray-500 font-bold font-sans">
                  No decisions made yet. Your actions will be recorded here.
                </div>
              ) : (
                logs.map((log, idx) => (
                  <div key={idx} className="bg-white comic-border p-4 relative">
                    <div className="text-xs font-black uppercase text-gray-500 mb-1">{log.chapterTitle}</div>
                    <div className="font-sans font-bold text-black mb-3">{log.decisionText}</div>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 border-2 border-black impact-text text-lg ${log.scoreChange >= 0 ? 'bg-green-400 text-black' : 'bg-red-500 text-white'}`}>
                      {log.scoreChange >= 0 ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                      {log.scoreChange >= 0 ? '+' : ''}{log.scoreChange} RISK IMPACT
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
