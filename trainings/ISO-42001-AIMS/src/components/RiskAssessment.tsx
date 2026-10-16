import React, { useState } from 'react';
import { RiskScenario } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Fingerprint, Database, CheckSquare, XOctagon } from 'lucide-react';
import { playSound } from '../utils/audio';

interface RiskAssessmentProps {
  scenario: RiskScenario;
  onComplete: () => void;
  onScoreChange: (change: number) => void;
}

export const RiskAssessment: React.FC<RiskAssessmentProps> = ({ scenario, onComplete, onScoreChange }) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showComicEffect, setShowComicEffect] = useState<'POW' | 'BAM' | null>(null);

  const selectedOption = scenario.options.find(o => o.id === selectedOptionId);

  const handleSubmit = () => {
    if (!selectedOptionId) return;
    setHasSubmitted(true);
    
    if (selectedOption?.isCorrect) {
      playSound('success');
      setShowComicEffect('POW');
    } else {
      playSound('error');
      setShowComicEffect('BAM');
      onScoreChange(-15); // Hata yapmanın cezası biraz daha büyük
    }

    setTimeout(() => setShowComicEffect(null), 1500);
  };

  const handleNext = () => {
    if (selectedOption?.isCorrect) {
      playSound('click');
      onComplete();
    } else {
      playSound('click');
      setHasSubmitted(false);
      setSelectedOptionId(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-[#fdf6e3] border-[6px] border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col my-auto relative"
    >
      <div className="absolute -top-6 -right-6 bg-red-600 text-white border-4 border-black px-6 py-3 transform rotate-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20">
        <h2 className="font-black text-2xl italic uppercase tracking-tighter flex items-center gap-2">
          <ShieldAlert size={28} />
          RISK DETECTED!
        </h2>
      </div>

      <div className="bg-white border-4 border-black p-6 mb-8 mt-6 shadow-[inset_4px_4px_0px_0px_rgba(0,0,0,0.1)] relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-10">
          <Fingerprint size={120} />
        </div>
        <h3 className="font-black uppercase text-sm text-red-600 mb-2">Case File: AI Impact Incident</h3>
        <p className="font-bold text-xl italic leading-relaxed text-slate-800 relative z-10">
          {scenario.description}
        </p>
      </div>

      <h4 className="font-black text-lg uppercase mb-4 tracking-wide">Select ISO 42001 Annex A Control to Mitigate:</h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        {scenario.options.map((option, idx) => {
          const isSelected = selectedOptionId === option.id;
          const showSuccess = hasSubmitted && isSelected && option.isCorrect;
          const showError = hasSubmitted && isSelected && !option.isCorrect;

          let bgClass = 'bg-white hover:bg-slate-100';
          if (isSelected) bgClass = 'bg-yellow-400';
          if (showSuccess) bgClass = 'bg-green-400';
          if (showError) bgClass = 'bg-red-400';

          return (
            <button
              key={option.id}
              disabled={hasSubmitted}
              onClick={() => setSelectedOptionId(option.id)}
              className={`relative border-4 border-black p-4 text-left transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-start overflow-hidden ${bgClass} ${hasSubmitted ? 'cursor-default' : 'cursor-pointer hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'}`}
            >
              <div className="font-black text-xs uppercase mb-2 opacity-50 flex items-center gap-1">
                <Database size={12} /> Control {idx + 1}
              </div>
              <p className="text-sm font-bold leading-tight flex-1">{option.text}</p>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {hasSubmitted && selectedOption && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`mt-8 p-4 border-4 border-black flex items-start gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${selectedOption.isCorrect ? 'bg-green-400' : 'bg-red-400'}`}
          >
            {selectedOption.isCorrect ? <CheckSquare size={40} className="text-black shrink-0" /> : <XOctagon size={40} className="text-black shrink-0" />}
            <div>
              <h3 className="font-black text-2xl uppercase italic mb-1">
                {selectedOption.isCorrect ? 'THREAT MITIGATED!' : 'SYSTEM BREACH!'}
              </h3>
              <p className="text-base font-bold bg-white p-2 border-2 border-black inline-block mt-2">
                {selectedOption.feedback}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex justify-end">
        {!hasSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedOptionId}
            className={`font-black uppercase text-xl px-10 py-4 border-4 border-black transition-all ${selectedOptionId ? 'bg-cyan-400 text-black cursor-pointer shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]'}`}
          >
            APPLY CONTROL
          </button>
        ) : (
          <button
            onClick={handleNext}
            className={`font-black uppercase text-xl px-10 py-4 border-4 border-black text-black cursor-pointer shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all ${selectedOption?.isCorrect ? 'bg-green-500' : 'bg-yellow-400'}`}
          >
            {selectedOption?.isCorrect ? 'PROCEED' : 'TRY ANOTHER CONTROL'}
          </button>
        )}
      </div>

      {/* Comic Action Popups */}
      <AnimatePresence>
        {showComicEffect === 'POW' && (
          <motion.div
            initial={{ scale: 0, rotate: -45, opacity: 0 }}
            animate={{ scale: [1.2, 1], rotate: 10, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
          >
            <div className="relative">
              <svg width="200" height="200" viewBox="0 0 100 100" className="fill-green-400 stroke-black stroke-[3px]">
                 <path d="M50 0 L60 30 L100 20 L70 50 L90 90 L50 70 L10 90 L30 50 L0 20 L40 30 Z" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-bangers text-5xl text-black">POW!</span>
              </div>
            </div>
          </motion.div>
        )}
        {showComicEffect === 'BAM' && (
          <motion.div
            initial={{ scale: 0, rotate: 45, opacity: 0 }}
            animate={{ scale: [1.5, 1.2], rotate: -15, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
          >
            <div className="relative">
              <svg width="250" height="200" viewBox="0 0 100 100" className="fill-red-500 stroke-black stroke-[4px]">
                 <polygon points="50,10 65,40 95,50 65,60 50,90 35,60 5,50 35,40" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-bangers text-6xl text-white drop-shadow-[2px_2px_0_#000]">BAM!</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
