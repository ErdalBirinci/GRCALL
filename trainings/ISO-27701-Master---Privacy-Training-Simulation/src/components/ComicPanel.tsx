import React, { useState } from 'react';
import { ComicPanelData } from '../types';
import { ComicHeroAvatar } from './ComicHeroAvatar';
import { comicSound } from '../utils/sound';
import { Sparkles, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

interface ComicPanelProps {
  panel: ComicPanelData;
  onDecisionComplete?: (impactPoints: number) => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ panel, onDecisionComplete }) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const handleOptionSelect = (option: { id: string; isCorrect: boolean; impactPoints: number }) => {
    setSelectedOptionId(option.id);
    if (option.isCorrect) {
      comicSound.playSuccess();
    } else {
      comicSound.playWarning();
    }
    if (onDecisionComplete) {
      onDecisionComplete(option.impactPoints);
    }
  };

  return (
    <div className={`my-6 rounded-2xl border-4 border-slate-900 bg-gradient-to-br ${panel.bgGradient} p-6 shadow-[8px_8px_0_0_#0f172a] relative overflow-hidden`}>
      {/* Halftone Overlay Background Pattern Effect */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

      {/* Comic Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6 border-b-2 border-slate-900 pb-3">
        <div>
          <span className="bg-yellow-400 text-slate-900 text-xs font-black px-2.5 py-1 rounded border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] uppercase tracking-wider">
            {panel.subtitle || 'EPISODE SCENE'}
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2 tracking-tight italic">
            {panel.title}
          </h3>
        </div>

        {panel.soundBadge && (
          <div className="bg-rose-500 text-white font-black text-lg px-3 py-1 rounded-lg border-2 border-slate-900 shadow-[3px_3px_0_0_#0f172a] transform rotate-6 animate-bounce">
            ⚡ {panel.soundBadge}
          </div>
        )}
      </div>

      {/* Comic Dialogue Bubbles */}
      <div className="space-y-4 mb-6">
        {panel.dialogues.map((dialogue, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div 
              key={index} 
              className={`flex flex-col sm:flex-row items-start gap-3 ${isLeft ? '' : 'sm:flex-row-reverse'}`}
            >
              <ComicHeroAvatar characterId={dialogue.characterId} size="md" />

              {/* Comic Speech Bubble */}
              <div className={`relative max-w-2xl bg-white border-3 border-slate-900 rounded-2xl p-4 shadow-[4px_4px_0_0_#0f172a] ${
                isLeft ? 'rounded-tl-none' : 'rounded-tr-none'
              }`}>
                {dialogue.soundEffect && (
                  <span className="inline-block bg-cyan-300 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded border border-slate-900 uppercase mb-1">
                    {dialogue.soundEffect}
                  </span>
                )}
                <p className="text-sm font-bold text-slate-800 leading-relaxed">
                  "{dialogue.text}"
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comic Interactive Decision Prompt */}
      {panel.decisionPrompt && (
        <div className="bg-yellow-300 border-3 border-slate-900 rounded-xl p-5 shadow-[4px_4px_0_0_#0f172a] mt-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-slate-900" />
            <h4 className="font-black text-slate-900 text-base uppercase tracking-tight">
              COMIC DECISION TIME: What should Captain Privacy & DPO Diana do?
            </h4>
          </div>

          <p className="text-sm font-extrabold text-slate-900 mb-4 bg-white p-3 rounded-lg border-2 border-slate-900">
            {panel.decisionPrompt.question}
          </p>

          <div className="space-y-3">
            {panel.decisionPrompt.options.map(option => {
              const isSelected = selectedOptionId === option.id;

              return (
                <div key={option.id} className="space-y-2">
                  <button
                    onClick={() => handleOptionSelect(option)}
                    disabled={selectedOptionId !== null}
                    className={`w-full text-left p-3.5 rounded-xl border-2 border-slate-900 font-bold text-xs sm:text-sm transition-all flex items-start gap-3 shadow-[3px_3px_0_0_#0f172a] ${
                      isSelected
                        ? option.isCorrect
                          ? 'bg-emerald-400 text-slate-900 ring-2 ring-slate-900'
                          : 'bg-rose-400 text-slate-900 ring-2 ring-slate-900'
                        : 'bg-white hover:bg-cyan-100 text-slate-900'
                    }`}
                  >
                    <div className="mt-0.5">
                      {isSelected ? (
                        option.isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-slate-900" />
                        ) : (
                          <XCircle className="w-5 h-5 text-slate-900" />
                        )
                      ) : (
                        <ArrowRight className="w-5 h-5 text-slate-900" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div>{option.text}</div>
                      <div className="text-[10px] font-black uppercase text-slate-600 mt-1">
                        Clause Ref: {option.clauseRef}
                      </div>
                    </div>
                  </button>

                  {/* Feedback Banner */}
                  {isSelected && (
                    <div className={`p-3 rounded-lg border-2 border-slate-900 text-xs font-bold ${
                      option.isCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-rose-100 text-rose-950'
                    }`}>
                      <strong className="block font-black mb-1">
                        {option.isCorrect ? 'SUCCESSFUL CHOICE! (+20 Points)' : 'COMPLIANCE WARNING! (-15 Points)'}
                      </strong>
                      {option.feedback}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
