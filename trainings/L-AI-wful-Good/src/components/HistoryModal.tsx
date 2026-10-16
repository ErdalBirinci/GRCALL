import React from 'react';
import { motion } from 'motion/react';
import { X, Clock, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { HistoryRecord } from '../types';

interface HistoryModalProps {
  history: HistoryRecord[];
  onClose: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ history, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white border border-slate-200 rounded-2xl shadow-2xl max-w-2xl w-full mx-auto overflow-hidden flex flex-col relative max-h-[85vh]"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
        
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg border border-blue-100">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 tracking-wide">Decision History</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 bg-slate-50 rounded-full transition-colors p-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-grow overflow-y-auto no-scrollbar bg-slate-50">
          <div className="space-y-4">
            {history.length > 0 ? (
              history.map((record, index) => (
                <div key={index} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-sm font-bold text-slate-800">
                      Step {index + 1}: {record.scenarioTitle}
                    </h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded-md">
                      {record.stage}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4 p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm font-medium text-slate-700">
                    <ArrowRight className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    <span>{record.selectedChoice}</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div className={`p-2 rounded-lg flex items-center justify-between border ${record.effect.compliance > 0 ? 'bg-teal-50 border-teal-100 text-teal-700' : record.effect.compliance < 0 ? 'bg-red-50 border-red-100 text-red-700' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                      <span className="text-[10px] font-bold uppercase">Compliance</span>
                      <div className="flex items-center gap-1 font-bold text-sm">
                        {record.effect.compliance > 0 ? <TrendingUp className="w-3 h-3" /> : record.effect.compliance < 0 ? <TrendingDown className="w-3 h-3" /> : null}
                        {record.effect.compliance > 0 ? '+' : ''}{record.effect.compliance}
                      </div>
                    </div>
                    
                    <div className={`p-2 rounded-lg flex items-center justify-between border ${record.effect.budget > 0 ? 'bg-teal-50 border-teal-100 text-teal-700' : record.effect.budget < 0 ? 'bg-red-50 border-red-100 text-red-700' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                      <span className="text-[10px] font-bold uppercase">Budget</span>
                      <div className="flex items-center gap-1 font-bold text-sm">
                        {record.effect.budget > 0 ? <TrendingUp className="w-3 h-3" /> : record.effect.budget < 0 ? <TrendingDown className="w-3 h-3" /> : null}
                        {record.effect.budget > 0 ? '+' : ''}{record.effect.budget}
                      </div>
                    </div>
                    
                    <div className={`p-2 rounded-lg flex items-center justify-between border ${record.effect.reputation > 0 ? 'bg-teal-50 border-teal-100 text-teal-700' : record.effect.reputation < 0 ? 'bg-red-50 border-red-100 text-red-700' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                      <span className="text-[10px] font-bold uppercase">Reputation</span>
                      <div className="flex items-center gap-1 font-bold text-sm">
                        {record.effect.reputation > 0 ? <TrendingUp className="w-3 h-3" /> : record.effect.reputation < 0 ? <TrendingDown className="w-3 h-3" /> : null}
                        {record.effect.reputation > 0 ? '+' : ''}{record.effect.reputation}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-slate-400 flex flex-col items-center">
                <Clock className="w-10 h-10 mb-3 opacity-20" />
                <p>No decisions made yet.</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
