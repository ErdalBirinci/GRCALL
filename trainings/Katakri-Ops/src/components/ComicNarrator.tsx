import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

interface ComicNarratorProps {
  narration?: string;
}

export function ComicNarrator({ narration }: ComicNarratorProps) {
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  useEffect(() => {
    if (!narration) return;
    
    setTypedText('');
    setIsTyping(true);
    
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      setTypedText((prev) => prev + narration[currentIndex]);
      currentIndex++;
      
      if (currentIndex >= narration.length) {
        clearInterval(intervalId);
        setIsTyping(false);
      }
    }, 30); // Typing speed
    
    return () => clearInterval(intervalId);
  }, [narration]);

  if (!narration) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-2xl pointer-events-none"
      >
        <div className="bg-[#1a1a1a] text-[#fdf6e3] border-4 border-white shadow-[8px_8px_0px_#1a1a1a] p-5 relative rounded-sm">
          {/* Noir-style accent corner */}
          <div className="absolute -top-3 -left-3 w-6 h-6 bg-[#ff4757] border-2 border-white transform rotate-45"></div>
          
          <div className="flex items-start gap-4 relative z-10">
            <div className="bg-white p-2 border-2 border-[#1a1a1a] shrink-0 rounded-sm shadow-[2px_2px_0px_#1a1a1a]">
              <Eye className="w-6 h-6 text-[#1a1a1a]" strokeWidth={3} />
            </div>
            <div className="flex-1">
              <span className="block text-[10px] font-black uppercase text-[#ffde03] mb-1 leading-none tracking-widest" aria-hidden="true">
                Narrator
              </span>
              <p className="text-base font-bold text-[#fdf6e3] leading-relaxed italic" aria-hidden="true">
                {typedText}
                {isTyping && <span className="inline-block w-2 h-4 bg-[#ffde03] ml-1 animate-pulse"></span>}
              </p>
              <div className="sr-only" aria-live="polite">
                Narrator says: {narration}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
