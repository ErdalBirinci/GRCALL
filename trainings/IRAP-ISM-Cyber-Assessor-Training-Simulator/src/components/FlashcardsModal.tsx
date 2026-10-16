import React, { useState } from 'react';
import { ISM_CONTROLS_DATABASE } from '../data/ismControlsData';
import { GLOSSARY_ITEMS } from '../data/glossaryData';
import { BookOpen, RefreshCw, CheckCircle2, XCircle, X } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface FlashcardsModalProps {
  onClose: () => void;
}

interface Flashcard {
  id: string;
  category: string;
  frontTitle: string;
  frontSubtitle: string;
  backText: string;
  backHighlight: string;
}

const CARDS: Flashcard[] = [
  ...ISM_CONTROLS_DATABASE.map(c => ({
    id: c.id,
    category: `ISM Control (${c.classification})`,
    frontTitle: `${c.id}: ${c.title}`,
    frontSubtitle: c.guideline,
    backText: c.description,
    backHighlight: `Audit Evidence: ${c.auditEvidence}`
  })),
  ...GLOSSARY_ITEMS.map(g => ({
    id: g.term,
    category: `Acronym Glossary (${g.category})`,
    frontTitle: g.term,
    frontSubtitle: g.fullName,
    backText: g.definition,
    backHighlight: `ISM Context: ${g.ismContext}`
  }))
];

export const FlashcardsModal: React.FC<FlashcardsModalProps> = ({ onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  const card = CARDS[currentIndex];

  const handleFlip = () => {
    soundFx.playClick();
    setIsFlipped(!isFlipped);
  };

  const handleNext = (mastered: boolean) => {
    soundFx.playClick();
    if (mastered && !masteredIds.includes(card.id)) {
      setMasteredIds([...masteredIds, card.id]);
    }
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % CARDS.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white comic-border-lg rounded-3xl max-w-xl w-full p-6 relative shadow-2xl bg-halftone-yellow">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-200 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-amber-500" />
            <h3 className="font-black text-slate-900 text-lg">ISM & IRAP Spaced-Repetition Flashcards</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-900 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="flex items-center justify-between text-xs font-black text-slate-700 mb-4">
          <span>Card {currentIndex + 1} of {CARDS.length}</span>
          <span className="text-emerald-600">Mastered: {masteredIds.length} / {CARDS.length}</span>
        </div>

        {/* Flip Card Container */}
        <div
          onClick={handleFlip}
          className="min-h-[260px] bg-white border-3 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0px_#0f172a] cursor-pointer flex flex-col justify-between transition-all hover:scale-[1.01] mb-6 relative group select-none"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-amber-400 text-slate-950 rounded border border-slate-900">
              {card.category}
            </span>
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-amber-600 transition-colors flex items-center gap-1">
              <RefreshCw className="w-3 h-3" /> Click to Flip Card
            </span>
          </div>

          {!isFlipped ? (
            /* Front of card */
            <div className="my-auto text-center">
              <h4 className="text-xl font-black text-slate-900 mb-2">{card.frontTitle}</h4>
              <p className="text-xs font-bold text-amber-700">{card.frontSubtitle}</p>
            </div>
          ) : (
            /* Back of card */
            <div className="my-auto text-left space-y-3">
              <p className="text-xs text-slate-800 font-medium leading-relaxed">{card.backText}</p>
              <div className="p-2.5 bg-cyan-50 border border-cyan-200 rounded-xl text-[11px] font-bold text-cyan-950">
                💡 {card.backHighlight}
              </div>
            </div>
          )}

          <div className="text-[10px] font-bold text-center text-slate-400 pt-2 border-t border-slate-100">
            {isFlipped ? 'Tap to flip back' : 'Tap to reveal answer & audit context'}
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleNext(false)}
            className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs rounded-xl border-2 border-slate-900 cursor-pointer flex items-center justify-center gap-2"
          >
            <XCircle className="w-4 h-4 text-rose-500" />
            <span>Need More Practice</span>
          </button>
          <button
            onClick={() => handleNext(true)}
            className="py-3 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] cursor-pointer flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-slate-950" />
            <span>Mastered Control</span>
          </button>
        </div>
      </div>
    </div>
  );
};
