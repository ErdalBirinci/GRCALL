import React, { useState } from 'react';
import { Scenario, ScenarioChoice } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { ShieldCheck, AlertTriangle, ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';

interface Props {
  scenario: Scenario;
  onAnswerSelected: (choice: ScenarioChoice) => void;
  onNextScenario?: () => void;
  isLastInEpisode?: boolean;
}

export const ScenarioCard: React.FC<Props> = ({
  scenario,
  onAnswerSelected,
  onNextScenario,
  isLastInEpisode,
}) => {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const selectedChoice = scenario.choices.find((c) => c.id === selectedChoiceId);

  const handleSubmit = () => {
    if (!selectedChoiceId || !selectedChoice) return;
    setHasSubmitted(true);
    onAnswerSelected(selectedChoice);
  };

  return (
    <div className="app-panel bg-white p-6 rounded-2xl bg-halftone-dots space-y-6">
      {/* Category Tag & Title */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-3 border-black pb-3">
        <span className="bg-cyan-400 text-black border-2 border-black font-app-header px-3 py-1 rounded-lg text-sm tracking-wide shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          {scenario.nesaCategory}
        </span>
        <h2 className="font-app-header text-2xl text-black">{scenario.title}</h2>
      </div>

      {/* Scenario Question Box */}
      <div className="app-panel bg-yellow-100 p-5 rounded-xl text-black border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-start gap-3">
        <HelpCircle className="w-8 h-8 text-black shrink-0 mt-0.5" />
        <div>
          <h3 className="font-app-header text-xl text-black mb-1">
            DECISION SCENARIO & QUESTION:
          </h3>
          <p className="font-app-body text-xl font-bold leading-snug">
            {scenario.question}
          </p>
        </div>
      </div>

      {/* Choices Grid */}
      <div className="space-y-3">
        {scenario.choices.map((choice) => {
          const isSelected = selectedChoiceId === choice.id;

          let choiceStyle = 'bg-white hover:bg-yellow-50 text-black border-3 border-black';
          if (hasSubmitted) {
            if (choice.isOptimal) {
              choiceStyle = 'bg-emerald-100 text-black border-3 border-emerald-600 ring-2 ring-emerald-500';
            } else if (isSelected && !choice.isOptimal) {
              choiceStyle = 'bg-rose-100 text-black border-3 border-rose-600';
            } else {
              choiceStyle = 'bg-gray-100 text-gray-500 border-2 border-gray-300 opacity-60';
            }
          } else if (isSelected) {
            choiceStyle = 'bg-amber-200 text-black border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] scale-[1.01]';
          }

          return (
            <button
              key={choice.id}
              onClick={() => !hasSubmitted && setSelectedChoiceId(choice.id)}
              disabled={hasSubmitted}
              className={`w-full text-left p-4 rounded-xl transition-all app-panel font-sans-ui text-base font-semibold flex items-start gap-3 ${choiceStyle}`}
            >
              <div
                className={`w-6 h-6 rounded-full border-2 border-black flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs ${
                  isSelected ? 'bg-black text-yellow-300' : 'bg-gray-100 text-black'
                }`}
              >
                {choice.id.toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="font-app-body text-lg font-bold">{choice.text}</p>
              </div>
              {hasSubmitted && choice.isOptimal && (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Action Submit Button */}
      {!hasSubmitted && (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleSubmit}
            disabled={!selectedChoiceId}
            className={`app-btn px-8 py-3 rounded-xl text-black font-bold text-lg flex items-center gap-2 ${
              selectedChoiceId
                ? 'bg-yellow-400 hover:bg-yellow-300'
                : 'bg-gray-200 opacity-50 cursor-not-allowed'
            }`}
          >
            Submit Decision <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Submitted Result & Detailed Character Feedback */}
      {hasSubmitted && selectedChoice && (
        <div className="app-panel bg-white p-5 rounded-xl border-3 border-black space-y-4 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
          {/* Sound FX Tag */}
          <div className="flex items-center justify-between border-b-2 border-black/20 pb-2">
            <span className="font-app-header text-xl px-3 py-1 bg-black text-yellow-300 rounded border border-yellow-400">
              🔊 {selectedChoice.feedbackSoundFx}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-app-header text-sm text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded border border-emerald-400">
                Compliance: +{selectedChoice.complianceScoreDelta}
              </span>
              <span className="font-app-header text-sm text-cyan-700 bg-cyan-100 px-2.5 py-1 rounded border border-cyan-400">
                Security: +{selectedChoice.securityScoreDelta}
              </span>
            </div>
          </div>

          {/* Character Dialogue Box */}
          <div className="flex flex-col md:flex-row items-start gap-4 bg-gray-50 p-4 rounded-xl border-2 border-black">
            <CharacterAvatar
              characterId={selectedChoice.characterReaction.characterId}
              expression={selectedChoice.characterReaction.expression}
              size="md"
            />
            <div className="speech-bubble bg-white p-3 rounded-xl flex-1 text-black font-app-body text-lg font-bold">
              "{selectedChoice.characterReaction.text}"
            </div>
          </div>

          {/* NESA Control Reference & Detailed Explanation */}
          <div className="bg-amber-50 p-4 rounded-xl border-2 border-amber-400 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-app-header text-base">
              <ShieldCheck className="w-5 h-5 text-amber-700" />
              NESA IAS REFERENCE: {selectedChoice.nesaControlRef}
            </div>
            <p className="font-sans-ui text-sm text-gray-800 font-medium leading-relaxed">
              {selectedChoice.explanation}
            </p>
          </div>

          {/* Next Scenario Button */}
          {onNextScenario && (
            <div className="flex justify-end pt-2">
              <button
                onClick={onNextScenario}
                className="app-btn px-8 py-3 rounded-xl text-black bg-emerald-400 hover:bg-emerald-300 font-bold text-lg flex items-center gap-2"
              >
                {isLastInEpisode ? 'Finish Episode' : 'Next Scenario'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
