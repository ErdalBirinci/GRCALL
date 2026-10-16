import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Domain } from '../types';

interface CharacterGuideProps {
  currentDomain: Domain | null;
}

export function CharacterGuide({ currentDomain }: CharacterGuideProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hint, setHint] = useState<string>('');

  const generateHint = () => {
    if (!currentDomain) return;
    
    // Pick a random concept
    if (currentDomain.concepts.length > 0) {
      const randomConcept = currentDomain.concepts[Math.floor(Math.random() * currentDomain.concepts.length)];
      setHint(`Remember! ${randomConcept.term}: ${randomConcept.def}`);
    } else if (currentDomain.briefing.keyTopics.length > 0) {
      setHint(`Focus on: ${currentDomain.briefing.keyTopics[0]}`);
    } else {
      setHint(`You've got this, agent! Read carefully.`);
    }
  };

  const toggleGuide = () => {
    if (!isOpen) {
      generateHint();
    }
    setIsOpen(!isOpen);
  };

  // Close hint when domain changes
  useEffect(() => {
    setIsOpen(false);
  }, [currentDomain]);

  // Don't show in INTRO or OUTRO where domains might not be active in the same way, 
  // but it's okay to just check currentDomain existence.
  if (!currentDomain) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20, originbottomLeft: true }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 max-w-xs pointer-events-auto origin-bottom-left"
          >
            <div className="relative bg-white border-4 border-black p-4 rounded-2xl comic-shadow-sm z-10">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute -top-3 -right-3 bg-red-500 border-2 border-black rounded-full p-1 hover:bg-red-400"
              >
                <X className="w-4 h-4 text-white" />
              </button>
              <h4 className="font-bangers text-xl text-cyan-600 mb-1">AGENT TIP!</h4>
              <p className="text-sm font-bold font-sans leading-relaxed">{hint}</p>
              {/* Tail pointing down-left to the avatar */}
              <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white border-b-4 border-r-4 border-black transform rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <button
        onClick={toggleGuide}
        className="w-16 h-16 bg-cyan-400 border-4 border-black rounded-full comic-shadow flex items-center justify-center hover:scale-110 hover:bg-cyan-300 transition-transform relative pointer-events-auto"
      >
        <span className="text-3xl" role="img" aria-label="guide">🦸‍♂️</span>
      </button>
    </div>
  );
}
