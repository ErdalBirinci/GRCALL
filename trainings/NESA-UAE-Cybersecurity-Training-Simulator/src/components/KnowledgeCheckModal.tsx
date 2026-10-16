import React, { useState } from 'react';
import { KnowledgeCheckQuestion } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { HelpCircle, CheckCircle2, AlertTriangle, Zap, ArrowRight, RefreshCw, ShieldCheck } from 'lucide-react';

interface Props {
  knowledgeCheck: KnowledgeCheckQuestion;
  onPassed: (rewardXp: number) => void;
  onClose?: () => void;
}

export const KnowledgeCheckModal: React.FC<Props> = ({ knowledgeCheck, onPassed, onClose }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const isCorrect = selectedIndex === knowledgeCheck.correctIndex;
  const rewardXp = knowledgeCheck.xpReward || 25;

  const handleSubmit = () => {
    if (selectedIndex === null) return;
    setHasSubmitted(true);
  };

  const handleRetry = () => {
    setSelectedIndex(null);
    setHasSubmitted(false);
  };

  const handleContinue = () => {
    onPassed(rewardXp);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="app-panel bg-white p-6 sm:p-8 rounded-2xl border-4 border-black max-w-2xl w-full space-y-6 app-pop shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] bg-halftone-dots my-auto">
        {/* Header Alert Bar */}
        <div className="bg-gradient-to-r from-yellow-300 via-amber-300 to-cyan-300 p-4 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-yellow-300 rounded-xl border-2 border-yellow-400 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 fill-yellow-300" />
            </div>
            <div>
              <h2 className="font-app-header text-xl sm:text-2xl text-black leading-tight">
                ⚡ NESA KNOWLEDGE CHECK ALERT! ⚡
              </h2>
              <p className="font-sans-ui text-xs font-bold text-gray-800">
                Answer correctly to verify compliance and unlock the next story panel!
              </p>
            </div>
          </div>

          <span className="bg-black text-yellow-300 font-app-header text-xs px-2.5 py-1 rounded border border-yellow-400 shrink-0">
            +{rewardXp} XP REWARD
          </span>
        </div>

        {/* Character Prompt Box */}
        <div className="flex flex-col sm:flex-row items-start gap-4 bg-yellow-50 p-4 rounded-xl border-3 border-black">
          <div className="shrink-0">
            <CharacterAvatar characterId="maya" expression={hasSubmitted ? (isCorrect ? 'victorious' : 'warning') : 'speaking'} size="md" />
          </div>
          <div className="space-y-1 flex-1">
            <div className="font-app-header text-sm text-gray-700 uppercase tracking-wide">
              INSPECTOR MAYA'S POP QUIZ:
            </div>
            <p className="font-app-body text-lg font-bold text-black leading-snug">
              "{knowledgeCheck.question}"
            </p>
          </div>
        </div>

        {/* Options List */}
        <div className="space-y-3">
          {knowledgeCheck.options.map((option, idx) => {
            const isSelected = selectedIndex === idx;

            let optionStyle = 'bg-white hover:bg-yellow-100 text-black border-3 border-black';
            if (hasSubmitted) {
              if (idx === knowledgeCheck.correctIndex) {
                optionStyle = 'bg-emerald-100 text-black border-3 border-emerald-600 ring-2 ring-emerald-500 font-bold';
              } else if (isSelected && !isCorrect) {
                optionStyle = 'bg-rose-100 text-black border-3 border-rose-600';
              } else {
                optionStyle = 'bg-gray-100 text-gray-400 border-2 border-gray-300 opacity-60';
              }
            } else if (isSelected) {
              optionStyle = 'bg-amber-200 text-black border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] scale-[1.01]';
            }

            return (
              <button
                key={idx}
                onClick={() => !hasSubmitted && setSelectedIndex(idx)}
                disabled={hasSubmitted}
                className={`w-full text-left p-4 rounded-xl transition-all font-sans-ui text-sm sm:text-base font-semibold flex items-start gap-3 ${optionStyle}`}
              >
                <div
                  className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs ${
                    isSelected ? 'bg-black text-yellow-300' : 'bg-gray-100 text-black'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </div>
                <div className="flex-1 font-app-body text-base sm:text-lg font-bold leading-snug">
                  {option}
                </div>
                {hasSubmitted && idx === knowledgeCheck.correctIndex && (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Submission & Feedback Section */}
        {!hasSubmitted ? (
          <div className="flex justify-end pt-2">
            <button
              onClick={handleSubmit}
              disabled={selectedIndex === null}
              className={`app-btn px-8 py-3 rounded-xl text-black font-bold text-base sm:text-lg flex items-center gap-2 ${
                selectedIndex !== null
                  ? 'bg-yellow-400 hover:bg-yellow-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-gray-200 opacity-50 cursor-not-allowed'
              }`}
            >
              Verify Answer <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="space-y-4 app-pop">
            {isCorrect ? (
              <div className="bg-emerald-100 border-3 border-emerald-600 p-4 rounded-xl space-y-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between border-b-2 border-emerald-400 pb-2">
                  <span className="font-app-header text-lg text-emerald-950 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    CORRECT COMPLIANCE ANSWER!
                  </span>
                  <span className="bg-black text-yellow-300 font-app-header text-xs px-2.5 py-1 rounded border border-yellow-400">
                    +{rewardXp} XP EARNED! 🎉
                  </span>
                </div>
                <p className="font-sans-ui text-xs sm:text-sm font-semibold text-emerald-950 leading-relaxed">
                  {knowledgeCheck.explanation}
                </p>
                {knowledgeCheck.nesaRef && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    NESA Reference: {knowledgeCheck.nesaRef}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-rose-100 border-3 border-rose-600 p-4 rounded-xl space-y-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between border-b-2 border-rose-400 pb-2">
                  <span className="font-app-header text-lg text-rose-950 flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6 text-rose-600" />
                    INCORRECT — COMPLIANCE CHECK FAILED
                  </span>
                </div>
                <p className="font-sans-ui text-xs sm:text-sm font-semibold text-rose-950 leading-relaxed">
                  {knowledgeCheck.explanation}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end pt-2">
              {isCorrect ? (
                <button
                  onClick={handleContinue}
                  className="app-btn px-8 py-3 rounded-xl text-black bg-emerald-400 hover:bg-emerald-300 font-app-header text-lg flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  PROCEED WITH STORY ➔
                </button>
              ) : (
                <button
                  onClick={handleRetry}
                  className="app-btn px-6 py-2.5 rounded-xl text-black bg-amber-300 hover:bg-amber-200 font-app-header text-base flex items-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                >
                  <RefreshCw className="w-4 h-4" />
                  TRY AGAIN
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
