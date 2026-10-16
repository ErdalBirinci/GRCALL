import React from 'react';
import { motion } from 'framer-motion';
import { Scenario } from '../types';
import { X, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';

interface ReviewScrapbookProps {
  scenarios: Scenario[];
  onClose: () => void;
}

export function ReviewScrapbook({ scenarios, onClose }: ReviewScrapbookProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#1a1a1a]/90 backdrop-blur-sm overflow-y-auto"
    >
      <motion.div 
        initial={{ y: 50, rotate: -1 }}
        animate={{ y: 0, rotate: 0 }}
        exit={{ y: 50, rotate: 1 }}
        className="w-full max-w-5xl bg-[#fdf6e3] border-[8px] border-[#1a1a1a] p-6 md:p-8 shadow-[16px_16px_0px_#1a1a1a] relative my-auto mt-8 mb-8"
      >
        <button 
          onClick={onClose}
          className="absolute -top-6 -right-6 md:-right-6 md:-top-6 bg-[#ff4757] text-white p-3 border-4 border-[#1a1a1a] hover:bg-[#ff4757]/80 transition-colors shadow-[6px_6px_0px_#1a1a1a] z-50 cursor-pointer"
        >
          <X className="w-8 h-8" strokeWidth={3} />
        </button>

        <div className="absolute -top-8 left-8 bg-[#00a8ff] border-[6px] border-[#1a1a1a] px-6 py-2 z-20 shadow-[8px_8px_0px_#1a1a1a] rotate-[-3deg] flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-white" strokeWidth={3} />
          <span className="font-black uppercase text-2xl tracking-tight text-white">Audit Scrapbook</span>
        </div>

        <div className="mt-8 space-y-12">
          {scenarios.map((scenario, idx) => (
            <div key={scenario.id} className="flex flex-col md:flex-row gap-6 relative">
              
              {/* Note Paper/Tape effect */}
              <div className="hidden md:block absolute -top-4 left-1/2 w-24 h-6 bg-white/50 border-2 border-gray-300 transform -rotate-2 -translate-x-1/2 shadow-sm z-10" />

              <div className="w-full md:w-1/3 bg-white border-4 border-[#1a1a1a] p-4 shadow-[4px_4px_0px_#1a1a1a] relative rotate-[1deg]">
                <div className="absolute top-2 right-2 font-black text-4xl text-gray-200">
                  #{idx + 1}
                </div>
                <h4 className="font-black text-sm uppercase text-gray-500 mb-1">{scenario.chapter}</h4>
                <h3 className="font-black text-lg uppercase text-[#1a1a1a] leading-tight mb-2 pr-8">
                  {scenario.title}
                </h3>
                <div className="w-full h-1 bg-[#1a1a1a] mt-2 mb-2" />
                <p className="font-bold text-sm text-gray-700 italic">
                  {scenario.question}
                </p>
              </div>

              <div className="w-full md:w-2/3 bg-[#ffde03] border-4 border-[#1a1a1a] p-5 shadow-[4px_4px_0px_#1a1a1a] flex flex-col justify-center relative rotate-[-1deg]">
                 {/* Comic Speech Bubble Triangle pointing left */}
                 <div className="absolute -left-[16px] top-8 w-0 h-0 border-y-[12px] border-y-transparent border-r-[16px] border-r-[#1a1a1a] hidden md:block"></div>
                 <div className="absolute -left-[10px] top-[32px] w-0 h-0 border-y-[8px] border-y-transparent border-r-[12px] border-r-[#ffde03] hidden md:block z-10"></div>
                 
                 <h4 className="text-sm font-black uppercase text-[#1a1a1a]/60 mb-1">Inspector's Insight</h4>
                 <p className="text-xl font-bold text-[#1a1a1a] leading-relaxed">
                   {scenario.insight}
                 </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
