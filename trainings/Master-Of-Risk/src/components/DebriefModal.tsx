import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertTriangle, Info, ArrowRight } from 'lucide-react';

export interface DebriefData {
  option_id: string;
  outcome_title: string;
  oceg_reference: string;
  explanation: string;
  lesson_learned: string;
  is_success: boolean;
}

interface DebriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  debrief: DebriefData | null;
}

export const DebriefModal: React.FC<DebriefModalProps> = ({ isOpen, onClose, debrief }) => {
  if (!debrief) return null;

  const isSuccess = debrief.is_success;
  
  const themeColors = isSuccess 
    ? {
        border: "border-emerald-500/40",
        headerBg: "bg-emerald-950/40 border-b border-emerald-500/30",
        icon: <CheckCircle2 className="w-7 h-7 text-emerald-400" />,
        accentText: "text-emerald-400",
        cardBg: "bg-emerald-950/30 border-emerald-500/30",
        btn: "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
      }
    : {
        border: "border-rose-500/40",
        headerBg: "bg-rose-950/40 border-b border-rose-500/30",
        icon: <AlertTriangle className="w-7 h-7 text-rose-400" />,
        accentText: "text-rose-400",
        cardBg: "bg-rose-950/30 border-rose-500/30",
        btn: "bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 text-white font-bold shadow-lg shadow-rose-500/20"
      };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className={`relative w-full max-w-2xl rounded-2xl bg-slate-900 text-slate-100 border ${themeColors.border} shadow-2xl overflow-hidden`}
          >
            {/* Header */}
            <div className={`px-6 py-5 flex items-start gap-4 ${themeColors.headerBg}`}>
              <div className="flex-shrink-0 mt-0.5 p-2 rounded-xl bg-slate-900/60 border border-slate-700/50">
                {themeColors.icon}
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white leading-tight">
                  {debrief.outcome_title}
                </h2>
                <div className="flex items-center gap-1.5 mt-1.5 text-xs font-mono text-slate-400">
                  <Info className="w-3.5 h-3.5 text-cyan-400" />
                  <span>OCEG Referansı: <strong className="text-cyan-300">{debrief.oceg_reference}</strong></span>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-6 space-y-5 bg-slate-900/90">
              <div className="text-base leading-relaxed text-slate-300">
                {debrief.explanation}
              </div>
              
              <div className={`p-4 rounded-xl border ${themeColors.cardBg}`}>
                <span className={`block text-xs uppercase tracking-wider font-mono font-bold mb-1.5 ${themeColors.accentText}`}>
                  Ana Fikir (Takeaway)
                </span>
                <p className="text-sm text-slate-200 leading-relaxed font-medium">
                  {debrief.lesson_learned}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 flex justify-end">
              <button 
                onClick={onClose}
                className={`px-6 py-2.5 rounded-xl text-sm font-mono tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-2 ${themeColors.btn}`}
              >
                <span>Anladım, Devam Et</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
