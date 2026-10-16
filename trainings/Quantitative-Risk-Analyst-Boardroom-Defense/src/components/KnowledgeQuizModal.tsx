import React, { useState } from 'react';
import { GameState } from '../types';
import { HelpCircle, CheckCircle, XCircle, X } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface KnowledgeQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const KnowledgeQuizModal: React.FC<KnowledgeQuizModalProps> = ({ isOpen, onClose, gameState, setGameState }) => {
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  if (!isOpen) return null;

  const questions = [
    {
      q: "What is the primary drawback of traditional 5x5 qualitative risk heatmaps?",
      options: [
        "They are too expensive to license",
        "Ordinal numbers (1-5) cannot be mathematically multiplied or added",
        "They require Monte Carlo servers",
        "Board members prefer them too much"
      ],
      correct: 1
    },
    {
      q: "In the FAIR model, what does ALE stand for?",
      options: [
        "Annual Loss Expectancy",
        "Advanced Liability Evaluation",
        "Automated Logic Engine",
        "Asset Loss Estimate"
      ],
      correct: 0
    },
    {
      q: "When pitching to CFO Marcus Sterling, what language should you use?",
      options: [
        "CVSS vulnerability severity scores",
        "Probabilistic financial loss exposure in Euros (€)",
        "Technical packet capture dumps",
        "Threat actor Twitter handles"
      ],
      correct: 1
    }
  ];

  const q = questions[currentQIdx];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    soundManager.playClick(gameState.soundEnabled);
    setSelectedOpt(idx);
    setIsAnswered(true);
    const correct = idx === q.correct;
    if (correct) {
      soundManager.playSuccess(gameState.soundEnabled);
      setScore(s => s + 1);
      setGameState(prev => ({
        ...prev,
        credibility: Math.min(100, prev.credibility + 5),
        riskAccuracy: Math.min(100, prev.riskAccuracy + 5)
      }));
    }
  };

  const handleNext = () => {
    soundManager.playClick(gameState.soundEnabled);
    if (currentQIdx < questions.length - 1) {
      setCurrentQIdx(c => c + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-yellow-50 border-4 border-black max-w-lg w-full p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)] relative space-y-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-600 text-white font-black p-2 border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-red-700 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 border-b-4 border-black pb-3">
          <div className="bg-black text-yellow-300 p-2 border-2 border-black">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase text-black">GRC Knowledge Check Quiz</h2>
            <p className="text-xs font-bold text-gray-700">Question {currentQIdx + 1} of {questions.length}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="font-black text-sm text-black bg-white border-2 border-black p-3">
            {q.q}
          </div>

          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              const isChosen = selectedOpt === idx;
              const isCorrectOpt = idx === q.correct;
              let btnStyle = 'bg-white text-black hover:bg-yellow-100';
              if (isAnswered) {
                if (isCorrectOpt) btnStyle = 'bg-emerald-200 text-black border-emerald-700';
                else if (isChosen) btnStyle = 'bg-red-200 text-black border-red-700';
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left p-3 border-2 border-black font-bold text-xs shadow-[2px_2px_0_0_rgba(0,0,0,1)] cursor-pointer flex justify-between items-center ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {isAnswered && isCorrectOpt && <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />}
                  {isAnswered && isChosen && !isCorrectOpt && <XCircle className="w-4 h-4 text-red-700 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {isAnswered && (
          <div className="pt-2 flex justify-end">
            <button
              onClick={handleNext}
              className="bg-black text-yellow-300 px-6 py-2 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer"
            >
              {currentQIdx < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
