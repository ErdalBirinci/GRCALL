import React, { useState } from 'react';
import { X, BookOpen, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';

interface FlashcardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Flashcard {
  question: string;
  answer: string;
  category: string;
}

const FLASHCARDS: Flashcard[] = [
  {
    category: 'ISO 14064-1',
    question: 'What are the 3 organizational boundary approaches?',
    answer: 'Equity Share, Financial Control, and Operational Control.'
  },
  {
    category: 'ISO 14064-1',
    question: 'What is Scope 1 emission?',
    answer: 'Direct greenhouse gas emissions from sources owned or controlled by the organization (e.g. boilers, fleet vehicles, fugitive leaks).'
  },
  {
    category: 'ISO 14064-1',
    question: 'What is Scope 2 emission?',
    answer: 'Energy indirect greenhouse gas emissions from the consumption of purchased electricity, heating, or cooling.'
  },
  {
    category: 'ISO 14064-1',
    question: 'What are the 5 mandatory categories of Scope 3?',
    answer: '1. Transport, 2. Products used by organization, 3. Associated with use of products, 4. From other sources, 5. Employee commutes.'
  },
  {
    category: 'ISO 14064-2',
    question: 'What is Additionality in GHG projects?',
    answer: 'Demonstrating that emission reductions or removal enhancements are surplus to what would have occurred in the absence of the project.'
  },
  {
    category: 'ISO 14064-3',
    question: 'What is Materiality in GHG verification?',
    answer: 'The concept that individual or aggregate misstatements or omissions could affect the intended user’s decision.'
  },
  {
    category: 'ISO 14064-3',
    question: 'What is the difference between Reasonable and Limited Assurance?',
    answer: 'Reasonable assurance provides high confidence and thorough testing (positive expression), while limited assurance provides moderate confidence (negative expression).'
  }
];

export const FlashcardModal: React.FC<FlashcardModalProps> = ({ isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!isOpen) return null;

  const card = FLASHCARDS[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev + 1) % FLASHCARDS.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev - 1 + FLASHCARDS.length) % FLASHCARDS.length);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-amber-50 border-4 border-black rounded-2xl max-w-xl w-full p-6 shadow-[8px_8px_0_0_#000] relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-3 border-black mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-black">ISO 14064 Flashcard Arena</h2>
              <p className="text-xs font-bold text-gray-700">Card {currentIndex + 1} of {FLASHCARDS.length}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-rose-300 hover:bg-rose-400 border-2 border-black rounded-lg flex items-center justify-center font-black shadow-[2px_2px_0_0_#000]"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Card Body */}
        <div 
          onClick={() => setIsFlipped(!isFlipped)}
          className={`min-h-[220px] bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0_0_#000] cursor-pointer flex flex-col justify-between transition-all transform hover:translate-x-[-2px] hover:translate-y-[-2px] ${
            isFlipped ? 'bg-yellow-50' : 'bg-white'
          }`}
        >
          <div className="flex justify-between items-center">
            <span className="bg-black text-yellow-300 text-xs font-black px-2.5 py-1 uppercase rounded">
              {card.category}
            </span>
            <span className="text-xs font-bold text-gray-500 flex items-center gap-1">
              <RotateCw className="w-3.5 h-3.5" /> Click card to flip
            </span>
          </div>

          <div className="my-6 text-center">
            {!isFlipped ? (
              <h3 className="text-xl font-black text-gray-900 leading-snug">
                {card.question}
              </h3>
            ) : (
              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase block mb-2">Answer:</span>
                <p className="text-lg font-black text-gray-900 leading-relaxed">
                  {card.answer}
                </p>
              </div>
            )}
          </div>

          <div className="text-center text-xs font-bold text-gray-400">
            {!isFlipped ? 'Tap to reveal answer' : 'Tap to see question'}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={handlePrev}
            className="bg-white hover:bg-gray-100 text-black font-black px-4 py-2 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] flex items-center gap-1 uppercase text-xs"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          
          <span className="font-black text-sm">{currentIndex + 1} / {FLASHCARDS.length}</span>

          <button
            onClick={handleNext}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-black px-4 py-2 border-2 border-black rounded-xl shadow-[3px_3px_0_0_#000] flex items-center gap-1 uppercase text-xs"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
