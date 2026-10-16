import React, { useState } from 'react';
import { GameState } from '../types';
import { MODULE_1_CHALLENGES, BOARD_MEMBERS } from '../data/gameData';
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { RiskHeatmapMatrix } from './RiskHeatmapMatrix';
import { IndustrySelector } from './IndustrySelector';

interface Module1Props {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export const Module1Heatmaps: React.FC<Module1Props> = ({ gameState, setGameState }) => {
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [isCorrectChoice, setIsCorrectChoice] = useState<boolean | null>(null);

  const challenge = MODULE_1_CHALLENGES[currentChallengeIndex];
  const cfo = BOARD_MEMBERS['cfo'];

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    const opt = challenge.options[optionIndex];
    setIsCorrectChoice(opt.isCorrect);
    setFeedbackMessage(opt.feedback);

    if (opt.isCorrect) {
      soundManager.playSuccess(gameState.soundEnabled);
    } else {
      soundManager.playError(gameState.soundEnabled);
    }

    // Update game state & audit log
    setGameState(prev => {
      const newCred = Math.max(0, Math.min(100, prev.credibility + opt.credibilityChange));
      const newAcc = Math.max(0, Math.min(100, prev.riskAccuracy + opt.accuracyChange));
      const auditEntry = {
        id: `${Date.now()}-${Math.random()}`,
        module: 1,
        question: challenge.question,
        chosenAnswer: opt.text,
        correct: opt.isCorrect,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      return {
        ...prev,
        credibility: newCred,
        riskAccuracy: newAcc,
        auditLog: [auditEntry, ...prev.auditLog]
      };
    });
  };

  const handleNext = () => {
    soundManager.playClick(gameState.soundEnabled);
    if (currentChallengeIndex < MODULE_1_CHALLENGES.length - 1) {
      setCurrentChallengeIndex(prev => prev + 1);
      setSelectedOption(null);
      setFeedbackMessage(null);
      setIsCorrectChoice(null);
    } else {
      setGameState(prev => {
        const completed = prev.completedModules.includes(1) 
          ? prev.completedModules 
          : [...prev.completedModules, 1];
        return {
          ...prev,
          completedModules: completed,
          currentModule: 2
        };
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Module Title Banner */}
      <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] relative overflow-hidden transition-colors`}>
        <div className="absolute top-0 right-0 bg-red-600 text-white font-black px-4 py-1 text-xs border-l-2 border-b-2 border-black">
          MODULE 1 OF 5
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-300 border-2 border-black flex items-center justify-center font-black text-2xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-black">
            📊
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              The Death of Subjective Heatmaps
            </h2>
            <p className="text-sm font-bold opacity-80">
              Shift your organization from arbitrary red/yellow/green guesswork to empirical Annual Loss Expectancy (ALE).
            </p>
          </div>
        </div>
      </div>

      <IndustrySelector gameState={gameState} setGameState={setGameState} />

      {/* Comic Panel: CFO Confrontation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-yellow-100 text-black border-4 border-black p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-white border-3 border-black rounded-full flex items-center justify-center text-5xl shadow-[2px_2px_0_0_rgba(0,0,0,1)] mb-3 text-black">
            {cfo.avatar}
          </div>
          <h3 className="font-black text-lg text-black">{cfo.name}</h3>
          <p className="text-xs font-bold text-gray-700 uppercase">{cfo.title}</p>
          <div className="mt-4 bg-white border-2 border-black p-3 text-xs font-bold text-left shadow-[2px_2px_0_0_rgba(0,0,0,1)] relative text-black">
            <div className="absolute -top-3 left-6 w-0 h-0 border-x-8 border-x-transparent border-b-8 border-b-white"></div>
            &ldquo;We have 12 'High' risks on our CISO heatmap. Why fund just your €100k project when management says everything is critical?&rdquo;
          </div>
        </div>

        <div className={`${gameState.theme === 'dark' ? 'bg-gray-800 text-white border-yellow-400' : 'bg-white text-black border-black'} md:col-span-2 border-4 p-6 shadow-[6px_6px_0_0_rgba(0,0,0,1)] flex flex-col justify-between transition-colors`}>
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-black text-yellow-300 text-xs font-black px-2 py-1 border border-black uppercase">
                Challenge {currentChallengeIndex + 1} of {MODULE_1_CHALLENGES.length}
              </span>
              <span className="text-xs font-bold opacity-75">FAIR Principle: Empirical Precision</span>
            </div>

            <h3 className="text-lg font-black mb-4 leading-snug">
              {challenge.question}
            </h3>

            <div className="space-y-3">
              {challenge.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const showResult = selectedOption !== null;
                let btnStyle = gameState.theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600 text-white border-yellow-400' : 'bg-white hover:bg-yellow-50 text-black border-black';
                if (showResult) {
                  if (opt.isCorrect) {
                    btnStyle = "bg-emerald-200 border-emerald-600 text-black";
                  } else if (isSelected) {
                    btnStyle = "bg-red-200 border-red-600 text-black";
                  } else {
                    btnStyle = "opacity-50 bg-gray-500/20";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 border-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)] font-bold text-sm transition-all cursor-pointer flex items-start gap-3 ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center shrink-0 bg-yellow-200 text-black text-xs font-black">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <div className="flex-1">
                      <div>{opt.text}</div>
                      <div className="text-[11px] opacity-80 font-semibold mt-1">
                        Rationale: {opt.rationale}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {feedbackMessage && (
            <div className={`mt-6 p-4 border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] ${isCorrectChoice ? 'bg-emerald-300 text-black' : 'bg-red-300 text-black'}`}>
              <div className="flex items-center gap-2 font-black text-base mb-1">
                {isCorrectChoice ? <CheckCircle2 className="w-5 h-5 text-emerald-800" /> : <AlertTriangle className="w-5 h-5 text-red-800" />}
                <span>{isCorrectChoice ? 'BAM! EXCELLENT BOARD DEFENSE!' : 'OUCH! BOARDROOM SKEPTICISM INCREASED!'}</span>
              </div>
              <p className="text-xs font-bold mb-4">{feedbackMessage}</p>
              <button
                onClick={handleNext}
                className="bg-black text-yellow-300 px-6 py-2 border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0_0_rgba(255,255,0,1)] hover:bg-gray-800 cursor-pointer flex items-center gap-2"
              >
                <span>{currentChallengeIndex < MODULE_1_CHALLENGES.length - 1 ? 'Next Challenge' : 'Proceed to Module 2: FAIR Model Engine'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <RiskHeatmapMatrix gameState={gameState} />
    </div>
  );
};

