import React, { useState } from 'react';
import { FLASHCARDS_DATA } from '../data/flashcardsData';
import { Layers, Bookmark, RotateCw, ArrowLeft, ArrowRight, Lightbulb, Sparkles } from 'lucide-react';

interface FlashcardsViewProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  playSound: (type: 'page' | 'sfx' | 'correct') => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  bookmarkedIds,
  onToggleBookmark,
  playSound
}) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredDeck = FLASHCARDS_DATA.filter(card => {
    if (selectedDomain === 'bookmarked') return bookmarkedIds.includes(card.id);
    if (selectedDomain === 'all') return true;
    return card.domain === selectedDomain;
  });

  const currentCard = filteredDeck[currentIndex] || FLASHCARDS_DATA[0];
  const isBookmarked = currentCard ? bookmarkedIds.includes(currentCard.id) : false;

  const handleNext = () => {
    setIsFlipped(false);
    playSound('page');
    setCurrentIndex(prev => (prev + 1) % filteredDeck.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    playSound('page');
    setCurrentIndex(prev => (prev - 1 + filteredDeck.length) % filteredDeck.length);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="bg-purple-300 border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="bg-black text-white font-black text-xs px-3 py-1 rounded uppercase">
            3D FLIP STUDY DECK
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-black uppercase tracking-tight mt-1">
            SC-900 CONCEPT MASTER FLASHCARDS
          </h2>
          <p className="font-bold text-black text-xs sm:text-sm mt-1">
            Master acronyms, definitions, and key exam differences across all 4 SC-900 domains.
          </p>
        </div>
      </div>

      {/* Domain Filters */}
      <div className="flex flex-wrap items-center gap-2 border-b-2 border-black pb-3">
        {[
          { id: 'all', label: 'ALL DOMAINS' },
          { id: 'bookmarked', label: `BOOKMARKED (${bookmarkedIds.length})` },
          { id: 'concepts', label: '1. CONCEPTS' },
          { id: 'entra', label: '2. ENTRA ID' },
          { id: 'defender', label: '3. DEFENDER/SECURITY' },
          { id: 'purview', label: '4. PURVIEW/COMPLIANCE' },
        ].map(filter => (
          <button
            key={filter.id}
            onClick={() => {
              setSelectedDomain(filter.id);
              setCurrentIndex(0);
              setIsFlipped(false);
              playSound('page');
            }}
            className={`px-3.5 py-1.5 rounded-xl border-2 border-black font-black text-xs uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
              selectedDomain === filter.id ? 'bg-purple-400 text-black transform -translate-y-0.5' : 'bg-white hover:bg-slate-100'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Card Carousel Counter */}
      <div className="flex items-center justify-between font-black text-xs uppercase text-black">
        <span>CARD {currentIndex + 1} OF {filteredDeck.length}</span>
        <button
          onClick={() => onToggleBookmark(currentCard.id)}
          className={`flex items-center gap-1 px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
            isBookmarked ? 'bg-yellow-300 text-black' : 'bg-white text-slate-700'
          }`}
        >
          <Bookmark className="w-4 h-4 fill-current" />
          <span>{isBookmarked ? 'BOOKMARKED' : 'BOOKMARK'}</span>
        </button>
      </div>

      {/* Flip Card Area */}
      <div 
        onClick={() => {
          setIsFlipped(!isFlipped);
          playSound('sfx');
        }}
        className="cursor-pointer min-h-[320px] bg-white border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all flex flex-col justify-between relative overflow-hidden group"
      >
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #000 2px, transparent 2.5px)`,
            backgroundSize: '16px 16px'
          }}
        />

        {/* Card Header Tag */}
        <div className="flex items-center justify-between relative z-10">
          <span className="font-black text-xs bg-amber-300 text-black border-2 border-black px-3 py-1 rounded-lg uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            DOMAIN: {currentCard.domain.toUpperCase()}
          </span>
          <span className="text-xs font-black text-slate-500 uppercase flex items-center gap-1">
            <RotateCw className="w-3.5 h-3.5" />
            <span>CLICK CARD TO FLIP ({isFlipped ? 'BACK' : 'FRONT'})</span>
          </span>
        </div>

        {/* Card Main Body */}
        <div className="my-auto py-6 relative z-10 text-center space-y-4">
          {!isFlipped ? (
            // FRONT OF CARD
            <div className="space-y-3">
              {currentCard.acronym && (
                <span className="bg-black text-white font-black text-xs px-2.5 py-1 rounded uppercase tracking-widest inline-block">
                  {currentCard.acronym}
                </span>
              )}
              <h3 className="text-3xl sm:text-4xl font-black text-black uppercase tracking-tight">
                {currentCard.term}
              </h3>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                [Tap to reveal definition and exam nuggets]
              </p>
            </div>
          ) : (
            // BACK OF CARD
            <div className="space-y-4 text-left">
              <div className="bg-purple-50 border-2 border-black p-4 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-black text-xs text-purple-900 uppercase block mb-1">DEFINITION:</span>
                <p className="font-extrabold text-sm sm:text-base text-black">{currentCard.definition}</p>
              </div>

              <div className="bg-yellow-100 border-2 border-black p-4 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-black text-xs text-yellow-900 uppercase block mb-1">SC-900 KEY DETAIL:</span>
                <p className="font-extrabold text-xs sm:text-sm text-black">{currentCard.sc900KeyDetail}</p>
              </div>

              <div className="bg-cyan-50 border-2 border-black p-3 rounded-xl">
                <span className="font-black text-xs text-cyan-900 uppercase block">REAL-WORLD SCENARIO:</span>
                <p className="font-bold text-xs text-black italic mt-0.5">{currentCard.exampleScenario}</p>
              </div>
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="relative z-10 text-center font-black text-xs text-slate-400 uppercase">
          MICROSOFT SC-900 CERTIFICATION STUDY CARD
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrev}
          className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-black font-black text-sm uppercase border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>PREVIOUS CARD</span>
        </button>

        <button
          onClick={handleNext}
          className="px-6 py-3 bg-purple-400 hover:bg-purple-300 text-black font-black text-sm uppercase border-3 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all flex items-center gap-2"
        >
          <span>NEXT CARD</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
