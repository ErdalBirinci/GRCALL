import React, { useState } from 'react';
import { ArrowLeft, RefreshCcw, Layers, Check, X } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { glossaryTerms } from '../data/curriculumData';

interface FlashcardsModuleProps {
  onBack: () => void;
  onAddXp: (amount: number) => void;
}

export const FlashcardsModule: React.FC<FlashcardsModuleProps> = ({ onBack, onAddXp }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mastered, setMastered] = useState<number[]>([]);

  const term = glossaryTerms[currentIndex];
  const isMastered = mastered.includes(currentIndex);

  const handleNext = (markMastered: boolean) => {
    soundFX.playClick();
    if (markMastered && !isMastered) {
      setMastered(prev => [...prev, currentIndex]);
      onAddXp(5);
    }
    
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % glossaryTerms.length);
    }, 150);
  };

  const handleReset = () => {
    soundFX.playClick();
    setMastered([]);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const progressPct = Math.round((mastered.length / glossaryTerms.length) * 100);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => { soundFX.playClick(); onBack(); }}
          className="flex items-center gap-2 font-black bg-white hover:bg-slate-100 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] text-slate-900"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>
        <div className="flex items-center gap-2 bg-emerald-300 border-3 border-slate-900 px-4 py-2 rounded-xl shadow-[3px_3px_0_0_#0f172a] font-black text-slate-900">
          <Layers className="w-5 h-5" />
          <span>ISO 21434 Flashcards</span>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#0f172a] space-y-6">
        <div className="flex items-center justify-between border-b-2 border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Vocabulary Mastery</h2>
            <p className="text-slate-600 text-sm">Test your knowledge of critical cybersecurity terminology.</p>
          </div>
          <div className="text-right">
            <div className="text-xs font-black uppercase text-slate-500">Mastered</div>
            <div className="text-2xl font-black text-emerald-600">{mastered.length} / {glossaryTerms.length}</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 border-3 border-slate-900 rounded-full h-4 overflow-hidden p-0.5 shadow-[2px_2px_0_0_#0f172a]">
          <div
            className="bg-emerald-400 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Flashcard Area */}
        <div className="relative w-full aspect-[3/2] perspective-1000 mt-8">
          <div 
            onClick={() => { soundFX.playClick(); setIsFlipped(!isFlipped); }}
            className={`w-full h-full cursor-pointer transition-all duration-500 transform-style-3d relative ${isFlipped ? 'rotate-y-180' : ''}`}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden w-full h-full bg-yellow-100 border-4 border-slate-900 rounded-3xl shadow-[6px_6px_0_0_#0f172a] flex flex-col items-center justify-center p-8 text-center">
              <span className="absolute top-4 left-4 text-xs font-black uppercase bg-slate-900 text-yellow-300 px-3 py-1 rounded-lg border-2 border-slate-900">
                Card {currentIndex + 1}
              </span>
              <h3 className="text-4xl font-black text-slate-900">{term.term}</h3>
              <p className="text-sm font-bold text-amber-700 mt-4 uppercase tracking-widest animate-pulse">Click to Reveal</p>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden w-full h-full bg-slate-900 border-4 border-slate-900 rounded-3xl shadow-[6px_6px_0_0_#fde047] flex flex-col items-center justify-center p-8 text-center rotate-y-180">
              <span className="absolute top-4 left-4 text-xs font-black uppercase bg-yellow-300 text-slate-900 px-3 py-1 rounded-lg border-2 border-slate-900">
                Definition
              </span>
              <span className="absolute top-4 right-4 text-xs font-black uppercase bg-slate-700 text-slate-300 px-3 py-1 rounded-lg border-2 border-slate-600">
                {term.clause}
              </span>
              <p className="text-xl font-bold text-white leading-relaxed">{term.definition}</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 pt-6">
          <button
            onClick={() => handleNext(false)}
            className="flex-1 max-w-[200px] py-4 bg-slate-200 hover:bg-slate-300 border-3 border-slate-900 rounded-2xl font-black text-slate-900 shadow-[4px_4px_0_0_#0f172a] flex items-center justify-center gap-2 transition-transform active:translate-y-1"
          >
            <X className="w-5 h-5" /> Needs Review
          </button>
          
          <button
            onClick={() => handleNext(true)}
            className="flex-1 max-w-[200px] py-4 bg-emerald-400 hover:bg-emerald-500 border-3 border-slate-900 rounded-2xl font-black text-slate-900 shadow-[4px_4px_0_0_#0f172a] flex items-center justify-center gap-2 transition-transform active:translate-y-1"
          >
            <Check className="w-5 h-5" /> Mastered It
          </button>
        </div>

        <div className="text-center pt-4">
          <button
            onClick={handleReset}
            className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center justify-center gap-1 mx-auto transition-colors"
          >
            <RefreshCcw className="w-3.5 h-3.5" /> Reset Deck Progress
          </button>
        </div>
      </div>
    </div>
  );
};
