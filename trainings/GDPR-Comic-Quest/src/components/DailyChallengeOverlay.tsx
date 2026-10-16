import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, CheckCircle, AlertTriangle, PlayCircle } from 'lucide-react';
import { dailyChallenges, DailyChallenge } from '../data/dailyChallenges';

export interface DailyChallengeOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DailyChallengeOverlay: React.FC<DailyChallengeOverlayProps> = ({ isOpen, onClose }) => {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasCompletedToday, setHasCompletedToday] = useState(false);

  useEffect(() => {
    // Basic daily challenge logic: pick one based on the day of the year
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    
    const challengeIndex = dayOfYear % dailyChallenges.length;
    setChallenge(dailyChallenges[challengeIndex]);

    const lastCompletedDate = localStorage.getItem('lastDailyChallengeDate');
    const todayString = today.toISOString().split('T')[0];
    
    if (lastCompletedDate === todayString) {
      setHasCompletedToday(true);
    }
  }, [isOpen]);

  const handleSelectOption = (index: number) => {
    if (selectedOption !== null || hasCompletedToday) return;
    
    setSelectedOption(index);
    
    // Mark as completed today
    const todayString = new Date().toISOString().split('T')[0];
    localStorage.setItem('lastDailyChallengeDate', todayString);
  };

  const handleClose = () => {
    onClose();
    // Reset selection for next time if they close without completing (though we might want to preserve it)
    if (hasCompletedToday) {
      // Keep it as completed
    } else {
      setSelectedOption(null);
    }
  };

  if (!isOpen || !challenge) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[400] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white comic-border-lg w-full max-w-2xl relative shadow-[16px_16px_0_0_#000] overflow-hidden"
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 bg-black text-white p-2 comic-border hover:bg-[#FF6600] hover:scale-110 transition-all z-10"
            >
              <X size={24} />
            </button>

            <div className="bg-[#FFF100] text-black p-6 comic-border-b flex items-center gap-4">
              <Calendar size={40} className="shrink-0" />
              <div>
                <h2 className="impact-text text-3xl md:text-4xl tracking-wider uppercase leading-none">Daily Challenge</h2>
                <p className="font-sans font-bold text-sm mt-1">Keep your GDPR instincts sharp.</p>
              </div>
            </div>

            <div className="p-8 flex flex-col gap-6">
              {hasCompletedToday && selectedOption === null ? (
                <div className="text-center py-12">
                  <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
                  <h3 className="impact-text text-3xl mb-2">YOU DID IT!</h3>
                  <p className="font-sans font-bold text-xl text-gray-700">You've already completed today's challenge.</p>
                  <p className="font-sans text-gray-500 mt-2">Come back tomorrow for a new scenario.</p>
                </div>
              ) : (
                <>
                  <div className="bg-gray-100 comic-border p-6 relative">
                    <div className="absolute -top-3 -left-3 bg-[#FF6600] text-white comic-border px-3 py-1 impact-text text-xl">
                      SCENARIO
                    </div>
                    <p className="font-sans font-bold text-xl mt-2 leading-relaxed">
                      {challenge.scenario}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    {challenge.options.map((option, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = option.isCorrect;
                      const showResult = selectedOption !== null;

                      let buttonClass = "bg-white text-black hover:bg-gray-100 hover:scale-[1.02]";
                      
                      if (showResult) {
                        if (isSelected) {
                          buttonClass = isCorrect ? "bg-green-400 text-black border-4 border-black" : "bg-red-500 text-white border-4 border-black";
                        } else if (isCorrect) {
                          buttonClass = "bg-green-200 text-black opacity-80 border-4 border-green-500";
                        } else {
                          buttonClass = "bg-gray-200 text-gray-500 opacity-50 grayscale";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => handleSelectOption(idx)}
                          disabled={showResult}
                          className={`comic-border p-4 text-left font-sans font-bold text-lg transition-all flex flex-col gap-2 ${buttonClass}`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <span>{option.text}</span>
                            {showResult && isSelected && isCorrect && <CheckCircle className="shrink-0" />}
                            {showResult && isSelected && !isCorrect && <AlertTriangle className="shrink-0" />}
                          </div>
                          
                          {showResult && (isSelected || isCorrect) && (
                            <div className={`text-sm mt-2 p-3 comic-border ${isCorrect ? 'bg-white text-black' : 'bg-black text-white'}`}>
                              <span className="font-black uppercase tracking-widest text-xs mb-1 block">Feedback:</span>
                              {option.feedback}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  
                  {selectedOption !== null && (
                     <motion.div
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       className="flex justify-center mt-4"
                     >
                        <button
                          onClick={handleClose}
                          className="bg-black text-white px-8 py-3 comic-border impact-text text-xl tracking-widest hover:bg-[#FF6600] transition-colors flex items-center gap-2"
                        >
                          <PlayCircle /> CONTINUE
                        </button>
                     </motion.div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
