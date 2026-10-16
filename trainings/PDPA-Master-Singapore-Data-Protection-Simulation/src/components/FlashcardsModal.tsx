import React, { useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Layers,
  Search,
  CheckCircle2,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { soundManager } from '../utils/soundEffects';

interface FlashcardsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FlashcardsModal: React.FC<FlashcardsModalProps> = ({ isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  if (!isOpen) return null;

  const categories = ['ALL', '11 Obligations', 'DNC Rules', 'NRIC Guidelines', 'Breach Management'];

  const filteredCards = FLASHCARDS.filter((card) => {
    const matchesCategory = selectedCategory === 'ALL' || card.category === selectedCategory;
    const matchesSearch =
      card.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.pdpaRef.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIndex] || FLASHCARDS[0];

  const handleNext = () => {
    soundManager.playPop();
    setIsFlipped(false);
    if (filteredCards.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }
  };

  const handlePrev = () => {
    soundManager.playPop();
    setIsFlipped(false);
    if (filteredCards.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }
  };

  const handleFlip = () => {
    soundManager.playPop();
    setIsFlipped(!isFlipped);
  };

  const handleMarkMastered = (cardId: string) => {
    soundManager.playCorrect();
    if (!masteredIds.includes(cardId)) {
      setMasteredIds((prev) => [...prev, cardId]);
    }
    handleNext();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-pink-100 border-4 border-black rounded-3xl w-full max-w-2xl shadow-[10px_10px_0px_#000] overflow-hidden flex flex-col relative my-auto">
        {/* Header */}
        <div className="bg-pink-400 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-black text-white p-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-mono font-black text-base sm:text-lg text-black uppercase tracking-tight">
                PDPA KNOWLEDGE FLASHCARDS DECK
              </h2>
              <p className="text-[11px] font-extrabold text-black uppercase">
                Mastered: {masteredIds.length} / {FLASHCARDS.length} terms
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playPop();
              onClose();
            }}
            className="p-1.5 bg-red-500 text-white border-2 border-black rounded-xl shadow-[2px_2px_0_#000]"
          >
            <X className="w-5 h-5 stroke-[3]" />
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-3 bg-pink-200 border-b-2 border-black space-y-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search flashcards (e.g. Consent, NRIC, Fine)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border-2 border-black rounded-xl py-1.5 pl-9 pr-3 text-xs font-mono font-bold shadow-[2px_2px_0_#000] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  soundManager.playPop();
                  setSelectedCategory(cat);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-2.5 py-1 rounded-lg border-2 border-black font-extrabold shadow-[1px_1px_0_#000] transition-all ${
                  selectedCategory === cat ? 'bg-black text-yellow-300' : 'bg-white hover:bg-yellow-200 text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Card Arena */}
        <div className="p-4 sm:p-6 flex flex-col items-center justify-center min-h-[310px]">
          {filteredCards.length > 0 ? (
            <div className="w-full space-y-4">
              <div
                onClick={handleFlip}
                className={`w-full bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0_#000] cursor-pointer hover:border-pink-600 transition-all transform active:scale-98 flex flex-col justify-between min-h-[230px] relative ${
                  isFlipped ? 'bg-amber-50' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
                  <span className="bg-pink-300 font-mono font-extrabold text-xs px-2.5 py-0.5 rounded-md border border-black uppercase text-black">
                    {currentCard.category}
                  </span>
                  <span className="font-mono text-xs font-extrabold text-blue-700 bg-blue-100 border border-black px-2 py-0.5 rounded">
                    {currentCard.pdpaRef}
                  </span>
                </div>

                {/* Front vs Back Content */}
                {!isFlipped ? (
                  <div className="my-auto text-center py-4">
                    <span className="text-[10px] font-extrabold uppercase text-slate-400 font-mono tracking-widest block mb-2">
                      CLICK CARD TO REVEAL STATUTORY DEFINITION
                    </span>
                    <h3 className="font-mono font-black text-2xl sm:text-3xl text-black">
                      {currentCard.term}
                    </h3>
                  </div>
                ) : (
                  <div className="my-auto space-y-3 py-2">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                      {currentCard.definition}
                    </p>
                    <div className="bg-amber-200/80 border-2 border-black p-3 rounded-xl shadow-[2px_2px_0_#000]">
                      <span className="font-extrabold text-[10px] uppercase font-mono text-slate-800 block mb-0.5">
                        REAL-WORLD CORPORATE APPLICATION:
                      </span>
                      <p className="text-xs font-medium text-black">{currentCard.example}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] font-extrabold font-mono text-slate-600 pt-3 border-t-2 border-black/10 mt-2">
                  <span className="flex items-center gap-1">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{isFlipped ? 'FLIP BACK' : 'FLIP CARD'}</span>
                  </span>

                  {masteredIds.includes(currentCard.id) && (
                    <span className="bg-emerald-400 text-emerald-950 font-bold px-2 py-0.5 rounded border border-black flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> MASTERED
                    </span>
                  )}
                </div>
              </div>

              {/* Self Assessment Rating Bar */}
              {isFlipped && (
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleNext()}
                    className="flex-1 bg-white hover:bg-slate-100 text-black font-mono font-extrabold text-xs py-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
                  >
                    NEEDS REVIEW AGAIN
                  </button>
                  <button
                    onClick={() => handleMarkMastered(currentCard.id)}
                    className="flex-1 bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-extrabold text-xs py-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000] flex items-center justify-center gap-1"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>GOT IT (MARK MASTERED)</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center space-y-2 py-8 font-mono">
              <p className="font-bold text-sm text-black">No matching flashcards found.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('ALL');
                }}
                className="bg-black text-white px-3 py-1.5 rounded-lg border border-black text-xs"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}
        </div>

        {/* Footer Navigation Controls */}
        <div className="bg-pink-200 border-t-3 border-black p-4 flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="flex items-center gap-1 bg-white hover:bg-slate-100 font-extrabold text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>PREVIOUS</span>
          </button>

          <span className="font-mono font-extrabold text-xs text-black">
            CARD {filteredCards.length > 0 ? safeIndex + 1 : 0} OF {filteredCards.length}
          </span>

          <button
            onClick={handleNext}
            className="flex items-center gap-1 bg-black text-white hover:bg-slate-800 font-extrabold text-xs px-4 py-2 rounded-xl border-2 border-black shadow-[2px_2px_0_#000]"
          >
            <span>NEXT CARD</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
