import React, { useState } from 'react';
import { SimChoice, SimPanelData } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { CHARACTERS } from '../data/characters';
import { soundFx } from '../utils/sound';
import { CheckCircle, XCircle, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';

interface SimPanelProps {
  panel: SimPanelData;
  onSelectChoice: (choice: SimChoice) => void;
  selectedChoiceId?: string;
  isCompleted?: boolean;
}

export const SimPanel: React.FC<SimPanelProps> = ({
  panel,
  onSelectChoice,
  selectedChoiceId,
  isCompleted = false,
}) => {
  const [chosen, setChosen] = useState<SimChoice | null>(
    panel.choices?.find((c) => c.id === selectedChoiceId) || null
  );
  const [showExplanation, setShowExplanation] = useState(false);

  const character = CHARACTERS[panel.characterId];

  const handleChoose = (choice: SimChoice) => {
    if (chosen && isCompleted) return; // already answered
    setChosen(choice);
    setShowExplanation(true);
    onSelectChoice(choice);

    if (choice.isCorrect) {
      soundFx.successChime();
    } else {
      soundFx.wrongBuzz();
    }
  };

  return (
    <div className="bg-white border-3 border-black shadow-xl rounded-xl overflow-hidden relative mb-8 transition-transform">
      {/* Top Panel Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 border-b-3 border-black px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="bg-black text-yellow-300 font-bangers text-sm px-2 py-0.5 rounded tracking-wide uppercase">
            PANEL #{panel.panelNumber}
          </span>
          {panel.title && (
            <h3 className="font-bangers text-lg sm:text-xl text-black tracking-wide uppercase">
              {panel.title}
            </h3>
          )}
        </div>
        {panel.clauseTag && (
          <span className="bg-sky-600 text-white font-bold text-xs px-2.5 py-0.5 rounded-full border border-black shadow-md">
            {panel.clauseTag}
          </span>
        )}
      </div>

      {/* Main Sim Graphic & Speech Layout */}
      <div className="p-4 sm:p-6 bg-halftone">
        {/* Sound Effect Burst Banner */}
        {panel.soundEffect && (
          <div className="mb-4 flex justify-center">
            <div className="inline-block bg-red-500 text-yellow-300 font-bangers text-2xl sm:text-4xl px-4 py-1.5 transform -rotate-2 border-3 border-black shadow-md-red tracking-wider uppercase animate-bounce">
              ⚡ {panel.soundEffect} ⚡
            </div>
          </div>
        )}

        {/* Narrative Context Box */}
        {panel.contextText && (
          <div className="mb-4 bg-amber-100 border-2 border-black p-3 rounded-lg shadow-md text-xs sm:text-sm font-sans text-slate-900 font-semibold italic">
            📖 <span className="underline font-bold">Scenario Briefing:</span> {panel.contextText}
          </div>
        )}

        {/* Character Dialogue Box with Speech Bubble */}
        <div className="flex flex-col sm:flex-row items-start gap-4 my-2">
          {/* Avatar Column */}
          <div className="flex flex-col items-center shrink-0">
            <CharacterAvatar
              characterId={panel.characterId}
              size="lg"
              expression={chosen ? (chosen.isCorrect ? 'happy' : 'shocked') : 'normal'}
              showBadge={true}
            />
            <span className="font-bangers text-sm text-black mt-1 bg-yellow-300 px-2 py-0.5 rounded border border-black shadow-md">
              {character.name}
            </span>
          </div>

          {/* Speech Bubble Column */}
          <div className="flex-1 bg-white border-3 border-black rounded-2xl p-4 shadow-md relative speech-bubble-left">
            <div className="flex items-center justify-between mb-1 border-b border-slate-200 pb-1">
              <span className="font-bold text-xs text-slate-500 uppercase tracking-wider">
                {character.role} Says:
              </span>
              <span className="text-[11px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-mono">
                ISO 22301
              </span>
            </div>
            <p className="font-sans text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
              "{panel.dialogue}"
            </p>
          </div>
        </div>

        {/* Character Reaction Bubble after answer */}
        {chosen?.characterReaction && (
          <div className="mt-4 bg-sky-100 border-2 border-black p-3 rounded-xl shadow-md flex items-start gap-3 animate-fade-in">
            <CharacterAvatar characterId={chosen.characterReaction.characterId} size="sm" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bangers text-xs text-sky-900 uppercase">
                  Reaction:
                </span>
                {chosen.characterReaction.soundEffect && (
                  <span className="bg-yellow-300 font-bangers text-[11px] px-1.5 py-0.5 border border-black rounded">
                    {chosen.characterReaction.soundEffect}
                  </span>
                )}
              </div>
              <p className="font-sans font-bold text-sm text-sky-950">
                "{chosen.characterReaction.dialogue}"
              </p>
            </div>
          </div>
        )}

        {/* Interactive Choices Section */}
        {panel.choices && panel.choices.length > 0 && (
          <div className="mt-6 pt-4 border-t-2 border-dashed border-black">
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle className="w-5 h-5 text-amber-600" />
              <h4 className="font-bangers text-lg text-black tracking-wide">
                ACTION REQUIRED: CHOOSE YOUR ISO CONTINUITY RESPONSE
              </h4>
            </div>

            <div className="space-y-3">
              {panel.choices.map((choice) => {
                const isSelected = chosen?.id === choice.id;
                const showResult = chosen !== null;

                let btnStyle = 'bg-white hover:bg-yellow-50 text-slate-900 border-black';
                if (showResult) {
                  if (choice.isCorrect) {
                    btnStyle = 'bg-emerald-100 border-emerald-800 text-emerald-950 ring-2 ring-emerald-500';
                  } else if (isSelected && !choice.isCorrect) {
                    btnStyle = 'bg-red-100 border-red-800 text-red-950 ring-2 ring-red-500';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-300 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={choice.id}
                    disabled={chosen !== null}
                    onClick={() => handleChoose(choice)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-3 shadow-md transition-all flex items-start justify-between gap-3 ${btnStyle}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-yellow-300 border-2 border-black flex items-center justify-center font-bangers text-base text-black shrink-0 mt-0.5 shadow-md">
                        {choice.id.slice(-1).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-sans font-bold text-sm sm:text-base leading-snug">
                          {choice.text}
                        </p>
                        {choice.clauseRef && (
                          <span className="inline-block mt-1 text-[11px] bg-sky-200 text-sky-900 px-2 py-0.5 rounded font-mono font-bold border border-black">
                            Ref: {choice.clauseRef}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-2">
                      <span className="font-bangers text-xs bg-yellow-400 text-black px-2 py-0.5 rounded border border-black shadow-md">
                        +{choice.points} PTS
                      </span>
                      {showResult && (
                        <>
                          {choice.isCorrect ? (
                            <CheckCircle className="w-6 h-6 text-emerald-600 fill-emerald-100" />
                          ) : (
                            isSelected && <XCircle className="w-6 h-6 text-red-600 fill-red-100" />
                          )}
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Detailed Explanation Box after Choice */}
        {chosen && (
          <div className="mt-4 bg-yellow-100 border-3 border-black p-4 rounded-xl shadow-md animate-fade-in">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <h5 className="font-bangers text-base text-black uppercase tracking-wide">
                ISO 22301 EXPERT EXPLANATION:
              </h5>
            </div>
            <p className="font-sans text-sm font-semibold text-slate-900 leading-relaxed">
              {chosen.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
