import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { FLASHCARDS_DATA, SORTING_GAME_ITEMS } from '../data/flashcardsData';
import { UserProgress } from '../types';
import { FileCheck, Search, RotateCw, CheckCircle2, Shuffle, Layers } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
}

export const FlashcardsMode: React.FC<Props> = ({ progress, onUpdateProgress }) => {
  const [modeTab, setModeTab] = useState<'cards' | 'sorting'>('cards');

  // Flashcard State
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Filtering Flashcards
  const categories = ['All', 'Fundamentals', 'Service Delivery', 'Resolution', 'Control', 'Relationships'];
  const filteredCards = FLASHCARDS_DATA.filter((card) => {
    const matchesCategory = selectedCategory === 'All' || card.category === selectedCategory;
    const matchesSearch =
      card.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.clauseRef.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeCard = filteredCards[currentCardIndex] || FLASHCARDS_DATA[0];

  // Sorting Game State
  const [sortingIndex, setSortingIndex] = useState<number>(0);
  const [sortingScore, setSortingScore] = useState<number>(0);
  const [sortingFeedback, setSortingFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);

  const activeSortingItem = SORTING_GAME_ITEMS[sortingIndex];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleClassifyTicket = (category: 'Incident Management' | 'Problem Management' | 'Service Request Management' | 'Change Management') => {
    const isCorrect = category === activeSortingItem.correctCategory;

    if (isCorrect) {
      setSortingScore((prev) => prev + 1);
      confetti({ particleCount: 40, spread: 40 });
      setSortingFeedback({
        isCorrect: true,
        text: `CORRECT! Classified correctly under ISO 20000-1 ${category}!`,
      });
    } else {
      setSortingFeedback({
        isCorrect: false,
        text: `MISCLASSIFIED! Correct category is: ${activeSortingItem.correctCategory}`,
      });
    }

    setTimeout(() => {
      setSortingFeedback(null);
      if (sortingIndex < SORTING_GAME_ITEMS.length - 1) {
        setSortingIndex((prev) => prev + 1);
      }
    }, 1800);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-sky-200 border-4 border-black rounded-2xl p-6 shadow-pop bg-theme-cyan">
        <div className="flex items-center gap-3">
          <div className="bg-black text-sky-300 p-3 rounded-2xl border-2 border-white shadow-[2px_2px_0px_0px_#000]">
            <FileCheck className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-black">ISO 20000-1 Flashcards & Ticket Sorting Game</h2>
            <p className="text-sm font-bold text-sky-950 mt-1">
              Master core ITSM terminology, key ISO clauses, and practice classifying real IT tickets!
            </p>
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center gap-2 border-b-4 border-black pb-3">
        <button
          onClick={() => setModeTab('cards')}
          className={`px-5 py-2.5 rounded-xl border-3 font-black text-xs md:text-sm transition-all shadow-[2px_2px_0px_0px_#000] flex items-center gap-2 ${
            modeTab === 'cards' ? 'bg-black text-yellow-400 border-black' : 'bg-white text-black border-black hover:bg-yellow-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>ISO Flashcards ({filteredCards.length})</span>
        </button>

        <button
          onClick={() => setModeTab('sorting')}
          className={`px-5 py-2.5 rounded-xl border-3 font-black text-xs md:text-sm transition-all shadow-[2px_2px_0px_0px_#000] flex items-center gap-2 ${
            modeTab === 'sorting' ? 'bg-black text-yellow-400 border-black' : 'bg-white text-black border-black hover:bg-yellow-100'
          }`}
        >
          <Shuffle className="w-4 h-4" />
          <span>Ticket Process Classifier Game</span>
        </button>
      </div>

      {/* Flashcards View */}
      {modeTab === 'cards' && (
        <div className="space-y-6">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg border-2 font-black text-xs whitespace-nowrap shadow-[2px_2px_0px_0px_#000] ${
                    selectedCategory === cat ? 'bg-yellow-400 border-black text-black' : 'bg-white text-black border-black'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-black" />
              <input
                type="text"
                placeholder="Search terms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-white border-2 border-black rounded-lg text-xs font-bold shadow-pop-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Flashcard Component */}
          {activeCard ? (
            <div className="flex flex-col items-center space-y-4">
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full max-w-xl min-h-[280px] bg-white border-4 border-black rounded-2xl p-6 shadow-pop-lg cursor-pointer transition-all hover:scale-[1.01] bg-dots flex flex-col justify-between relative"
              >
                <div className="flex items-center justify-between border-b-2 border-black pb-2">
                  <span className="bg-yellow-300 border-2 border-black text-xs font-black px-2.5 py-0.5 rounded uppercase">
                    📌 {activeCard.clauseRef}
                  </span>
                  <span className="bg-cyan-200 border-2 border-black text-xs font-black px-2.5 py-0.5 rounded text-black">
                    {activeCard.category}
                  </span>
                </div>

                {/* Card Content (Front vs Back) */}
                <div className="my-6 text-center space-y-3">
                  {!isFlipped ? (
                    <div>
                      <span className="text-xs font-bold text-gray-500 uppercase block mb-1">TERM / CONCEPT</span>
                      <h3 className="text-2xl md:text-3xl font-black text-black">{activeCard.term}</h3>
                      <span className="text-xs font-bold text-purple-600 block mt-4 animate-bounce">
                        👆 Click card to flip and view definition & example!
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-3 text-left">
                      <div>
                        <span className="text-[10px] font-black uppercase text-gray-500 block">DEFINITION:</span>
                        <p className="text-sm font-bold text-black leading-relaxed">{activeCard.definition}</p>
                      </div>

                      <div className="bg-yellow-50 p-3 rounded-xl border-2 border-black">
                        <span className="text-[10px] font-black uppercase text-black block mb-0.5">PRACTICAL EXAMPLE:</span>
                        <p className="text-xs font-bold text-black">{activeCard.example}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="text-center text-xs font-bold text-gray-500 border-t-2 border-gray-200 pt-2">
                  Card {currentCardIndex + 1} of {filteredCards.length}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-4">
                <button
                  onClick={handlePrevCard}
                  className="bg-white hover:bg-gray-100 text-black font-black border-3 border-black rounded-xl px-4 py-2 shadow-pop text-xs"
                >
                  ◀ Previous
                </button>

                <button
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="bg-yellow-400 hover:bg-yellow-300 text-black font-black border-3 border-black rounded-xl px-5 py-2 shadow-pop text-xs flex items-center gap-1.5"
                >
                  <RotateCw className="w-4 h-4" />
                  <span>Flip Card</span>
                </button>

                <button
                  onClick={handleNextCard}
                  className="bg-white hover:bg-gray-100 text-black font-black border-3 border-black rounded-xl px-4 py-2 shadow-pop text-xs"
                >
                  Next ▶
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-sm font-bold text-gray-600">No matching flashcards found.</div>
          )}
        </div>
      )}

      {/* Process Classifier Game View */}
      {modeTab === 'sorting' && (
        <div className="bg-white border-4 border-black rounded-2xl p-6 shadow-pop space-y-6 bg-dots">
          <div className="flex items-center justify-between border-b-3 border-black pb-3">
            <div>
              <h3 className="text-xl font-black text-black uppercase">IT Ticket Process Classifier</h3>
              <p className="text-xs font-bold text-gray-700">
                Classify the scenario into its correct ISO 20000-1 operational process bucket!
              </p>
            </div>
            <div className="bg-yellow-400 border-2 border-black font-black text-xs px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#000]">
              Score: {sortingScore}/{SORTING_GAME_ITEMS.length}
            </div>
          </div>

          {activeSortingItem && sortingIndex < SORTING_GAME_ITEMS.length ? (
            <div className="space-y-6">
              {/* Ticket Card */}
              <div className="bg-yellow-50 border-3 border-black p-5 rounded-2xl shadow-pop space-y-2">
                <span className="bg-black text-yellow-400 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  IT Helpdesk Ticket #{sortingIndex + 1}
                </span>
                <h4 className="text-lg font-black text-black">{activeSortingItem.title}</h4>
                <p className="text-sm font-bold text-gray-800">{activeSortingItem.description}</p>
              </div>

              {/* Bucket Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Incident Management',
                  'Problem Management',
                  'Service Request Management',
                  'Change Management',
                ].map((cat) => (
                  <button
                    key={cat}
                    disabled={sortingFeedback !== null}
                    onClick={() =>
                      handleClassifyTicket(
                        cat as
                          | 'Incident Management'
                          | 'Problem Management'
                          | 'Service Request Management'
                          | 'Change Management'
                      )
                    }
                    className="p-4 rounded-xl border-3 font-black text-xs md:text-sm text-black bg-cyan-100 hover:bg-cyan-200 border-black shadow-pop transition-transform active:translate-y-0.5 text-left flex items-center justify-between"
                  >
                    <span>{cat}</span>
                    <span>➔</span>
                  </button>
                ))}
              </div>

              {/* Feedback */}
              {sortingFeedback && (
                <div
                  className={`p-4 rounded-xl border-3 border-black font-black text-sm animate-hero-pop ${
                    sortingFeedback.isCorrect ? 'bg-emerald-300' : 'bg-red-300'
                  }`}
                >
                  {sortingFeedback.text}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center p-8 space-y-4">
              <h4 className="text-2xl font-black text-black">🎉 Process Classifier Game Completed!</h4>
              <p className="text-sm font-bold text-gray-800">
                You scored {sortingScore} out of {SORTING_GAME_ITEMS.length}!
              </p>
              <button
                onClick={() => {
                  setSortingIndex(0);
                  setSortingScore(0);
                }}
                className="bg-yellow-400 border-3 border-black font-black px-6 py-2.5 rounded-xl shadow-pop text-sm"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
