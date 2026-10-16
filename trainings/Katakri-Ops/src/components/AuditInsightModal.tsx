import React from 'react';
import { motion } from 'framer-motion';

interface AuditInsightModalProps {
  insight: string;
  onContinue: () => void;
}

export function AuditInsightModal({ insight, onContinue }: AuditInsightModalProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a1a]/90 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, rotate: -2 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0.9, rotate: 2 }}
        className="w-full max-w-3xl flex flex-col gap-4 relative"
      >
        <div className="absolute -top-6 -left-6 bg-[#ffde03] border-[6px] border-[#1a1a1a] px-6 py-2 z-20 shadow-[8px_8px_0px_#1a1a1a] rotate-[-5deg]">
          <span className="font-black uppercase text-2xl tracking-tight text-[#1a1a1a]">Audit Insight</span>
        </div>

        <div className="bg-white border-[8px] border-[#1a1a1a] p-8 shadow-[16px_16px_0px_#1a1a1a] relative z-10 flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3 border-b-8 md:border-b-0 md:border-r-8 border-[#1a1a1a] border-dashed pb-6 md:pb-0 md:pr-6 flex items-center justify-center relative overflow-hidden bg-[#fdf6e3]">
             <div className="absolute inset-0 bg-stripes opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #1a1a1a 25%, transparent 25%, transparent 75%, #1a1a1a 75%, #1a1a1a)', backgroundSize: '20px 20px' }}></div>
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=InspectorK&backgroundColor=b6e3f4" alt="Inspector K" className="w-32 h-32 rounded-full border-4 border-[#1a1a1a] bg-[#00a8ff] shadow-[4px_4px_0px_#1a1a1a] relative z-10" />
          </div>

          <div className="w-full md:w-2/3 flex flex-col justify-center relative">
            <div className="bg-[#f1f2f6] border-4 border-[#1a1a1a] p-6 relative shadow-[4px_4px_0px_#1a1a1a] mb-6">
              {/* Comic Speech Bubble Triangle */}
              <div className="absolute -left-[20px] top-8 w-0 h-0 border-y-[16px] border-y-transparent border-r-[20px] border-r-[#1a1a1a] hidden md:block"></div>
              <div className="absolute -left-[14px] top-[32px] w-0 h-0 border-y-[12px] border-y-transparent border-r-[16px] border-r-[#f1f2f6] hidden md:block z-10"></div>
              
              <h3 className="text-sm font-black uppercase text-gray-500 mb-2">Inspector's Notes</h3>
              <p className="text-xl font-bold text-[#1a1a1a] leading-relaxed font-sans">
                {insight}
              </p>
            </div>
            
            <button 
              onClick={onContinue}
              className="self-end px-12 py-3 bg-[#ff4757] hover:bg-[#ff4757]/80 text-white border-4 border-[#1a1a1a] font-black text-xl shadow-[6px_6px_0px_#1a1a1a] active:translate-y-1 active:shadow-[0px_0px_0px_#1a1a1a] transition-all uppercase cursor-pointer"
            >
              Continue
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
