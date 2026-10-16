import { useGame } from '../context/GameContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, RefreshCcw, Zap } from 'lucide-react';
import { useState } from 'react';

const FLASHCARDS = [
  { term: 'RTO (Recovery Time Objective)', definition: 'The acceptable amount of time to restore a function or system after an outage.' },
  { term: 'RPO (Recovery Point Objective)', definition: 'The maximum acceptable amount of data loss measured in time.' },
  { term: 'BIA (Business Impact Analysis)', definition: 'A systematic process to determine and evaluate the potential effects of an interruption to critical business operations.' },
  { term: 'Risk Appetite', definition: 'The amount and type of risk that an organization is willing to pursue or retain.' },
  { term: 'Risk Tolerance', definition: 'The organization\'s readiness to bear the risk after risk treatment in order to achieve its objectives.' },
  { term: 'Residual Risk', definition: 'The risk remaining after risk treatment.' },
  { term: 'Inherent Risk', definition: 'The risk level before any security controls or mitigations are applied.' },
  { term: 'Control Objective', definition: 'A statement of the desired result or purpose to be achieved by implementing control procedures in a particular process.' },
  { term: 'Defense in Depth', definition: 'The practice of layering security controls and defenses in an IT system so that if one fails, another is there to thwart an attack.' },
  { term: 'Incident Response Plan', definition: 'A documented, organized approach for addressing and managing the aftermath of a security breach or cyberattack.' },
];

export function FlashcardModal() {
  const { state, dispatch } = useGame();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!state.showFlashcards) return null;

  const currentCard = FLASHCARDS[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % FLASHCARDS.length);
    }, 150);
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-sm font-neue"
      >
        <div className="absolute top-6 right-6">
          <button 
            onClick={() => dispatch({ type: 'TOGGLE_FLASHCARDS' })}
            className="hero-btn text-black bg-yellow-300 p-2.5 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_#000] cursor-pointer"
          >
            <X className="w-7 h-7 stroke-[3]" />
          </button>
        </div>

        <div className="w-full max-w-xl flex flex-col items-center">
          <div className="bg-yellow-300 border-3 border-black px-4 py-1.5 rounded-2xl shadow-[3px_3px_0px_0px_#000] text-black font-black font-bangers text-lg mb-6 uppercase flex items-center gap-2">
            <Zap className="w-5 h-5 fill-black stroke-[2]" />
            <span>FLASHCARD MODE</span>
            <span className="text-black">|</span>
            <span>{currentIndex + 1} / {FLASHCARDS.length}</span>
          </div>

          <div 
            className="w-full h-80 relative cursor-pointer"
            style={{ perspective: 1000 }}
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <motion.div
              initial={false}
              animate={{ rotateX: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
              className="w-full h-full absolute"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front */}
              <div 
                className="absolute w-full h-full backface-hidden bg-white rounded-3xl shadow-[8px_8px_0px_0px_#000] border-4 border-black flex flex-col items-center justify-center p-8 text-center bg-halftone"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="text-xs font-black font-bangers uppercase tracking-wider text-black bg-cyan-300 px-3 py-1 rounded-md border border-black mb-4 shadow-[1px_1px_0px_0px_#000]">
                  CISM TERM
                </div>
                <h2 className="text-3xl font-black font-bangers text-black leading-tight">
                  {currentCard.term.toUpperCase()}
                </h2>
                <div className="absolute bottom-6 flex items-center gap-2 text-stone-700 text-xs font-black font-bangers uppercase tracking-wider">
                  <RefreshCcw className="w-4 h-4 stroke-[2.5]" /> TAP TO REVEAL DEFINITION
                </div>
              </div>

              {/* Back */}
              <div 
                className="absolute w-full h-full bg-cyan-300 rounded-3xl shadow-[8px_8px_0px_0px_#000] border-4 border-black flex flex-col items-center justify-center p-8 text-center"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateX(180deg)' }}
              >
                <div className="text-xs font-black font-bangers uppercase tracking-wider text-black bg-yellow-300 px-3 py-1 rounded-md border border-black mb-4 shadow-[1px_1px_0px_0px_#000]">
                  OFFICIAL DEFINITION
                </div>
                <p className="text-xl font-extrabold text-black font-neue leading-relaxed">
                  "{currentCard.definition}"
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 flex gap-4 w-full">
            <button 
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              className="hero-btn flex-1 bg-yellow-300 hover:bg-yellow-400 text-black font-black font-bangers text-xl py-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] cursor-pointer uppercase tracking-wider"
            >
              NEXT FLASHCARD ➔
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
