import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../data/simulationData';
import { X, RotateCw, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface FlashcardDeckProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({ isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!isOpen) return null;

  const currentTerm = GLOSSARY_TERMS[currentIndex];

  const handleNext = () => {
    soundFX.playClick();
    setIsFlipped(false);
    setCurrentIndex((currentIndex + 1) % GLOSSARY_TERMS.length);
  };

  const handlePrev = () => {
    soundFX.playClick();
    setIsFlipped(false);
    setCurrentIndex((currentIndex - 1 + GLOSSARY_TERMS.length) % GLOSSARY_TERMS.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-amber-50 border-4 border-slate-900 rounded-3xl max-w-2xl w-full flex flex-col shadow-[8px_8px_0px_0px_#0f172a] overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-amber-400 p-4 px-6 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-black uppercase font-mono tracking-wider">ISO 31000 Flashcard Review Deck</h2>
          </div>
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="p-1 bg-white text-slate-900 hover:bg-amber-100 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Card Body */}
        <div className="p-8 space-y-6 flex flex-col items-center">
          <div className="text-xs font-mono font-black text-slate-500 uppercase tracking-widest">
            Card {currentIndex + 1} of {GLOSSARY_TERMS.length}
          </div>

          <div
            onClick={() => { soundFX.playClick(); setIsFlipped(!isFlipped); }}
            className={`w-full min-h-[260px] bg-white border-4 border-slate-900 rounded-3xl p-8 shadow-[6px_6px_0px_0px_#0f172a] cursor-pointer flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.01] ${
              isFlipped ? 'bg-amber-100/80' : 'bg-white'
            }`}
          >
            <span className="text-xs font-mono font-black uppercase text-amber-800 bg-amber-200 px-3 py-1 rounded-full border-2 border-slate-900 mb-4">
              {currentTerm.isoClause}
            </span>

            {!isFlipped ? (
              <div className="space-y-3">
                <h3 className="text-3xl font-black text-slate-900 font-mono">{currentTerm.term}</h3>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">(Click card to reveal definition)</p>
              </div>
            ) : (
              <div className="space-y-3">
                <h4 className="text-sm font-black uppercase font-mono text-slate-500">Definition:</h4>
                <p className="text-lg font-bold text-slate-900 leading-relaxed">{currentTerm.definition}</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider pt-2">(Click card to flip back)</p>
              </div>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between w-full pt-2">
            <button
              onClick={handlePrev}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-white hover:bg-amber-100 text-slate-900 font-black rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a] text-xs uppercase"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            <button
              onClick={() => { soundFX.playClick(); setIsFlipped(!isFlipped); }}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-slate-900 text-amber-400 font-black rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] text-xs uppercase"
            >
              <RotateCw className="w-4 h-4" /> Flip Card
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-white hover:bg-amber-100 text-slate-900 font-black rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_0px_#0f172a] text-xs uppercase"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white p-4 px-6 border-t-4 border-slate-900 flex justify-end">
          <button
            onClick={() => { soundFX.playClick(); onClose(); }}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#f59e0b] text-xs uppercase"
          >
            Close Deck
          </button>
        </div>
      </div>
    </div>
  );
};
