import React from 'react';
import { DialoguePanel, ChoiceOption } from '../types';
import { HeroAvatar, CHARACTERS_INFO } from './HeroAvatar';

interface Props {
  panel: DialoguePanel;
  onSelectOption?: (option: ChoiceOption) => void;
  selectedOptionId?: string | null;
  isDisabled?: boolean;
}

export const HeroPanel: React.FC<Props> = ({
  panel,
  onSelectOption,
  selectedOptionId,
  isDisabled = false,
}) => {
  const character = CHARACTERS_INFO[panel.characterId];

  return (
    <div className="bg-white border-4 border-black rounded-2xl p-5 shadow-pop-lg relative overflow-hidden mb-6 bg-dots">
      {/* Sound Effect Callout (if present) */}
      {panel.soundEffect && (
        <div className="absolute top-2 right-4 bg-yellow-400 border-2 border-black font-black text-xs md:text-sm text-black px-3 py-1 rounded-lg transform rotate-3 shadow-[2px_2px_0px_0px_#000] z-10 animate-hero-pop">
          💥 {panel.soundEffect}
        </div>
      )}

      {/* ISO Clause Tag */}
      {panel.isoClauseRef && (
        <div className="inline-block bg-cyan-300 border-2 border-black text-xs font-black text-black px-2.5 py-0.5 rounded-md mb-3 shadow-[2px_2px_0px_0px_#000]">
          📌 {panel.isoClauseRef}
        </div>
      )}

      <div className="flex flex-col md:flex-row items-start gap-4">
        {/* Character Avatar & Badge */}
        <div className="flex flex-col items-center shrink-0">
          <HeroAvatar characterId={panel.characterId} size="lg" />
          <span className={`mt-2 text-xs font-black px-2 py-0.5 rounded-md border-2 border-black ${character.badgeBg}`}>
            {character.name}
          </span>
          <span className="text-[10px] font-bold text-gray-700 mt-0.5">{character.role}</span>
        </div>

        {/* Speech / Thought / Action Bubble */}
        <div className="flex-1 w-full">
          <div
            className={`bg-white border-3 border-black p-4 rounded-2xl shadow-pop relative ${
              panel.speechType === 'shout'
                ? 'bg-red-50 border-red-600 border-4'
                : panel.speechType === 'think'
                ? 'border-dashed'
                : 'bg-white'
            }`}
          >
            {/* Speech Bubble Header */}
            <div className="flex items-center justify-between border-b-2 border-gray-200 pb-2 mb-2">
              <span className="text-xs font-black text-gray-500 uppercase tracking-wider">
                {panel.speechType === 'shout' ? '📣 SHOUT' : panel.speechType === 'think' ? '💭 THOUGHT' : '💬 DIALOGUE'}
              </span>
            </div>

            {/* Panel Text */}
            <p className="text-sm md:text-base font-bold text-black leading-relaxed">
              "{panel.text}"
            </p>
          </div>

          {/* Decision Options */}
          {panel.options && panel.options.length > 0 && (
            <div className="mt-4 space-y-3">
              <h4 className="text-xs font-black text-black uppercase tracking-wider flex items-center gap-1.5">
                ⚡ What is the ISO 20000-1 Correct Strategy?
              </h4>

              <div className="grid grid-cols-1 gap-3">
                {panel.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  return (
                    <button
                      key={option.id}
                      disabled={isDisabled}
                      onClick={() => onSelectOption && onSelectOption(option)}
                      className={`w-full text-left p-4 rounded-xl border-3 transition-all flex flex-col gap-1.5 ${
                        isSelected
                          ? option.isCorrect
                            ? 'bg-emerald-100 border-emerald-600 shadow-pop ring-2 ring-emerald-500 scale-[1.01]'
                            : 'bg-red-100 border-red-600 shadow-pop ring-2 ring-red-500 scale-[1.01]'
                          : 'bg-yellow-50 hover:bg-yellow-100 border-black shadow-pop-sm hover:shadow-pop hover:-translate-y-0.5'
                      } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <span className="font-extrabold text-sm text-black flex items-center justify-between">
                        <span>{option.text}</span>
                        {isSelected && (
                          <span className="text-xs px-2 py-0.5 rounded font-black text-white bg-black">
                            {option.isCorrect ? '✅ CORRECT' : '❌ DEFECT'}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
