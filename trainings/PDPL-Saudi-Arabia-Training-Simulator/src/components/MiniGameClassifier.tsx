import React, { useState } from 'react';
import { CLASSIFICATION_ITEMS, ClassificationItem } from '../data/miniGamesData';
import { CheckCircle2, XCircle, ShieldAlert, Award, ArrowRight } from 'lucide-react';

interface MiniGameClassifierProps {
  onGameComplete: (score: number) => void;
}

export const MiniGameClassifier: React.FC<MiniGameClassifierProps> = ({ onGameComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, 'sensitive' | 'standard' | 'anonymized'>>({});
  const [selectedCategory, setSelectedCategory] = useState<'sensitive' | 'standard' | 'anonymized' | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentItem = CLASSIFICATION_ITEMS[currentIndex];

  const handleClassify = (cat: 'sensitive' | 'standard' | 'anonymized') => {
    if (isRevealed) return;
    setSelectedCategory(cat);
    setIsRevealed(true);

    const isCorrect = cat === currentItem.category;
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
    }
    setUserAnswers(prev => ({ ...prev, [currentItem.id]: cat }));
  };

  const handleNext = () => {
    if (currentIndex < CLASSIFICATION_ITEMS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedCategory(null);
      setIsRevealed(false);
    } else {
      setIsFinished(true);
      const score = Math.round((correctCount / CLASSIFICATION_ITEMS.length) * 100);
      onGameComplete(score);
    }
  };

  if (isFinished) {
    const score = Math.round((correctCount / CLASSIFICATION_ITEMS.length) * 100);
    return (
      <div className="app-border app-shadow-lg rounded-2xl p-6 sm:p-8 bg-emerald-50 border-4 border-slate-900 text-slate-900 text-center animate-pop my-6">
        <div className="w-16 h-16 bg-emerald-400 app-border rounded-full flex items-center justify-center text-3xl mx-auto mb-3 app-shadow-sm rotate-[-3deg]">
          📊
        </div>
        <h3 className="font-black text-xl sm:text-2xl text-slate-900 uppercase tracking-tight mb-2">
          DATA CLASSIFICATION MATRIX COMPLETE!
        </h3>
        <div className="bg-white app-border rounded-xl p-4 max-w-xs mx-auto mb-4 app-shadow-sm">
          <div className="text-3xl font-black text-emerald-600 font-mono">{score}%</div>
          <div className="text-xs font-extrabold text-slate-500 uppercase mt-1">
            {correctCount} / {CLASSIFICATION_ITEMS.length} Items Classified Correctly
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 max-w-md mx-auto mb-5 font-medium">
          You now accurately categorize personal data, sensitive credentials, and anonymized datasets under PDPL Article 1.
        </p>
      </div>
    );
  }

  return (
    <div className="app-border app-shadow-lg rounded-2xl p-5 sm:p-6 mb-6 bg-slate-900 text-white border-4 border-slate-950">
      
      {/* Game Header */}
      <div className="flex items-center justify-between border-b-2 border-slate-700 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded app-border-sm uppercase">
            🎮 MINI-GAME: DATA CLASSIFIER
          </span>
          <span className="text-xs font-mono text-amber-300 font-bold">
            Item {currentIndex + 1} of {CLASSIFICATION_ITEMS.length}
          </span>
        </div>
        <div className="text-xs font-black text-emerald-400 font-mono">
          Correct: {correctCount} / {CLASSIFICATION_ITEMS.length}
        </div>
      </div>

      {/* Item Card to Classify */}
      <div className="bg-white text-slate-900 app-border p-5 rounded-2xl mb-5 app-shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-black text-slate-500 uppercase font-mono">DATA FIELD IDENTIFIER</span>
          <span className="bg-slate-900 text-white text-[10px] font-mono px-2 py-0.5 rounded app-border-sm">
            {currentItem.pdplArticle}
          </span>
        </div>
        <h4 className="font-extrabold text-lg sm:text-xl text-slate-900 mb-2">
          "{currentItem.label}"
        </h4>
        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
          {currentItem.description}
        </p>
      </div>

      {/* Category Selection Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        
        {/* Sensitive Data */}
        <button
          onClick={() => handleClassify('sensitive')}
          disabled={isRevealed}
          className={`p-3.5 rounded-xl app-border-sm font-extrabold text-xs sm:text-sm transition-all text-center ${
            isRevealed && currentItem.category === 'sensitive'
              ? 'bg-rose-500 text-white app-shadow-sm ring-4 ring-rose-300'
              : isRevealed && selectedCategory === 'sensitive'
              ? 'bg-rose-950 text-rose-300 border-rose-500 opacity-60'
              : 'bg-rose-600 hover:bg-rose-500 text-white app-shadow-sm'
          }`}
        >
          🚨 SENSITIVE DATA
          <span className="block text-[10px] font-normal opacity-90 mt-0.5">(Health, ID, Biometric, Financial)</span>
        </button>

        {/* Standard Personal Data */}
        <button
          onClick={() => handleClassify('standard')}
          disabled={isRevealed}
          className={`p-3.5 rounded-xl app-border-sm font-extrabold text-xs sm:text-sm transition-all text-center ${
            isRevealed && currentItem.category === 'standard'
              ? 'bg-amber-400 text-slate-950 app-shadow-sm ring-4 ring-amber-200'
              : isRevealed && selectedCategory === 'standard'
              ? 'bg-amber-950 text-amber-300 border-amber-500 opacity-60'
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 app-shadow-sm'
          }`}
        >
          📋 STANDARD PERSONAL
          <span className="block text-[10px] font-normal opacity-90 mt-0.5">(Name, Email, Address, Phone)</span>
        </button>

        {/* Anonymized Data */}
        <button
          onClick={() => handleClassify('anonymized')}
          disabled={isRevealed}
          className={`p-3.5 rounded-xl app-border-sm font-extrabold text-xs sm:text-sm transition-all text-center ${
            isRevealed && currentItem.category === 'anonymized'
              ? 'bg-emerald-400 text-slate-950 app-shadow-sm ring-4 ring-emerald-200'
              : isRevealed && selectedCategory === 'anonymized'
              ? 'bg-emerald-950 text-emerald-300 border-emerald-500 opacity-60'
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 app-shadow-sm'
          }`}
        >
          🔒 ANONYMIZED / EXEMPT
          <span className="block text-[10px] font-normal opacity-90 mt-0.5">(Aggregated, Non-identifiable)</span>
        </button>

      </div>

      {/* Explanation Box when selected */}
      {isRevealed && (
        <div
          className={`p-4 rounded-xl app-border border-2 mb-4 animate-pop ${
            selectedCategory === currentItem.category
              ? 'bg-emerald-900/80 border-emerald-400 text-emerald-100'
              : 'bg-rose-900/80 border-rose-400 text-rose-100'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/20 pb-2 mb-2">
            <span className="font-extrabold text-xs uppercase flex items-center space-x-1.5">
              {selectedCategory === currentItem.category ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span className="text-emerald-300">CORRECT CLASSIFICATION!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-300" />
                  <span className="text-rose-300">MISCLASSIFIED FIELD!</span>
                </>
              )}
            </span>
            <span className="bg-slate-950 text-amber-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-amber-400">
              {currentItem.pdplArticle}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium leading-relaxed">
            {currentItem.explanation}
          </p>
        </div>
      )}

      {/* Next Item Button */}
      {isRevealed && (
        <button
          onClick={handleNext}
          className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm py-3 px-4 rounded-xl app-border app-shadow-sm flex items-center justify-center space-x-2 uppercase tracking-wide transition-transform active:translate-y-0.5"
        >
          <span>Next Item</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}

    </div>
  );
};
