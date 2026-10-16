import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function TutorialOverlay({ step, setStep, closeTutorial }: { step: number, setStep: (s: number) => void, closeTutorial: () => void }) {
  const [rect, setRect] = useState<DOMRect | null>(null);

  let targetId = '';
  let message = '';
  let position: 'top' | 'bottom' | 'left' | 'right' = 'bottom';

  if (step === 1) {
    targetId = 'tutorial-evidence-tabs';
    message = 'Read through the documents here.';
    position = 'bottom';
  } else if (step === 2) {
    targetId = 'tutorial-highlight-area';
    message = 'Use your mouse to highlight suspicious text. Try highlighting the fake sender email.';
    position = 'bottom';
  } else if (step === 3) {
    targetId = 'tutorial-clue-board-tab';
    message = 'Great! Your clues appear here. Drag them into a logical sequence.';
    position = 'right';
  } else if (step === 4) {
    targetId = 'tutorial-verdict-input';
    message = 'Now, type the missing security control (e.g., MFA) to close the audit.';
    position = 'top';
  }

  useEffect(() => {
    const updateRect = () => {
      const el = document.getElementById(targetId);
      if (el) setRect(el.getBoundingClientRect());
    };
    updateRect();
    const interval = setInterval(updateRect, 500);
    window.addEventListener('resize', updateRect);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', updateRect);
    };
  }, [targetId]);

  if (step === 0 || !rect) return null;

  let tooltipStyle: React.CSSProperties = {};
  if (position === 'bottom') {
    tooltipStyle = { top: rect.bottom + 16, left: Math.max(16, rect.left) };
  } else if (position === 'top') {
    tooltipStyle = { bottom: window.innerHeight - rect.top + 16, left: Math.max(16, rect.left) };
  } else if (position === 'right') {
    tooltipStyle = { top: rect.top, left: rect.right + 16 };
  } else if (position === 'left') {
    tooltipStyle = { top: rect.top, right: window.innerWidth - rect.left + 16 };
  }

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      <svg className="absolute inset-0 w-full h-full transition-all duration-500 ease-in-out">
        <defs>
          <mask id="hole">
            <rect width="100%" height="100%" fill="white" />
            <rect 
              x={rect.left - 8} 
              y={rect.top - 8} 
              width={rect.width + 16} 
              height={rect.height + 16} 
              rx="8" 
              fill="black" 
            />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="rgba(0, 0, 0, 0.6)" mask="url(#hole)" />
      </svg>
      
      <AnimatePresence mode="wait">
        <motion.div 
          key={step}
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="absolute comic-speech-bubble max-w-xs pointer-events-auto"
          style={tooltipStyle}
        >
          <div className="flex justify-between items-center mb-2">
            <div className="text-xs font-bold uppercase tracking-widest text-gray-500">Tutorial {step}/4</div>
            <button onClick={closeTutorial} className="text-blue-500 hover:text-blue-700 text-xs font-bold underline">Skip</button>
          </div>
          <p className="text-lg text-black font-bold leading-tight">{message}</p>
          
          {step === 1 && (
            <button 
              onClick={() => setStep(2)} 
              className="mt-4 comic-button comic-button-blue w-full px-4 py-2 text-sm"
            >
              Continue
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
