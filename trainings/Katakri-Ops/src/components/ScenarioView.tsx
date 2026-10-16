import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scenario, Option } from '../types';
import { ComicPanel } from './ComicPanel';
import { InkSplatter } from './InkSplatter';
import { ChevronRight, RefreshCcw, Pen, BookOpen, Lightbulb } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ScenarioViewProps {
  key?: React.Key;
  scenario: Scenario;
  onComplete: (isCorrect: boolean, option?: Option) => void;
}

export function ScenarioView({ scenario, onComplete }: ScenarioViewProps) {
  const [showQuestion, setShowQuestion] = useState(false);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [notes, setNotes] = useState('');
  
  const [hintCountdown, setHintCountdown] = useState(15);
  const [hintAvailable, setHintAvailable] = useState(false);
  const [showTutorialNotes, setShowTutorialNotes] = useState(() => {
    return localStorage.getItem('katakri_tutorial_notes') !== 'true';
  });
  const [showTutorialHint, setShowTutorialHint] = useState(() => {
    return localStorage.getItem('katakri_tutorial_hint') !== 'true';
  });

  useEffect(() => {
    setShowQuestion(false);
    setSelectedOption(null);
    setNotes('');
    setHintCountdown(15);
    setHintAvailable(false);
    const timer = setTimeout(() => {
      setShowQuestion(true);
    }, scenario.dialogue.length * 500 + 1000);
    return () => clearTimeout(timer);
  }, [scenario]);

  useEffect(() => {
    let timer: number;
    if (showQuestion && !selectedOption && !hintAvailable && hintCountdown > 0) {
      timer = window.setInterval(() => {
        setHintCountdown(prev => {
          if (prev <= 1) {
            setHintAvailable(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [showQuestion, selectedOption, hintAvailable, hintCountdown]);

  const sector = scenario.id.toLowerCase().startsWith('t-') ? 'T' :
                 scenario.id.toLowerCase().startsWith('f-') ? 'F' :
                 scenario.id.toLowerCase().startsWith('i-') ? 'I' : 'none';

  const sectorColors: Record<string, string> = {
    'T': 'border-[#00a8ff]',
    'F': 'border-[#ff4757]',
    'I': 'border-[#7bed9f]',
    'none': 'border-[#1a1a1a]'
  };

  const sectorThickness: Record<string, string> = {
    'T': 'border-[6px]',
    'F': 'border-[12px]',
    'I': 'border-[10px]',
    'none': 'border-[8px]'
  };

  return (
    <div 
      className={clsx(
        "flex flex-col w-full max-w-4xl mx-auto pb-20 bg-white p-4 md:p-8 relative shadow-[16px_16px_0px_#1a1a1a] mb-12",
        sectorColors[sector],
        sectorThickness[sector]
      )}
      role="main"
      aria-label={`Scenario: ${scenario.title}`}
    >
      
      <div className="bg-[#00a8ff] border-4 border-[#1a1a1a] shadow-[8px_8px_0px_#1a1a1a] p-4 mb-8 text-center mt-4 relative">
        <div className="absolute top-2 left-2 bg-white px-3 py-1 border-2 border-[#1a1a1a] font-black italic uppercase text-sm z-10">
          {scenario.chapter}
        </div>
        <h1 className="text-3xl font-black uppercase text-white drop-shadow-[2px_2px_0px_#1a1a1a] mt-6 leading-tight">
          {scenario.title}
        </h1>
      </div>

      <div className="w-full flex flex-col items-center">
        {scenario.dialogue.map((dlg, idx) => (
          <ComicPanel key={idx} dialogue={dlg} index={idx} />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full bg-[#f6e58d] border-4 border-[#1a1a1a] p-4 shadow-[8px_8px_0px_#1a1a1a] mt-12 mb-4 flex flex-col relative -rotate-1 hover:rotate-0 transition-transform duration-300"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff4757] w-12 h-4 border-2 border-[#1a1a1a] skew-x-[20deg] shadow-[2px_2px_0px_#1a1a1a]"></div>
        <div className="flex items-center gap-2 mb-3 border-b-4 border-[#1a1a1a] pb-2">
          <Pen className="w-5 h-5 text-[#1a1a1a]" strokeWidth={3} />
          <h3 className="font-black uppercase text-lg tracking-tight text-[#1a1a1a]">Field Notes</h3>
        </div>
        <textarea 
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          aria-label="Field notes"
          className="w-full min-h-[120px] bg-transparent border-none resize-y outline-none font-bold text-[#1a1a1a] placeholder:text-[#1a1a1a]/40 font-sans leading-relaxed"
          placeholder="Jot down observations, potential violations, or key findings here..."
          spellCheck={false}
        />
        <AnimatePresence>
          {showTutorialNotes && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute -top-24 left-0 md:-left-12 z-30 w-64 bg-white border-4 border-[#1a1a1a] p-4 shadow-[6px_6px_0px_#1a1a1a] rounded-2xl rounded-bl-none"
            >
              <div className="absolute -bottom-5 left-4 w-8 h-8 bg-white border-l-4 border-b-4 border-[#1a1a1a] transform skew-x-12 -translate-x-2"></div>
              <p className="font-bold text-sm text-[#1a1a1a] mb-3 leading-tight">Use Field Notes to jot down findings and build your case before answering!</p>
              <button onClick={() => { setShowTutorialNotes(false); localStorage.setItem('katakri_tutorial_notes', 'true'); }} className="bg-[#ffde03] px-3 py-1 border-2 border-[#1a1a1a] font-black uppercase text-xs shadow-[2px_2px_0px_#1a1a1a] active:translate-y-0.5 active:shadow-[0px_0px_0px_#1a1a1a] cursor-pointer">Got it!</button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {showQuestion && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-white border-4 border-[#1a1a1a] p-6 shadow-[8px_8px_0px_#1a1a1a] mt-8 flex flex-col relative"
          >
            {scenario.hint && !selectedOption && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: 10, y: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: -2, y: 0 }}
                transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
                className={clsx(
                  "absolute -top-16 -right-4 md:-right-12 z-20 bg-white border-4 border-[#1a1a1a] p-4 shadow-[6px_6px_0px_#1a1a1a] rounded-2xl rounded-br-none transition-all duration-300",
                  hintAvailable ? "w-64" : "w-auto"
                )}
              >
                <div className="absolute -bottom-5 right-0 w-8 h-8 bg-white border-r-4 border-b-4 border-[#1a1a1a] transform -skew-x-12 translate-x-2"></div>
                <div className="flex items-start gap-2 relative z-10">
                  <Lightbulb className={clsx("w-5 h-5 shrink-0 mt-0.5 drop-shadow-[1px_1px_0px_#1a1a1a]", hintAvailable ? "text-[#ffde03]" : "text-gray-400")} strokeWidth={3} />
                  <div>
                    <span className="block text-[10px] font-black uppercase text-[#1a1a1a] mb-0.5 leading-none">
                      {hintAvailable ? "Quick Tip" : `Hint in: ${hintCountdown}s`}
                    </span>
                    {hintAvailable && (
                      <motion.p 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="text-xs font-bold leading-tight"
                      >
                        {scenario.hint}
                      </motion.p>
                    )}
                  </div>
                </div>
                <AnimatePresence>
                  {showTutorialHint && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute -top-32 right-0 z-30 w-56 bg-white border-4 border-[#1a1a1a] p-4 shadow-[6px_6px_0px_#1a1a1a] rounded-2xl rounded-br-none"
                    >
                      <div className="absolute -bottom-5 right-4 w-8 h-8 bg-white border-r-4 border-b-4 border-[#1a1a1a] transform skew-x-12 translate-x-2"></div>
                      <p className="font-bold text-sm text-[#1a1a1a] mb-3 leading-tight">Stuck? A hint will reveal itself after the countdown.</p>
                      <button onClick={() => { setShowTutorialHint(false); localStorage.setItem('katakri_tutorial_hint', 'true'); }} className="bg-[#7bed9f] px-3 py-1 border-2 border-[#1a1a1a] font-black uppercase text-xs shadow-[2px_2px_0px_#1a1a1a] active:translate-y-0.5 active:shadow-[0px_0px_0px_#1a1a1a] cursor-pointer">Understood</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
            
            <div className="w-full border-b-4 border-[#1a1a1a] pb-4 mb-4 flex flex-col items-start bg-[#2f3542] text-white p-4 -mt-6 -mx-6 w-[calc(100%+3rem)]">
              <span className="text-[10px] uppercase font-bold text-[#7bed9f]">Decision Point</span>
              <h4 className="text-xl font-black uppercase leading-tight italic" id="decision-point-question">{scenario.question}</h4>
            </div>
            
            <div className="space-y-4" role="radiogroup" aria-labelledby="decision-point-question">
              {scenario.options.map((opt, i) => {
                const isSelected = selectedOption?.id === opt.id;
                const showFeedback = selectedOption !== null;
                const isCorrect = opt.isCorrect;
                
                let btnClass = "bg-[#f1f2f6] hover:bg-[#ffde03]";
                
                if (showFeedback) {
                  if (isSelected) {
                    btnClass = isCorrect ? "bg-[#7bed9f]" : "bg-[#ff4757] text-white";
                  } else if (isCorrect) {
                    btnClass = "bg-[#7bed9f] border-dashed border-4 border-[#1a1a1a]";
                  } else {
                    btnClass = "bg-[#e0e0e0] opacity-50";
                  }
                }

                const optionLetter = String.fromCharCode(65 + i);

                return (
                  <button
                    key={opt.id}
                    disabled={showFeedback}
                    onClick={() => setSelectedOption(opt)}
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`Option ${optionLetter}: ${opt.text}`}
                    className={twMerge(clsx(
                      "w-full text-left p-4 border-4 border-[#1a1a1a] font-bold text-lg transition-all shadow-[4px_4px_0px_#1a1a1a] flex flex-col items-start relative overflow-hidden",
                      !showFeedback && "active:translate-y-1 active:shadow-[0px_0px_0px_#1a1a1a]",
                      btnClass
                    ))}
                  >
                    {showFeedback && isSelected && isCorrect && <InkSplatter />}
                    <span className={clsx(
                      "text-[10px] px-2 mb-1 relative z-10",
                      showFeedback && isSelected && !isCorrect ? "bg-white text-[#ff4757]" : "bg-[#1a1a1a] text-white"
                    )}>
                      OPTION {optionLetter}
                    </span>
                    <span className="text-sm md:text-base font-bold uppercase leading-tight relative z-10">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {selectedOption && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6"
                >
                  <div 
                    role="alert"
                    aria-live="assertive"
                    className={clsx(
                      "p-4 border-4 border-[#1a1a1a]",
                      selectedOption.isCorrect ? "bg-[#7bed9f] text-[#1a1a1a]" : "bg-[#ff6b81] text-[#1a1a1a]"
                    )}
                  >
                    <h4 className="font-black uppercase text-2xl mb-2 flex items-center gap-2">
                      {selectedOption.isCorrect ? "Audit Success" : "Audit Failure"}
                    </h4>
                    <p className="font-bold text-lg mb-4">{selectedOption.feedback}</p>
                    
                    <div className="bg-white border-2 border-[#1a1a1a] p-3 text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <span className="block font-black uppercase text-[10px] text-gray-500 mb-1">Related Manual Section</span>
                        <span className="font-bold">{scenario.chapter}</span>
                      </div>
                      <button 
                        onClick={() => window.dispatchEvent(new CustomEvent('open-field-manual'))}
                        className="bg-[#1a1a1a] text-white px-4 py-2 uppercase font-black text-xs flex items-center gap-2 hover:bg-[#ffde03] hover:text-[#1a1a1a] transition-colors whitespace-nowrap shadow-[2px_2px_0px_#1a1a1a] active:translate-y-1 active:shadow-[0px_0px_0px_#1a1a1a] cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" strokeWidth={3} /> Review Protocol
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={() => onComplete(selectedOption.isCorrect, selectedOption)}
                      className="flex items-center px-6 py-3 bg-[#00a8ff] hover:bg-[#00a8ff]/80 text-white border-4 border-[#1a1a1a] font-black text-xl shadow-[4px_4px_0px_#1a1a1a] active:translate-y-1 active:shadow-[0px_0px_0px_#1a1a1a] transition-all uppercase italic"
                    >
                      {selectedOption.isCorrect ? 'Next Phase' : 'Override & Retry'}
                      {selectedOption.isCorrect ? <ChevronRight className="ml-2" /> : <RefreshCcw className="ml-2" />}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
