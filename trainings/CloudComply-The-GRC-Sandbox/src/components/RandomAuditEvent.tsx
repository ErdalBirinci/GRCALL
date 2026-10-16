import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface AuditEventData {
  id: string;
  title: string;
  description: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

interface Props {
  event: AuditEventData | null;
  onClose: (logMsg: string, isSuccess: boolean) => void;
}

export function RandomAuditEvent({ event, onClose }: Props) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ message: string, isCorrect: boolean } | null>(null);

  if (!event) return null;

  const handleSelect = (option: any) => {
    if (selectedOption) return;
    setSelectedOption(option.id);
    setFeedback({ message: option.feedback, isCorrect: option.isCorrect });
    
    setTimeout(() => {
      onClose(`Responded to ${event.title}: ${option.label}. ${option.feedback}`, option.isCorrect);
      setSelectedOption(null);
      setFeedback(null);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-lg comic-panel overflow-hidden flex flex-col"
      >
        <div className="bg-amber-500 p-6 text-white relative">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2.5 py-1 bg-amber-600/30 text-amber-100 text-[10px] font-bold rounded-full uppercase tracking-wider flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" />
              Priority Interrupt
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight mb-2 font-display">{event.title}</h2>
          <p className="text-amber-100 text-sm">{event.description}</p>
        </div>

        <div className="p-6">
          <p className="text-sm font-bold text-black uppercase tracking-widest mb-4">Required Action</p>
          <div className="space-y-3">
            {event.options.map(option => {
              const isSelected = selectedOption === option.id;
              const isWrong = isSelected && !option.isCorrect;
              const isRight = isSelected && option.isCorrect;

              let cardClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4 ";
              if (isWrong) {
                cardClass += "border-rose-500 bg-rose-50";
              } else if (isRight) {
                cardClass += "border-emerald-500 bg-emerald-50";
              } else if (selectedOption) {
                cardClass += "border-slate-100 bg-yellow-50 opacity-50 cursor-not-allowed";
              } else {
                cardClass += "border-slate-200 bg-white hover:border-amber-500 hover:shadow-md cursor-pointer";
              }

              return (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option)}
                  disabled={!!selectedOption}
                  className={cardClass}
                >
                  <div className="mt-0.5 shrink-0">
                    {isWrong ? <XCircle className="w-5 h-5 text-rose-500" /> : 
                     isRight ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : 
                     <div className="w-5 h-5 rounded-full border-2 border-slate-300" />}
                  </div>
                  <span className={`text-sm font-medium ${isWrong ? 'text-rose-900' : isRight ? 'text-emerald-900' : 'text-black'}`}>
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mt-6 border rounded-xl p-4 flex gap-3 items-start ${feedback.isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}
              >
                {feedback.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className={`text-sm font-bold uppercase tracking-widest mb-1 ${feedback.isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                    {feedback.isCorrect ? 'Correct Decision' : 'Compliance Violation'}
                  </h4>
                  <p className={`text-sm ${feedback.isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>{feedback.message}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
