import React, { useState } from 'react';
import { X, RotateCw, CheckCircle, HelpCircle, Shuffle, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import { FLASHCARDS, Flashcard } from '../data/flashcards';
import { playComicPop, playSuccessChime, playZapSound } from '../utils/audio';

interface FlashcardsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FlashcardsModal: React.FC<FlashcardsModalProps> = ({ isOpen, onClose }) => {
  const [cards, setCards] = useState<Flashcard[]>(FLASHCARDS);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  if (!isOpen) return null;

  const currentCard = cards[currentIndex] || cards[0];
  const isMastered = masteredIds.includes(currentCard.id);

  const handleNext = () => {
    playComicPop();
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    playComicPop();
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleFlip = () => {
    playZapSound();
    setIsFlipped(!isFlipped);
  };

  const handleToggleMastered = () => {
    if (isMastered) {
      setMasteredIds((prev) => prev.filter((id) => id !== currentCard.id));
    } else {
      playSuccessChime();
      setMasteredIds((prev) => [...prev, currentCard.id]);
    }
  };

  const handleShuffle = () => {
    playComicPop();
    setIsFlipped(false);
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-amber-100 border-4 border-black rounded-2xl w-full max-w-3xl flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        {/* Modal Header */}
        <div className="bg-amber-300 border-b-4 border-black p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-yellow-300 border-2 border-black flex items-center justify-center font-black">
              🎴
            </div>
            <div>
              <h2 className="text-xl font-black text-black tracking-tight uppercase">
                ISO 9001 LEAD AUDITOR FLASHCARDS
              </h2>
              <p className="text-xs font-bold text-gray-800">
                Master 30 Essential ISO Clauses, Audit Rules & Requirements
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShuffle}
              className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-300 border-2 border-black rounded-xl font-black text-xs text-black flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
              title="Shuffle Deck"
            >
              <Shuffle className="w-4 h-4 text-black" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>
            <button
              onClick={() => {
                playComicPop();
                onClose();
              }}
              className="w-10 h-10 rounded-xl bg-rose-400 hover:bg-rose-300 border-2 border-black flex items-center justify-center font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 md:p-6 flex-1 flex flex-col justify-between gap-4">
          {/* Deck Stats & Progress Bar */}
          <div className="flex items-center justify-between text-xs font-black text-black">
            <span>
              Card {currentIndex + 1} of {cards.length}
            </span>
            <span className="flex items-center gap-1 text-emerald-800 bg-emerald-200 px-2.5 py-1 rounded-lg border border-black">
              <Award className="w-4 h-4" /> Mastered: {masteredIds.length} / {cards.length}
            </span>
          </div>

          <div className="w-full bg-white h-3 rounded-full border-2 border-black overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <div
              className="bg-emerald-400 h-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
            />
          </div>

          {/* Flashcard 3D Interactive Component */}
          <div className="perspective-1000 my-2">
            <div
              onClick={handleFlip}
              className={`w-full min-h-[300px] md:min-h-[340px] cursor-pointer rounded-2xl border-4 border-black p-6 flex flex-col justify-between transition-all duration-500 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${
                isFlipped
                  ? 'bg-amber-300 text-black border-yellow-500'
                  : 'bg-white text-black hover:bg-amber-50'
              }`}
            >
              {/* Card Header Tag */}
              <div className="flex items-center justify-between border-b-2 border-black/20 pb-3">
                <span className="font-mono font-black text-xs uppercase px-2 py-0.5 rounded bg-black text-yellow-300 border border-black">
                  {currentCard.clause}
                </span>
                <span className="font-black text-xs px-2 py-0.5 rounded bg-cyan-200 border border-black text-black">
                  {currentCard.category}
                </span>
                <span className="text-xs font-bold text-gray-500 flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5" /> Click to Flip
                </span>
              </div>

              {/* Card Main Face Content */}
              {!isFlipped ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                  <HelpCircle className="w-12 h-12 text-amber-500 mb-3" />
                  <h3 className="text-xl md:text-2xl font-black text-black leading-tight tracking-tight">
                    {currentCard.question}
                  </h3>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-center space-y-4 p-2 animate-fadeIn">
                  <div>
                    <h4 className="font-black text-xs text-amber-900 uppercase tracking-wider mb-1">
                      ANSWER & EXPLANATION:
                    </h4>
                    <p className="text-base font-bold text-black leading-relaxed">
                      {currentCard.answer}
                    </p>
                  </div>

                  <div className="bg-yellow-100 border-2 border-black p-3 rounded-xl">
                    <h5 className="font-black text-xs text-amber-950 uppercase tracking-wider mb-1 flex items-center gap-1">
                      🔍 Inspector Nova’s Lead Auditor Tip:
                    </h5>
                    <p className="text-xs font-bold text-amber-900 italic">
                      "{currentCard.auditorTip}"
                    </p>
                  </div>
                </div>
              )}

              {/* Card Footer Status */}
              <div className="flex items-center justify-between border-t-2 border-black/20 pt-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleMastered();
                  }}
                  className={`px-3 py-1.5 rounded-xl border-2 border-black font-black text-xs flex items-center gap-1.5 transition-transform hover:scale-105 ${
                    isMastered
                      ? 'bg-emerald-400 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-gray-100 hover:bg-emerald-100 text-gray-700'
                  }`}
                >
                  <CheckCircle className={`w-4 h-4 ${isMastered ? 'text-black' : 'text-gray-400'}`} />
                  <span>{isMastered ? 'Mastered ✓' : 'Mark as Mastered'}</span>
                </button>

                <span className="text-xs font-bold text-gray-500 italic">
                  {isFlipped ? 'Back Side' : 'Front Side'}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={handlePrev}
              className="flex-1 py-3 bg-white hover:bg-amber-100 border-3 border-black rounded-xl font-black text-sm text-black flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-102"
            >
              <ChevronLeft className="w-5 h-5 text-black" />
              <span>Previous Card</span>
            </button>
            <button
              onClick={handleNext}
              className="flex-1 py-3 bg-yellow-400 hover:bg-yellow-300 border-3 border-black rounded-xl font-black text-sm text-black flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-102"
            >
              <span>Next Card</span>
              <ChevronRight className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
